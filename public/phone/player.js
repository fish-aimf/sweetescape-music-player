export function parseLyrics(text) {
  const parsed = [];
  String(text || '').split(/\r?\n/).forEach(raw => {
    const row = raw.trim();
    if (!row) {
      return;
    }
    const tail = row.match(/^(.*?)\s*\[(\d+):(\d{1,2}(?:\.\d+)?)\]\s*$/);
    if (tail && tail[1].trim() && !/^\[\d+:\d/.test(row)) {
      parsed.push({
        text: tail[1].trim(),
        time: Number(tail[2]) * 60 + Number(tail[3])
      });
      return;
    }
    const head = row.match(/^((?:\[\d+:\d{1,2}(?:[.:]\d+)?\]\s*)+)(.*)$/);
    if (head) {
      const words = head[2].replace(/<\d+:\d{1,2}(?:[.:]\d+)?>/g, '').replace(/\s+/g, ' ').trim();
      if (words) {
        for (const tag of head[1].matchAll(/\[(\d+):(\d{1,2}(?:[.:]\d+)?)\]/g)) {
          parsed.push({
            text: words,
            time: Number(tag[1]) * 60 + Number(tag[2].replace(':', '.'))
          });
        }
      }
      return;
    }
    if (!/^\[[a-z]+:.*\]$/i.test(row)) {
      parsed.push({
        text: row,
        time: null
      });
    }
  });
  const timed = parsed.some(line => line.time !== null);
  return {
    timed: timed,
    lines: timed ? parsed.filter(line => line.time !== null).sort((a, b) => a.time - b.time) : parsed
  };
}

function shuffled(items) {
  const list = [ ...items ];
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [ list[i], list[j] ] = [ list[j], list[i] ];
  }
  return list;
}

export class Player extends EventTarget {
  static STATE_KEY = 'phoneQueue';
  static ICON = {
    src: '/phone/icon-512.png',
    sizes: '512x512',
    type: 'image/png'
  };
  order = [];
  queue = [];
  index = -1;
  shuffle = false;
  repeat = 'off';
  token = 0;
  failures = 0;
  prepared = null;
  url = '';
  art = '';
  resumeAt = 0;
  constructor(audio, library) {
    super();
    this.audio = audio;
    this.library = library;
    audio.addEventListener('ended', () => this.advance());
    audio.addEventListener('playing', () => {
      this.failures = 0;
      this.setState('playing');
    });
    audio.addEventListener('pause', () => {
      if (!audio.ended) {
        this.setState('paused');
        this.remember();
      }
    });
    audio.addEventListener('loadedmetadata', () => {
      if (this.resumeAt && this.resumeAt < audio.duration - 2) {
        audio.currentTime = this.resumeAt;
      }
      this.resumeAt = 0;
    });
    audio.addEventListener('error', () => {
      if (audio.getAttribute('src')) {
        this.skipBroken(audio.error);
      }
    });
    if ('mediaSession' in navigator) {
      const actions = {
        play: () => this.play(),
        pause: () => audio.pause(),
        previoustrack: () => this.previous(),
        nexttrack: () => this.next(),
        seekto: details => {
          audio.currentTime = details.seekTime;
        }
      };
      Object.entries(actions).forEach(([ action, handler ]) => navigator.mediaSession.setActionHandler(action, handler));
    }
  }
  get song() {
    return this.library.songs.get(this.queue[this.index]) || null;
  }
  get playing() {
    return !this.audio.paused && !this.audio.ended;
  }
  emit(type, detail) {
    this.dispatchEvent(new CustomEvent(type, {
      detail: detail
    }));
  }
  setState(state) {
    if ('mediaSession' in navigator) {
      navigator.mediaSession.playbackState = state;
    }
    this.emit('state');
  }
  playable(ids) {
    return ids.filter(id => this.library.songs.get(id)?.file);
  }
  start(ids, id, mix = this.shuffle) {
    const list = this.playable(ids);
    if (!list.length) {
      return;
    }
    this.shuffle = mix;
    this.order = list;
    const first = id || (mix ? list[Math.floor(Math.random() * list.length)] : list[0]);
    this.queue = mix ? [ first, ...shuffled(list.filter(other => other !== first)) ] : [ ...list ];
    this.load(this.queue.indexOf(first), true);
  }
  async load(index, play) {
    const token = ++this.token;
    const song = this.library.songs.get(this.queue[index]);
    if (!song) {
      return;
    }
    this.index = index;
    let ready = this.takePrepared(song.id);
    try {
      ready = ready || await this.open(song);
    } catch (error) {
      if (token === this.token) {
        this.skipBroken(error);
      }
      return;
    }
    if (token !== this.token) {
      URL.revokeObjectURL(ready.url);
      return;
    }
    const oldUrl = this.url;
    this.url = ready.url;
    this.art = ready.art;
    this.audio.src = ready.url;
    this.setMetadata(song);
    if (play) {
      this.play();
    }
    if (oldUrl) {
      URL.revokeObjectURL(oldUrl);
    }
    this.emit('song');
    this.remember();
    this.prepareNext();
  }
  async open(song) {
    if (!song.file) {
      throw new Error('this song is not downloaded');
    }
    const [ blob, art ] = await Promise.all([ this.library.readFile(song.file), this.library.art(song.id) ]);
    return {
      id: song.id,
      url: URL.createObjectURL(blob),
      art: art || ''
    };
  }
  takePrepared(id) {
    const prepared = this.prepared;
    this.prepared = null;
    if (prepared && prepared.id !== id) {
      URL.revokeObjectURL(prepared.url);
      return null;
    }
    return prepared;
  }
  async prepareNext() {
    const id = this.queue[this.nextIndex()];
    const song = this.library.songs.get(id);
    if (this.prepared?.id === id && song) {
      return;
    }
    this.takePrepared('');
    if (!song || this.repeat === 'one') {
      return;
    }
    const token = this.token;
    try {
      const ready = await this.open(song);
      if (token !== this.token || this.prepared || this.queue[this.nextIndex()] !== id) {
        URL.revokeObjectURL(ready.url);
        return;
      }
      this.prepared = ready;
    } catch (error) {
      console.warn('Could not get the next song ready:', error);
    }
  }
  nextIndex() {
    if (this.index + 1 < this.queue.length) {
      return this.index + 1;
    }
    return this.repeat === 'off' ? -1 : 0;
  }
  skipBroken(error) {
    console.error('Could not play a song:', error);
    this.emit('problem', `Could not play ${this.song?.name || 'this song'}`);
    this.failures++;
    const next = this.nextIndex();
    if (next >= 0 && this.failures < Math.min(this.queue.length, 10)) {
      this.load(next, true);
    } else {
      this.setState('paused');
    }
  }
  play() {
    if (!this.audio.getAttribute('src')) {
      return;
    }
    this.audio.play().catch(error => {
      if (error.name === 'NotAllowedError') {
        this.setState('paused');
      }
    });
  }
  toggle() {
    if (this.playing) {
      this.audio.pause();
    } else {
      this.play();
    }
  }
  advance() {
    if (this.repeat === 'one') {
      this.audio.currentTime = 0;
      this.play();
      return;
    }
    const next = this.nextIndex();
    if (next < 0) {
      this.setState('paused');
      this.remember();
      return;
    }
    this.load(next, true);
  }
  next() {
    if (this.queue.length) {
      this.load((this.index + 1) % this.queue.length, true);
    }
  }
  previous() {
    if (this.audio.currentTime > 3 || this.queue.length < 2) {
      this.audio.currentTime = 0;
    } else {
      this.load((this.index - 1 + this.queue.length) % this.queue.length, true);
    }
  }
  setShuffle(on) {
    const current = this.queue[this.index];
    this.shuffle = on;
    if (current) {
      this.queue = on ? [ ...this.queue.slice(0, this.index + 1), ...shuffled(this.queue.slice(this.index + 1)) ] : [ ...this.order ];
      this.index = this.queue.indexOf(current);
    }
    this.changed();
  }
  setRepeat(mode) {
    this.repeat = mode;
    this.changed();
  }
  add(id, next) {
    if (!this.playable([ id ]).length) {
      return;
    }
    if (!this.queue.length) {
      this.order = [ id ];
      this.queue = [ id ];
      this.load(0, false);
      return;
    }
    if (id === this.queue[this.index]) {
      return;
    }
    const current = this.queue[this.index];
    const place = list => {
      const rest = list.filter(other => other !== id);
      rest.splice(next ? rest.indexOf(current) + 1 : rest.length, 0, id);
      return rest;
    };
    this.queue = place(this.queue);
    this.order = place(this.order);
    this.index = this.queue.indexOf(current);
    this.changed();
  }
  remove(id) {
    const at = this.queue.indexOf(id);
    if (at < 0) {
      return;
    }
    const wasPlaying = this.playing;
    this.queue.splice(at, 1);
    this.order = this.order.filter(other => other !== id);
    if (at < this.index) {
      this.index--;
    } else if (at === this.index) {
      this.index = Math.min(at, this.queue.length - 1);
      if (this.queue.length) {
        this.load(this.index, wasPlaying);
      } else {
        this.clear();
      }
      return;
    }
    this.changed();
  }
  clear() {
    this.token++;
    this.takePrepared('');
    this.audio.pause();
    this.audio.removeAttribute('src');
    this.audio.load();
    if (this.url) {
      URL.revokeObjectURL(this.url);
    }
    this.url = this.art = '';
    this.queue = [];
    this.order = [];
    this.index = -1;
    if ('mediaSession' in navigator) {
      navigator.mediaSession.metadata = null;
    }
    this.setState('none');
    this.changed();
    this.emit('song');
  }
  changed() {
    this.prepareNext();
    this.remember();
    this.emit('queue');
  }
  setMetadata(song) {
    if ('mediaSession' in navigator) {
      navigator.mediaSession.metadata = new MediaMetadata({
        title: song.name,
        artist: song.author,
        artwork: [ this.art ? {
          src: this.art
        } : Player.ICON ]
      });
    }
  }
  refreshArt(art) {
    this.art = art;
    this.setMetadata(this.song);
    this.emit('art');
  }
  remember() {
    localStorage.setItem(Player.STATE_KEY, JSON.stringify({
      order: this.order,
      queue: this.queue,
      index: this.index,
      time: this.audio.currentTime || this.resumeAt || 0,
      shuffle: this.shuffle,
      repeat: this.repeat
    }));
  }
  async restore() {
    let state = null;
    try {
      state = JSON.parse(localStorage.getItem(Player.STATE_KEY));
    } catch (error) {
      console.warn('Could not read the saved queue:', error);
    }
    if (!state) {
      return;
    }
    const current = state.queue?.[state.index];
    this.shuffle = state.shuffle === true;
    this.repeat = [ 'off', 'all', 'one' ].includes(state.repeat) ? state.repeat : 'off';
    this.queue = this.playable(state.queue || []);
    this.order = this.playable(state.order || []);
    const index = this.queue.indexOf(current);
    if (this.queue.length) {
      this.resumeAt = index >= 0 ? Number(state.time) || 0 : 0;
      await this.load(Math.max(index, 0), false);
    }
  }
}
