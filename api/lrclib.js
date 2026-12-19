import { rateLimit } from './_lib/rate-limit.js';
import { LRCLIB_HEADERS } from './_lib/lrclib.js';

const UPSTREAM = 'https://lrclib.net/api';
const CALL_MS = 8000;
const MAX_LYRICS = 40000;
const MAX_NAME = 300;
const MIN_LINES = 4;
const LINE = /^\[(\d{2,3}):([0-5]\d)\.(\d{2})\](.+)$/;
const TOKEN = /^[A-Za-z0-9_-]{8,128}:\d{1,20}$/;

function text(value) {
  return String(value ?? '').replace(/[\u0000-\u001f\u007f]+/g, ' ').replace(/\s+/g, ' ').trim();
}

function parseSynced(value, duration) {
  const rows = String(value ?? '').replace(/\r\n?/g, '\n').split('\n').filter(row => row.trim());
  if (!rows.length || rows.length > 2000) {
    return null;
  }
  const lines = [];
  let last = -1;
  for (const row of rows) {
    const match = row.match(LINE);
    if (!match) {
      return null;
    }
    const words = text(match[4]);
    const time = Number(match[1]) * 60 + Number(match[2]) + Number(match[3]) / 100;
    if (!words || words.length > 500 || time < last || time > duration) {
      return null;
    }
    last = time;
    lines.push({ tag: row.slice(0, row.indexOf(']') + 1), words });
  }
  if (lines.length < MIN_LINES || new Set(lines.map(line => line.tag)).size < MIN_LINES) {
    return null;
  }
  return lines;
}

async function upstream(path, init = {}) {
  return fetch(`${UPSTREAM}/${path}`, {
    ...init,
    headers: { ...LRCLIB_HEADERS, ...init.headers },
    signal: AbortSignal.timeout(CALL_MS)
  });
}

async function challenge(res) {
  const response = await upstream('request-challenge', { method: 'POST' });
  if (!response.ok) {
    return res.status(502).json({ error: 'upstream', message: `LRCLIB answered ${response.status}.` });
  }
  const data = await response.json().catch(() => null);
  const prefix = String(data?.prefix || '');
  const target = String(data?.target || '');
  if (!/^[A-Za-z0-9_-]{8,128}$/.test(prefix) || !/^[0-9A-Fa-f]{64}$/.test(target)) {
    return res.status(502).json({ error: 'upstream', message: 'LRCLIB sent a challenge SweetEscape does not understand.' });
  }
  return res.status(200).json({ prefix, target: target.toUpperCase() });
}

async function publish(req, res) {
  const body = req.body && typeof req.body === 'object' ? req.body : {};
  const token = String(body.token || '');
  const trackName = text(body.trackName);
  const artistName = text(body.artistName);
  const albumName = text(body.albumName);
  const duration = Number(body.duration);
  if (!TOKEN.test(token)) {
    return res.status(400).json({ error: 'invalid', message: 'The proof of work is missing.' });
  }
  if (!trackName || !artistName || !albumName || [ trackName, artistName, albumName ].some(name => name.length > MAX_NAME)) {
    return res.status(400).json({ error: 'invalid', message: 'Track, artist and album are all needed.' });
  }
  if (!Number.isInteger(duration) || duration < 1 || duration > 3600) {
    return res.status(400).json({ error: 'invalid', message: 'The song length is not valid.' });
  }
  if (typeof body.syncedLyrics !== 'string' || body.syncedLyrics.length > MAX_LYRICS) {
    return res.status(400).json({ error: 'invalid', message: 'The timed lyrics are missing or too long.' });
  }
  const lines = parseSynced(body.syncedLyrics, duration);
  if (!lines) {
    return res.status(400).json({ error: 'invalid', message: `Timed lyrics need at least ${MIN_LINES} lines, each with its own time, in order, and all within the song.` });
  }
  const syncedLyrics = lines.map(line => `${line.tag}${line.words}`).join('\n');
  const plainLyrics = lines.map(line => line.words).join('\n');

  const existing = await upstream(`get?${new URLSearchParams({ track_name: trackName, artist_name: artistName, album_name: albumName, duration: String(duration) })}`);
  if (existing.ok) {
    const record = await existing.json().catch(() => null);
    if (record?.syncedLyrics) {
      return res.status(409).json({ error: 'exists', id: record.id ?? null, message: 'LRCLIB already has timed lyrics for this exact track, so nothing was sent.' });
    }
  } else if (existing.status !== 404) {
    return res.status(502).json({ error: 'upstream', message: `LRCLIB answered ${existing.status}. Try again later.` });
  }

  const response = await upstream('publish', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'X-Publish-Token': token },
    body: JSON.stringify({ trackName, artistName, albumName, duration, plainLyrics, syncedLyrics })
  });
  if (response.status === 201 || response.ok) {
    return res.status(201).json({ ok: true });
  }
  const detail = await response.json().catch(() => ({}));
  if (response.status === 429) {
    const wait = Number(response.headers.get('retry-after')) || 60;
    res.setHeader('Retry-After', String(wait));
    return res.status(429).json({ error: 'rate_limited', retryAfter: wait, message: 'LRCLIB is busy. Try again in a little while.' });
  }
  if (response.status === 400 && detail?.name === 'IncorrectPublishTokenError') {
    return res.status(400).json({ error: 'token', message: 'The proof of work expired. Press Share again.' });
  }
  return res.status(response.status >= 500 ? 502 : 400).json({ error: 'rejected', message: text(detail?.message).slice(0, 300) || `LRCLIB answered ${response.status}.` });
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }
  const action = String(req.query.action || '');
  if (action !== 'challenge' && action !== 'publish') {
    return res.status(400).json({ error: 'invalid', message: 'Unknown action.' });
  }
  if (!(await rateLimit(req, res, 'lrclib'))) {
    return;
  }
  try {
    return await (action === 'challenge' ? challenge(res) : publish(req, res));
  } catch (error) {
    const timedOut = error?.name === 'TimeoutError';
    return res.status(timedOut ? 504 : 502).json({ error: 'upstream', message: timedOut ? 'LRCLIB took too long to answer. Try again.' : 'LRCLIB could not be reached. Try again.' });
  }
}
