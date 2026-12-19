const BASE = new URL('./', import.meta.url);

const API = 'https://lrclib.net/api';

const APP_ID = 'E522itom09eKuvcEGFhTv4Ka9yYnxSb7ZPOZszqINgY';

const CLIENT = 'SweetEscape (https://sweetescape.vercel.app)';

const SHARED_KEY = 'lrclibShared';

const SAME_LENGTH = 2;

const MIN_LINES = 4;

const CHALLENGE_MS = 4 * 60 * 1000;

const NOISE = /official|video|audio|lyrics?|visuali[sz]er|\bhd\b|\b4k\b|\bmv\b|explicit|\bclean\b|prod\.?|\bfeat\b|\bft\b/i;

const EDITS = /\b(sped[\s-]*up|speed[\s-]*up|slowed|nightcore|daycore|8d|reverb(?:ed)?|bass[\s-]*boost(?:ed)?|mash[\s-]*up|pitched|chipmunk)\b/i;

const VERSIONS = /\b(remix|mix|edit|live|acoustic|instrumental|karaoke|cover|remaster(?:ed)?|demo|extended|unplugged|version|session|stripped|re-?recorded)\b/gi;

const VIDEO = /\b(official\s+(?:music\s+)?video|music\s+video|mv|lyric\s+video|visuali[sz]er)\b/i;

let current = null;

class ShareError extends Error {
  constructor(message, quiet = false) {
    super(message);
    this.quiet = quiet;
  }
}

function loadStyles() {
  if (document.querySelector('link[data-lrclib-styles]')) {
    return Promise.resolve();
  }
  return new Promise((resolve, reject) => {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = new URL('publish.css', BASE).href;
    link.dataset.lrclibStyles = '';
    link.onload = resolve;
    link.onerror = () => {
      link.remove();
      reject(new Error('publish.css failed to load'));
    };
    document.head.appendChild(link);
  });
}

export async function open(app, details) {
  await loadStyles();
  current?.close();
  current = new LrclibShare(app, details);
  return current;
}

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) {
    node.className = className;
  }
  if (text !== undefined) {
    node.textContent = text;
  }
  return node;
}

function norm(text) {
  return String(text || '').toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
}

function clean(text) {
  return String(text || '').replace(/\s+/g, ' ').trim();
}

function clock(seconds) {
  const whole = Math.max(0, Math.round(seconds));
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, '0')}`;
}

function lrcTag(seconds) {
  const whole = Math.max(0, Math.round(seconds * 100));
  const rest = whole % 6000;
  return `[${String(Math.floor(whole / 6000)).padStart(2, '0')}:${String(Math.floor(rest / 100)).padStart(2, '0')}.${String(rest % 100).padStart(2, '0')}]`;
}

function cleanTitle(text) {
  return clean(String(text || '')
    .split('|')[0]
    .replace(/[([{【]([^)\]}】]*)[)\]}】]/g, (whole, inner) => NOISE.test(inner) ? ' ' : whole)
    .replace(/\s(?:feat|ft|featuring)\b.*$/i, ' ')
    .replace(/\s+official\s+(?:music\s+|lyrics?\s+)?(?:video|audio|visualizer)\s*$/i, ' '));
}

function cleanArtist(text) {
  let name = String(text || '').replace(/\s*-\s*topic$/i, '').replace(/\s(?:feat|ft|featuring)\b.*$/i, '');
  if (/vevo$/i.test(name)) {
    name = name.replace(/vevo$/i, '').replace(/([a-z])([A-Z])/g, '$1 $2');
  }
  return clean(name);
}

function guessNames(song) {
  const name = String(song.name || '');
  const split = name.match(/^(.+?)\s+[-–—]\s+(.+)$/);
  return {
    track: cleanTitle(split ? split[2] : name) || clean(name),
    artist: cleanArtist(split ? split[1] : song.author)
  };
}

function canonicalLrc(text) {
  const rows = [];
  for (const row of String(text || '').split(/\r?\n/)) {
    const head = row.trim().match(/^((?:\[\d+:\d{1,2}(?:[.:]\d+)?\]\s*)+)(.*)$/);
    const words = head ? norm(head[2].replace(/<[^>]*>/g, '')) : '';
    if (!words) {
      continue;
    }
    for (const tag of head[1].matchAll(/\[(\d+):(\d{1,2}(?:[.:]\d+)?)\]/g)) {
      rows.push([ Math.round((Number(tag[1]) * 60 + Number(tag[2].replace(':', '.'))) * 10), words ]);
    }
  }
  return rows.sort((a, b) => a[0] - b[0]).map(([ time, words ]) => `${time} ${words}`).join('\n');
}

function readShared() {
  try {
    const list = JSON.parse(localStorage.getItem(SHARED_KEY) || '[]');
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
}

class LrclibShare {
  constructor(app, { song, lines, duration, source, fileName, videoId }) {
    this.app = app;
    this.song = song;
    this.duration = Math.round(duration);
    this.source = source;
    this.fileName = fileName || '';
    this.videoId = videoId || '';
    this.lines = lines.filter(line => clean(line.text) && Number.isFinite(line.time)).map(line => ({ text: clean(line.text), time: Math.max(0, line.time) })).sort((a, b) => a.time - b.time);
    this.synced = this.lines.map(line => `${lrcTag(line.time)}${line.text}`).join('\n');
    this.lookup = { state: 'idle', key: '', records: [] };
    this.lookupTimer = 0;
    this.lookupRun = 0;
    this.busy = false;
    this.stopWork = null;
    this.closed = false;
    this.build();
    const names = guessNames(song);
    this.trackInput.value = names.track;
    this.artistInput.value = names.artist;
    this.dialog.open();
    this.render();
    this.runLookup();
    (this.artistInput.value ? this.albumInput : this.artistInput).focus();
  }

  build() {
    this.dialog = UI.modal({
      title: 'Share timings to LRCLIB',
      icon: 'fa-cloud-arrow-up',
      size: 'lg',
      className: 'lrclib-overlay',
      bodyClassName: 'lrclib-body',
      dismissible: false,
      onClose: () => this.close(true)
    });
    const { body } = this.dialog;

    body.append(el('p', 'lrclib-note', 'LRCLIB is a free, open lyrics library used by many music apps. Your timings are filed under the exact track, artist, album and length below, so other apps play them with the same recording. Only share timings you made for a released song.'));

    const recording = el('div', 'ui-card lrclib-recording');
    const icon = el('i', this.source === 'youtube' ? 'fab fa-youtube' : 'fas fa-file-audio');
    const what = el('div', 'lrclib-recording__text');
    what.append(el('strong', '', 'Timed against'), el('span', '', this.source === 'youtube' ? `YouTube video ${this.videoId}` : this.fileName || 'An audio file'));
    const length = el('div', 'lrclib-recording__length');
    length.append(el('strong', '', clock(this.duration)), el('span', '', 'length'));
    recording.append(icon, what, length);
    body.append(recording);

    const fields = el('div', 'lrclib-fields');
    this.trackInput = this.field(fields, 'Track', 'The song title as released, with Remix, Live or Acoustic if it is one');
    this.artistInput = this.field(fields, 'Artist', 'The main artist as credited on the release');
    this.albumInput = this.field(fields, 'Album', 'The album or EP it is on. For a single, the single’s title');
    body.append(fields);
    [ this.trackInput, this.artistInput ].forEach(input => input.addEventListener('input', () => {
      clearTimeout(this.lookupTimer);
      this.lookup = { state: 'waiting', key: '', records: [] };
      this.render();
      this.lookupTimer = setTimeout(() => this.runLookup(), 600);
    }));
    this.albumInput.addEventListener('input', () => this.render());

    this.checkLine = el('p', 'lrclib-check');
    this.checkLine.setAttribute('role', 'status');
    this.problems = el('ul', 'lrclib-problems');
    body.append(this.checkLine, this.problems);

    const confirm = el('div', 'lrclib-confirm');
    this.ownBox = this.checkbox(confirm, 'I timed these lines myself while listening to this recording, and played them back to check them.');
    this.releaseBox = this.checkbox(confirm, 'This recording is the released song named above, not a fan edit, cover or a different mix.');
    this.videoBox = this.checkbox(confirm, 'The video plays the song exactly as released, with no intro, outro or extra scenes.');
    this.lengthBox = this.checkbox(confirm, '');
    body.append(confirm);

    const preview = el('details', 'lrclib-preview');
    const shown = this.lines.slice(0, 8).map(line => `${lrcTag(line.time)}${line.text}`);
    if (this.lines.length > 8) {
      shown.push(`… ${this.lines.length - 8} more`);
    }
    preview.append(el('summary', '', `What gets sent: ${this.lines.length} timed lines, the last at ${clock(this.lines[this.lines.length - 1]?.time || 0)}`), el('pre', 'lrclib-preview__text', shown.join('\n')));
    body.append(preview);

    this.status = el('p', 'lrclib-status');
    this.status.setAttribute('role', 'status');
    const cancel = UI.button('Cancel', { variant: 'ghost', onClick: () => this.dialog.close() });
    this.shareBtn = UI.button('Share to LRCLIB', { variant: 'primary', icon: 'fa-cloud-arrow-up', onClick: () => this.share() });
    const actions = el('div', 'lrclib-actions');
    actions.append(cancel, this.shareBtn);
    this.dialog.addFooter(this.status, actions).classList.add('lrclib-footer');
  }

  field(host, label, hint) {
    const wrap = el('label', 'lrclib-field');
    const input = el('input', 'ui-input');
    input.type = 'text';
    input.maxLength = 300;
    input.spellcheck = false;
    input.placeholder = hint;
    wrap.append(el('span', 'lrclib-field__label', label), input);
    host.append(wrap);
    return input;
  }

  checkbox(host, text) {
    const wrap = el('label', 'lrclib-tick');
    const box = el('input');
    box.type = 'checkbox';
    box.addEventListener('change', () => this.render());
    const caption = el('span', '', text);
    wrap.append(box, caption);
    host.append(wrap);
    return box;
  }

  values() {
    return {
      track: clean(this.trackInput.value),
      artist: clean(this.artistInput.value),
      album: clean(this.albumInput.value)
    };
  }

  lookupKey() {
    const { track, artist } = this.values();
    return `${norm(track)}|${norm(artist)}`;
  }

  async runLookup() {
    clearTimeout(this.lookupTimer);
    const { track, artist } = this.values();
    const key = this.lookupKey();
    const run = ++this.lookupRun;
    if (!track || !artist) {
      this.lookup = { state: 'idle', key: '', records: [] };
      this.render();
      return this.lookup;
    }
    this.lookup = { state: 'checking', key, records: [] };
    this.render();
    let next;
    try {
      const params = new URLSearchParams({ track_name: track, artist_name: artist });
      const response = await fetch(`${API}/search?${params}`, {
        headers: { 'Lrclib-App-Id': APP_ID, 'Lrclib-Client': CLIENT },
        signal: AbortSignal.timeout(12000)
      });
      if (!response.ok) {
        throw new Error(`LRCLIB answered ${response.status}`);
      }
      const list = await response.json();
      next = { state: 'done', key, records: Array.isArray(list) ? list : [] };
    } catch (error) {
      console.warn('LRCLIB lookup failed:', error);
      next = { state: 'failed', key, records: [] };
    }
    if (run === this.lookupRun && !this.closed) {
      this.lookup = next;
      const exact = this.sameSong().find(record => Math.abs(record.duration - this.duration) <= SAME_LENGTH && record.albumName);
      if (exact && !this.albumInput.value.trim()) {
        this.albumInput.value = exact.albumName;
      }
      this.render();
    }
    return next;
  }

  sameSong() {
    const { track, artist } = this.values();
    const wantTrack = norm(track);
    const wantArtist = norm(artist);
    return this.lookup.records.filter(record => {
      const haveArtist = norm(record?.artistName);
      return record && !record.instrumental && norm(record.trackName) === wantTrack && haveArtist && (haveArtist.includes(wantArtist) || wantArtist.includes(haveArtist));
    });
  }

  assess() {
    const { track, artist, album } = this.values();
    const blocks = [];
    const notes = [];
    const needs = { video: false, length: '' };
    const title = String(this.song.name || '');

    if (!track || !artist || !album) {
      blocks.push('Fill in the track, artist and album.');
    }
    const edit = title.match(EDITS) || track.match(EDITS);
    if (edit) {
      blocks.push(`This looks like a “${edit[1]}” edit. LRCLIB is for released recordings, so edits like that aren’t shared.`);
    }
    const missing = [ ...new Set([ ...title.matchAll(VERSIONS) ].map(match => match[1].toLowerCase())) ].filter(word => !` ${norm(track)} `.includes(` ${norm(word)} `));
    if (missing.length) {
      blocks.push(`The song’s title says “${missing.join('”, “')}”. Put that in the track name too, so the timings are filed under the right version.`);
    }
    const distinct = new Set(this.lines.map(line => lrcTag(line.time))).size;
    if (this.lines.length < MIN_LINES || distinct < MIN_LINES) {
      blocks.push(`Time at least ${MIN_LINES} lines, each at its own moment, before sharing.`);
    }
    const last = this.lines[this.lines.length - 1]?.time || 0;
    if (last > this.duration) {
      blocks.push(`The last line is timed at ${clock(last)}, but the recording is only ${clock(this.duration)} long.`);
    }
    if (this.duration < 1 || this.duration > 3600) {
      blocks.push('LRCLIB only takes songs between 1 second and an hour long.');
    }
    const shared = track && artist && readShared().find(item => item.t === norm(track) && item.a === norm(artist) && Math.abs(item.d - this.duration) <= SAME_LENGTH);
    if (shared) {
      blocks.push('You already shared timings for this track from this device.');
    }
    if (this.source === 'youtube' && VIDEO.test(title)) {
      needs.video = true;
    }

    const lookup = this.lookup;
    const current = lookup.key && lookup.key === this.lookupKey();
    if (!track || !artist) {
      notes.push('');
    } else if (!current || lookup.state === 'checking' || lookup.state === 'waiting') {
      notes.push('Checking what LRCLIB already has for this track…');
      blocks.push('');
    } else if (lookup.state === 'failed') {
      notes.push('LRCLIB could not be checked for this track, so nothing can be shared yet.');
      blocks.push('Check your connection, then change a name or reopen this to try again.');
    } else {
      const mine = canonicalLrc(this.synced);
      const copied = lookup.records.some(record => record?.syncedLyrics && canonicalLrc(record.syncedLyrics) === mine);
      const same = this.sameSong();
      const exact = same.filter(record => Math.abs(record.duration - this.duration) <= SAME_LENGTH);
      if (copied) {
        blocks.push('These exact timings are already on LRCLIB, so there is nothing new to share.');
      } else if (exact.some(record => record.syncedLyrics)) {
        const found = exact.find(record => record.syncedLyrics);
        blocks.push(`LRCLIB already has timed lyrics for this track at ${clock(found.duration)}${found.albumName ? ` (album “${found.albumName}”)` : ''}. Nothing needs sharing.`);
      } else if (exact.length) {
        notes.push(`LRCLIB has the words for this track at ${clock(exact[0].duration)} but no timings, so yours fill the gap.`);
      } else if (same.length) {
        const lengths = [ ...new Set(same.map(record => clock(record.duration))) ].slice(0, 4);
        notes.push(`LRCLIB knows this song at ${lengths.join(', ')}, but your recording is ${clock(this.duration)}. It may be a different version, such as a music video with an intro or a radio edit.`);
        needs.length = `My recording is a released version of this song that is ${clock(this.duration)} long, and the names above match that version.`;
      } else {
        notes.push('LRCLIB doesn’t have this track yet. Double-check the names: they are what other apps search for.');
      }
    }
    return { blocks, notes, needs };
  }

  render() {
    if (this.closed) {
      return;
    }
    const { blocks, notes, needs } = this.assess();
    this.checkLine.textContent = notes.filter(Boolean).join(' ');
    this.checkLine.hidden = !this.checkLine.textContent;
    this.problems.replaceChildren(...blocks.filter(Boolean).map(text => el('li', '', text)));
    this.problems.hidden = !this.problems.childElementCount;
    this.videoBox.closest('label').hidden = !needs.video;
    this.lengthBox.closest('label').hidden = !needs.length;
    this.lengthBox.nextElementSibling.textContent = needs.length;
    const ticked = this.ownBox.checked && this.releaseBox.checked && (!needs.video || this.videoBox.checked) && (!needs.length || this.lengthBox.checked);
    this.ready = !blocks.length && ticked;
    this.shareBtn.disabled = this.busy || !this.ready;
    [ this.trackInput, this.artistInput, this.albumInput, this.ownBox, this.releaseBox, this.videoBox, this.lengthBox ].forEach(input => {
      input.disabled = this.busy;
    });
    if (!this.busy) {
      this.setStatus(blocks.length || ticked ? '' : 'Tick the boxes above once you have checked them.');
    }
  }

  setStatus(text, tone = '') {
    this.status.textContent = text;
    this.status.dataset.tone = tone;
  }

  async share() {
    if (this.busy || !this.ready) {
      return;
    }
    const blocked = this.app.lyricsNetworkBlock();
    if (blocked) {
      this.setStatus(blocked, 'warn');
      return;
    }
    this.busy = true;
    this.render();
    try {
      this.setStatus('Checking LRCLIB one more time…');
      await this.runLookup();
      this.busy = true;
      this.render();
      if (!this.ready) {
        throw new ShareError('Something changed on LRCLIB. Read the notes above before sharing.');
      }
      const { track, artist, album } = this.values();
      let result = await this.publish(track, artist, album);
      if (result.response.status === 400 && result.data.error === 'token') {
        result = await this.publish(track, artist, album);
      }
      const { response, data } = result;
      if (response.status === 201) {
        this.remember(track, artist);
        this.app.showNotification(`Thanks! Your timings for “${track}” are on LRCLIB now.`, 'success');
        this.dialog.close();
        return;
      }
      if (response.status === 409) {
        this.remember(track, artist);
      }
      throw new ShareError(data.message || (response.status === 429 ? 'Too many shares right now. Try again in a little while.' : `Sharing failed (${response.status}). Try again later.`));
    } catch (error) {
      if (this.closed || error.quiet) {
        return;
      }
      if (!(error instanceof ShareError)) {
        console.error('Sharing to LRCLIB failed:', error);
      }
      this.busy = false;
      this.render();
      this.setStatus(error instanceof ShareError ? error.message : 'LRCLIB could not be reached. Check your connection and try again.', 'warn');
    } finally {
      if (!this.closed && this.busy) {
        this.busy = false;
        this.render();
      }
    }
  }

  async publish(track, artist, album) {
    const token = await this.proveWork();
    this.setStatus('Sending your timings…');
    const response = await this.app.apiFetch('/api/lrclib?action=publish', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ token, trackName: track, artistName: artist, albumName: album, duration: this.duration, syncedLyrics: this.synced })
    });
    const data = await response.json().catch(() => ({}));
    return { response, data };
  }

  async proveWork() {
    this.setStatus('Asking LRCLIB for an anti-spam check…');
    const response = await this.app.apiFetch('/api/lrclib?action=challenge', { method: 'POST' });
    const data = await response.json().catch(() => ({}));
    if (!response.ok || !data.prefix || !/^[0-9A-F]{64}$/.test(data.target || '')) {
      throw new ShareError(data.message || (response.status === 429 ? 'Too many shares right now. Try again in a little while.' : 'LRCLIB did not send an anti-spam check. Try again later.'));
    }
    if (this.closed) {
      throw new ShareError('', true);
    }
    const count = Math.max(1, Math.min(4, (navigator.hardwareConcurrency || 2) - 1));
    this.setStatus('Your browser is doing LRCLIB’s anti-spam check. This usually takes a few seconds…');
    return new Promise((resolve, reject) => {
      const workers = [];
      let tried = 0;
      let timer = 0;
      const stop = () => {
        workers.forEach(worker => worker.terminate());
        clearTimeout(timer);
        this.stopWork = null;
      };
      timer = setTimeout(() => {
        stop();
        reject(new ShareError('The anti-spam check took too long on this device. Try again, ideally with fewer tabs open.'));
      }, CHALLENGE_MS);
      this.stopWork = () => {
        stop();
        reject(new ShareError('', true));
      };
      for (let index = 0; index < count; index++) {
        const worker = new Worker(new URL('pow-worker.js', BASE));
        worker.onmessage = ({ data: message }) => {
          if (typeof message?.nonce === 'string') {
            stop();
            resolve(`${data.prefix}:${message.nonce}`);
          } else if (message?.tried) {
            tried += message.tried;
            this.setStatus(`Your browser is doing LRCLIB’s anti-spam check… ${(tried / 1e6).toFixed(1)} million tries so far.`);
          }
        };
        worker.onerror = event => {
          event.preventDefault();
          stop();
          reject(new ShareError('The anti-spam check could not run in this browser.'));
        };
        workers.push(worker);
        worker.postMessage({ prefix: data.prefix, target: data.target, start: index, step: count });
      }
    });
  }

  remember(track, artist) {
    const list = readShared().filter(item => item && typeof item === 'object').slice(-199);
    list.push({ t: norm(track), a: norm(artist), d: this.duration, at: Date.now() });
    try {
      localStorage.setItem(SHARED_KEY, JSON.stringify(list));
    } catch (error) {
      console.warn('Could not remember the LRCLIB share:', error);
    }
  }

  close(fromDialog = false) {
    if (this.closed) {
      return;
    }
    this.closed = true;
    clearTimeout(this.lookupTimer);
    this.lookupRun++;
    this.stopWork?.();
    if (!fromDialog) {
      this.dialog.overlay.remove();
    }
    if (current === this) {
      current = null;
    }
  }
}
