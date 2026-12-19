import { rateLimit } from './_lib/rate-limit.js';
import { LRCLIB_HEADERS } from './_lib/lrclib.js';

const KEYS = [process.env.RAPIDAPI_KEY_1, process.env.RAPIDAPI_KEY_2, process.env.RAPIDAPI_KEY_3].filter(Boolean);
const KEY_BENCH_MS = 60 * 60 * 1000;
const PROVIDER_BENCH_MS = 5 * 60 * 1000;
const BUDGET_MS = 8500;
const CALL_MS = 3500;
const FOUND_CACHE = 'public, s-maxage=604800, stale-while-revalidate=2592000';
const MISSING_CACHE = 'public, s-maxage=86400';

const benchedKeys = new Map();
const benchedProviders = new Map();

class NotFound extends Error {}

class OutOfTime extends Error {}

function cleanTitle(text) {
  return text
    .split('|')[0]
    .replace(/[([{【].*?[)\]}】]/g, ' ')
    .replace(/\s(?:feat|ft|featuring)\b.*$/i, ' ')
    .replace(/\s+official\s+(?:music\s+|lyrics?\s+)?(?:video|audio|visualizer)\s*$/i, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

const NOISE = /official|video|audio|lyrics?|visuali[sz]er|\bhd\b|\b4k\b|\bmv\b|explicit|\bclean\b|prod\.?|\bfeat\b|\bft\b/i;

const VARIANT = /\b(remix|mix|edit|live|acoustic|instrumental|karaoke|cover|remaster(?:ed)?|demo|extended|unplugged|version|sped|slowed|nightcore|reverb|8d)\b/gi;

function fullTitle(text) {
  return text
    .split('|')[0]
    .replace(/[([{【]([^)\]}】]*)[)\]}】]/g, (whole, inner) => NOISE.test(inner) ? ' ' : whole)
    .replace(/\s(?:feat|ft|featuring)\b.*$/i, ' ')
    .replace(/\s+official\s+(?:music\s+|lyrics?\s+)?(?:video|audio|visualizer)\s*$/i, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function cleanArtist(text) {
  let name = text.replace(/\s*-\s*topic$/i, '').replace(/\s(?:feat|ft|featuring)\b.*$/i, '');
  if (/vevo$/i.test(name)) {
    name = name.replace(/vevo$/i, '').replace(/([a-z])([A-Z])/g, '$1 $2');
  }
  return name.replace(/\s+/g, ' ').trim();
}

function searchTerms(song, artist) {
  const split = song.match(/^(.+?)\s+[-–—]\s+(.+)$/);
  const title = cleanTitle(split ? split[2] : song) || song;
  const full = fullTitle(split ? split[2] : song) || title;
  const by = cleanArtist(split ? split[1] : artist);
  const whole = [cleanTitle(song).replace(/\s+[-–—]\s+/g, ' '), cleanArtist(artist)].filter(Boolean).join(' ');
  return { title, full, artist: by, whole };
}

function normalize(text) {
  return String(text || '')
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim();
}

function titleScore(candidate, wanted) {
  const have = normalize(candidate);
  const want = normalize(wanted);
  if (!have || !want) return 0;
  if (have === want) return 3;
  if (have.startsWith(want) || have.endsWith(want)) return 2;
  return have.includes(want) ? 1 : 0;
}

export function cleanLyrics(text) {
  const lines = String(text || '')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<[^>]+>/g, '')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/\r\n?/g, '\n')
    .split('\n');
  if (lines.length && /^\d*\s*contributors?.*lyrics/i.test(lines[0])) {
    lines.shift();
  }
  const kept = [];
  for (const raw of lines) {
    const line = raw.replace(/\d*\s*Embed\s*$/, '').replace(/\s+$/, '');
    const bare = line.trim();
    if (/^\[[^\]]*\]$/.test(bare) || /^[♪♫\s]+$/.test(bare) && bare) continue;
    if (/^you might also like$/i.test(bare) || /^\*+.*commercial use.*\*+$/i.test(bare) || /^\(\d{6,}\)$/.test(bare)) continue;
    if (/^see .+ live$/i.test(bare) || /^get tickets as low as/i.test(bare)) continue;
    if (!bare && (!kept.length || kept[kept.length - 1] === '')) continue;
    kept.push(bare);
  }
  while (kept.length && kept[kept.length - 1] === '') kept.pop();
  return kept.join('\n');
}

function lrcTag(seconds) {
  const whole = Math.max(0, Math.round(seconds * 100));
  const rest = whole % 6000;
  return `[${String(Math.floor(whole / 6000)).padStart(2, '0')}:${String(Math.floor(rest / 100)).padStart(2, '0')}.${String(rest % 100).padStart(2, '0')}]`;
}

export function normalizeLrc(lrc) {
  const lines = [];
  for (const row of String(lrc || '').split(/\r?\n/)) {
    const tags = [...row.matchAll(/\[(\d+):(\d{1,2}(?:[.:]\d{1,3})?)\]/g)];
    if (!tags.length) continue;
    const text = row.replace(/\[[^\]]*\]/g, '').replace(/<\d+:\d+(?:\.\d+)?>/g, '').trim();
    if (!text || /^[♪♫\s]+$/.test(text)) continue;
    for (const tag of tags) {
      lines.push({ text, time: Number(tag[1]) * 60 + Number(tag[2].replace(':', '.')) });
    }
  }
  lines.sort((a, b) => a.time - b.time);
  return lines.length >= 3 ? lines.map(line => `${lrcTag(line.time)}${line.text}`).join('\n') : null;
}

function keysInOrder(host) {
  const now = Date.now();
  const ready = KEYS.filter((key) => !(benchedKeys.get(`${host}:${key}`) > now));
  return ready.concat(KEYS.filter((key) => !ready.includes(key)));
}

async function get(url, init, deadline) {
  const left = deadline - Date.now();
  if (left < 400) {
    throw new OutOfTime();
  }
  try {
    return await fetch(url, { ...init, signal: AbortSignal.timeout(Math.min(CALL_MS, left)) });
  } catch (error) {
    throw error?.name === 'TimeoutError' && left < CALL_MS ? new OutOfTime() : error;
  }
}

async function rapid(host, path, params, deadline) {
  if (!KEYS.length) {
    throw new Error('No RapidAPI keys configured');
  }
  let lastError = null;
  for (const key of keysInOrder(host)) {
    const response = await get(`https://${host}${path}?${new URLSearchParams(params)}`, {
      headers: { 'X-RapidAPI-Key': key, 'X-RapidAPI-Host': host }
    }, deadline);
    if (response.status === 401 || response.status === 403 || response.status === 429) {
      benchedKeys.set(`${host}:${key}`, Date.now() + KEY_BENCH_MS);
      lastError = `Key rejected (status ${response.status})`;
      continue;
    }
    if (response.headers.get('x-ratelimit-requests-remaining') === '0') {
      benchedKeys.set(`${host}:${key}`, Date.now() + KEY_BENCH_MS);
    }
    if (response.status === 404) {
      throw new NotFound();
    }
    if (!response.ok) {
      throw new Error(`${host} answered ${response.status}`);
    }
    return response.json();
  }
  throw new Error(lastError || 'All RapidAPI keys failed');
}

async function lrclibJson(path, params, deadline) {
  const response = await get(`https://lrclib.net/api/${path}?${new URLSearchParams(params)}`, {
    headers: LRCLIB_HEADERS
  }, deadline);
  if (response.status === 404) return null;
  if (!response.ok) throw new Error(`LRCLIB answered ${response.status}`);
  return response.json();
}

function pickLrclib(records, terms, duration) {
  const scored = (Array.isArray(records) ? records : [])
    .filter((record) => record && !record.instrumental && (record.plainLyrics || record.syncedLyrics))
    .map((record) => {
      let score = titleScore(record.trackName, terms.title) * 4;
      if (terms.artist) score += titleScore(record.artistName, terms.artist) * 2;
      if (record.syncedLyrics) score += 2;
      if (duration && record.duration) score -= Math.min(4, Math.abs(record.duration - duration) / 5);
      return { record, score };
    })
    .filter((entry) => entry.score >= 4)
    .sort((a, b) => b.score - a.score);
  return scored[0]?.record || null;
}

function usable(record) {
  return Boolean(record && !record.instrumental && (record.plainLyrics || record.syncedLyrics));
}

function variants(text) {
  return new Set([ ...normalize(text).matchAll(VARIANT) ].map((match) => match[1]));
}

function extendsTitle(candidate, wanted) {
  const have = normalize(candidate);
  const want = normalize(wanted);
  return Boolean(have && want && (have === want || have.startsWith(`${want} `)));
}

function timedMatch(records, terms, reference) {
  if (!reference) return null;
  const allowed = variants(`${terms.full} ${terms.title}`);
  const full = normalize(terms.full);
  const gap = (record) => Math.abs(record.duration - reference);
  return (Array.isArray(records) ? records : [])
    .filter((record) => usable(record) && record.syncedLyrics && record.duration && gap(record) <= 3
      && extendsTitle(record.trackName, terms.title)
      && (!terms.artist || titleScore(record.artistName, terms.artist) >= 1)
      && [ ...variants(record.trackName) ].every((word) => allowed.has(word)))
    .sort((a, b) => (normalize(b.trackName) === full) - (normalize(a.trackName) === full) || gap(a) - gap(b))[0] || null;
}

async function fromLrclib(terms, deadline, duration) {
  const within = (found, seconds) => !(duration && found?.duration && Math.abs(found.duration - duration) > seconds);
  const upgrades = (found) => Boolean(found?.syncedLyrics && duration && found.duration && within(found, 3));
  const timed = duration >= 1 && duration <= 3600;
  let record = null;
  if (terms.artist) {
    if (terms.full && normalize(terms.full) !== normalize(terms.title)) {
      const params = { track_name: terms.full, artist_name: terms.artist };
      if (timed) params.duration = String(duration);
      const named = await lrclibJson('get', params, deadline);
      if (usable(named) && within(named, 20)) {
        record = named;
      }
    }
    if (!record?.syncedLyrics && timed) {
      const matched = await lrclibJson('get', { track_name: terms.title, artist_name: terms.artist, duration: String(duration) }, deadline);
      if (usable(matched) && (!record || matched.syncedLyrics)) {
        record = matched;
      }
    }
    if (!record?.syncedLyrics) {
      const exact = await lrclibJson('get', { track_name: terms.title, artist_name: terms.artist }, deadline);
      if (usable(exact) && within(exact, 20) && (!record || upgrades(exact))) {
        record = exact;
      }
    }
    if (!record?.syncedLyrics) {
      const results = await lrclibJson('search', { track_name: terms.title, artist_name: terms.artist }, deadline);
      const picked = pickLrclib(results, terms, duration);
      if (picked && (!record || upgrades(picked))) {
        record = picked;
      }
      if (record && !record.syncedLyrics) {
        record = timedMatch(results, terms, duration || record.duration) || record;
      }
    }
  }
  if (!record) {
    const results = await lrclibJson('search', { q: terms.whole || terms.title }, deadline);
    record = pickLrclib(results, terms, duration);
    if (record && !record.syncedLyrics) {
      record = timedMatch(results, terms, duration || record.duration) || record;
    }
  }
  if (!record) return null;
  const synced = normalizeLrc(record.syncedLyrics);
  const lyrics = cleanLyrics(record.plainLyrics || (synced ? synced.replace(/^\[\d+:\d+(?:\.\d+)?\]/gm, '') : ''));
  return lyrics ? { lyrics, synced, title: record.trackName, artist: record.artistName } : null;
}

const MUSIXMATCH_HOST = 'best-musixmatch-scraper-free-1000-calls.p.rapidapi.com';

async function fromMusixmatch(terms, deadline) {
  const search = async (params) => {
    const payload = await rapid(MUSIXMATCH_HOST, '/search/tracks', { ...params, has_lyrics: 'true', instrumental: 'exclude', page_size: '5' }, deadline);
    return Array.isArray(payload?.tracks) ? payload.tracks : [];
  };
  let tracks = await search(terms.artist ? { title: terms.title, artist: terms.artist } : { query: terms.title });
  if (!tracks.length && terms.artist && terms.whole) {
    tracks = await search({ query: terms.whole });
  }
  const usable = tracks.filter((track) => track?.id && track.has_lyrics !== false && !track.is_restricted);
  const match = usable.find((track) => titleScore(track.name, terms.title) === 3) || usable[0];
  if (!match) return null;
  const payload = await rapid(MUSIXMATCH_HOST, '/tracks/lyrics', { track: String(match.id) }, deadline);
  const lyrics = cleanLyrics(payload?.lyrics?.text);
  if (!lyrics) return null;
  const covers = match.album?.cover_images || {};
  return {
    lyrics,
    title: match.name,
    artist: match.artist?.name,
    albumArt: covers.size_500 || covers.size_350 || covers.size_800 || covers.size_100 || null
  };
}

function geniusText(payload) {
  const body = payload?.lyrics?.lyrics?.body || payload?.lyrics?.body || payload?.body;
  const text = payload?.lyrics_text || body?.plain || body?.html || (typeof payload?.lyrics === 'string' ? payload.lyrics : '');
  return cleanLyrics(text);
}

function pickGenius(results, terms) {
  const ranked = results
    .filter((song) => song?.id && (!song.lyrics_state || song.lyrics_state === 'complete'))
    .map((song) => ({
      song,
      score: titleScore(song.title, terms.title) * 2 + (terms.artist ? titleScore(song.artist_names || song.primary_artist?.name, terms.artist) : 0)
    }))
    .filter((entry) => entry.score >= 2)
    .sort((a, b) => b.score - a.score);
  return ranked[0]?.song || null;
}

const GENIUS_A_HOST = 'genius22.p.rapidapi.com';

async function fromGeniusA(terms, deadline) {
  const payload = await rapid(GENIUS_A_HOST, '/api/genius/v1/search/songs', { query: terms.whole || terms.title }, deadline);
  const results = payload?.songs || payload?.results || payload?.hits?.map((hit) => hit.result) || [];
  const song = pickGenius(results, terms);
  if (!song) return null;
  const lyrics = geniusText(await rapid(GENIUS_A_HOST, '/api/genius/v1/song/lyrics', { song_id: String(song.id) }, deadline));
  return lyrics ? { lyrics, title: song.title, artist: song.artist_names || song.primary_artist?.name, albumArt: song.song_art_image_thumbnail_url || null } : null;
}

const GENIUS_B_HOST = 'genius-song-lyrics1.p.rapidapi.com';

async function fromGeniusB(terms, deadline) {
  const payload = await rapid(GENIUS_B_HOST, '/search/', { q: terms.whole || terms.title, per_page: '5', page: '1' }, deadline);
  const results = (payload?.hits || payload?.response?.hits || []).map((hit) => hit?.result).filter(Boolean);
  const song = pickGenius(results, terms);
  if (!song) return null;
  const lyrics = geniusText(await rapid(GENIUS_B_HOST, '/song/lyrics/', { id: String(song.id), text_format: 'plain' }, deadline));
  return lyrics ? { lyrics, title: song.title, artist: song.artist_names || song.primary_artist?.name, albumArt: song.song_art_image_thumbnail_url || null } : null;
}

async function fromLyricsOvh(terms, deadline) {
  if (!terms.artist) return null;
  const response = await get(`https://api.lyrics.ovh/v1/${encodeURIComponent(terms.artist)}/${encodeURIComponent(terms.title)}`, {}, deadline);
  if (response.status === 404) return null;
  if (!response.ok) throw new Error(`lyrics.ovh answered ${response.status}`);
  const lyrics = cleanLyrics((await response.json())?.lyrics);
  return lyrics ? { lyrics } : null;
}

const MUSIXMATCH_LYRICS_HOST = 'musixmatch-song-lyrics-api.p.rapidapi.com';

async function fromMusixmatchLyrics(terms, deadline) {
  const payload = await rapid(MUSIXMATCH_LYRICS_HOST, '/lyrics', terms.artist ? { title: terms.title, artist: terms.artist } : { title: terms.title }, deadline);
  if (payload?.instrumental) return null;
  const lyrics = cleanLyrics(payload?.lyrics);
  return lyrics ? { lyrics, title: payload.trackName, artist: payload.artistName } : null;
}

const PROVIDERS = [
  ['LRCLIB', fromLrclib],
  ['Musixmatch', fromMusixmatch],
  ['Genius', fromGeniusA],
  ['Genius', fromGeniusB],
  ['Lyrics.ovh', fromLyricsOvh],
  ['Musixmatch', fromMusixmatchLyrics]
];

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    res.status(405).json({ status: 405, error: 'Method not allowed' });
    return;
  }
  const song = String(req.query.song || req.query.title || '').trim().slice(0, 200);
  const artist = String(req.query.artist || '').trim().slice(0, 200);
  const duration = Math.round(Number(req.query.duration)) || 0;
  if (!song) {
    res.status(400).json({ status: 400, error: 'Missing required "song" query parameter' });
    return;
  }
  if (!(await rateLimit(req, res, 'lyrics'))) return;

  const terms = searchTerms(song, artist);
  const deadline = Date.now() + BUDGET_MS;
  let unsure = false;
  let lastError = null;

  for (const [index, [source, provider]] of PROVIDERS.entries()) {
    if (benchedProviders.get(index) > Date.now() || deadline - Date.now() < 600) {
      unsure = true;
      continue;
    }
    try {
      const found = await provider(terms, deadline, duration);
      if (found?.lyrics) {
        res.setHeader('Cache-Control', FOUND_CACHE);
        res.status(200).json({
          status: 200,
          source,
          lyrics: found.lyrics,
          synced: found.synced || null,
          title: found.title || terms.title,
          artist: found.artist || terms.artist || null,
          albumArt: found.albumArt || null
        });
        return;
      }
    } catch (error) {
      if (error instanceof NotFound) continue;
      unsure = true;
      lastError = `${source}: ${error.message || 'timed out'}`;
      if (!(error instanceof OutOfTime) && !/No RapidAPI keys|Key rejected|keys failed/.test(error.message)) {
        benchedProviders.set(index, Date.now() + PROVIDER_BENCH_MS);
      }
    }
  }

  if (!unsure) {
    res.setHeader('Cache-Control', MISSING_CACHE);
  }
  res.status(404).json({ status: 404, error: 'No lyrics found for this song', detail: unsure ? lastError || 'Some lyrics services were unavailable' : undefined });
}
