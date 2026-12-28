class SongFiles {
  static DB_NAME = 'PhoneTestFiles';
  static async open() {
    const files = new SongFiles();
    try {
      const root = await navigator.storage.getDirectory();
      files.folder = await root.getDirectoryHandle('phone-test', {
        create: true
      });
      const probe = await files.folder.getFileHandle('probe', {
        create: true
      });
      const writable = await probe.createWritable();
      await writable.write(new Blob([ 'probe' ]));
      await writable.close();
      const { size } = await probe.getFile();
      await files.folder.removeEntry('probe');
      if (size !== 5) {
        throw new Error('the app folder does not keep data');
      }
      files.kind = 'app folder';
    } catch (error) {
      files.folder = null;
      files.kind = 'database';
      files.db = await SongFiles.openDatabase();
    }
    return files;
  }
  static openDatabase() {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open(SongFiles.DB_NAME, 1);
      request.onupgradeneeded = () => request.result.createObjectStore('files');
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }
  run(mode, action) {
    return new Promise((resolve, reject) => {
      const transaction = this.db.transaction('files', mode);
      const request = action(transaction.objectStore('files'));
      transaction.oncomplete = () => resolve(request.result);
      transaction.onerror = transaction.onabort = () => reject(transaction.error);
    });
  }
  async save(id, file) {
    if (!this.folder) {
      await this.run('readwrite', store => store.put(file, id));
      return;
    }
    const handle = await this.folder.getFileHandle(id, {
      create: true
    });
    const writable = await handle.createWritable();
    await writable.write(file);
    await writable.close();
  }
  async read(id) {
    if (!this.folder) {
      const file = await this.run('readonly', store => store.get(id));
      if (!file) {
        throw new Error('the saved file is missing');
      }
      return file;
    }
    return (await this.folder.getFileHandle(id)).getFile();
  }
  async remove(id) {
    if (this.folder) {
      await this.folder.removeEntry(id);
    } else {
      await this.run('readwrite', store => store.delete(id));
    }
  }
}

class PhoneTest {
  static SONGS_KEY = 'phoneTestSongs';
  static RESULTS_KEY = 'phoneTestResults';
  static LOG_KEY = 'phoneTestLog';
  static LOG_LIMIT = 300;
  static QUICK_SECONDS = 20;
  static EARLY_SECONDS = 0.6;
  static PROOF_SECONDS = 5;
  static FOLDER_LIMIT = 5;
  static TYPES = {
    mp3: 'audio/mpeg',
    m4a: 'audio/mp4',
    aac: 'audio/aac',
    wav: 'audio/wav',
    flac: 'audio/flac'
  };
  static CHECKS = [ [ 'installed', 'Opened from the Home Screen', 1 ], [ 'cached', 'Ready to open offline', 1 ], [ 'saved', 'Songs saved in the app', 3 ], [ 'folder', 'Music folder can be read', 1 ], [ 'openedOffline', 'Opened in airplane mode', 1 ], [ 'playedOffline', 'Songs played in airplane mode', 1 ], [ 'lockedNext', 'Next songs started while locked', 2 ], [ 'lockButtons', 'Lock screen skip buttons used', 1 ] ];
  constructor() {
    this.els = Object.fromEntries([ ...document.querySelectorAll('[id]') ].map(el => [ el.id, el ]));
    this.audio = this.els.audio;
    this.songs = this.load(PhoneTest.SONGS_KEY, []);
    this.results = this.load(PhoneTest.RESULTS_KEY, {});
    this.lines = this.load(PhoneTest.LOG_KEY, []);
    this.index = 0;
    this.token = 0;
    this.prepared = null;
    this.currentUrl = '';
    this.switchedAt = 0;
    this.proof = null;
  }
  load(key, fallback) {
    try {
      return JSON.parse(localStorage.getItem(key)) || fallback;
    } catch (error) {
      return fallback;
    }
  }
  save(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  }
  async start() {
    const installed = navigator.standalone === true || matchMedia('(display-mode: standalone)').matches;
    this.els.installHint.hidden = installed;
    this.log(`Opened ${installed ? 'from the Home Screen' : 'in the browser'}, ${navigator.onLine ? 'online' : 'offline'}`);
    if (installed) {
      this.pass('installed');
    }
    if (installed && !navigator.onLine) {
      this.pass('openedOffline');
    }
    this.bind();
    this.render();
    this.setupOffline();
    try {
      this.files = await SongFiles.open();
      this.log(`Songs are kept in the ${this.files.kind}`);
      if (this.songs.length) {
        await this.playAt(0, false);
      }
    } catch (error) {
      this.fail('Could not open the song storage', error);
    }
  }
  bind() {
    const { audio, els } = this;
    els.fileInput.addEventListener('change', () => this.addFiles([ ...els.fileInput.files ]));
    els.folderInput.addEventListener('change', () => this.addFolder([ ...els.folderInput.files ]));
    els.previousBtn.addEventListener('click', () => this.step(-1));
    els.nextBtn.addEventListener('click', () => this.step(1));
    els.quickInput.addEventListener('change', () => this.skipToEnding());
    els.copyBtn.addEventListener('click', () => this.copyResults());
    els.resetBtn.addEventListener('click', () => this.resetResults());
    els.removeBtn.addEventListener('click', () => this.removeSongs());
    audio.addEventListener('loadedmetadata', () => this.skipToEnding());
    audio.addEventListener('playing', () => this.onPlaying());
    audio.addEventListener('seeked', () => {
      if (this.proof) {
        this.proof.from = audio.currentTime;
      }
    });
    audio.addEventListener('timeupdate', () => this.onTime());
    audio.addEventListener('ended', () => this.advance());
    audio.addEventListener('pause', () => {
      if (!audio.ended) {
        this.log('Paused');
      }
      this.setPlaybackState('paused');
    });
    audio.addEventListener('error', () => {
      if (audio.getAttribute('src')) {
        this.fail('The player could not read this song', audio.error);
      }
    });
    document.addEventListener('visibilitychange', () => {
      this.log(document.hidden ? 'Locked or in the background' : 'Back on screen');
      this.render();
    });
    window.addEventListener('online', () => this.log('Online'));
    window.addEventListener('offline', () => this.log('Offline'));
    if ('mediaSession' in navigator) {
      const actions = {
        play: () => this.play(),
        pause: () => audio.pause(),
        previoustrack: () => this.lockButton(-1),
        nexttrack: () => this.lockButton(1),
        seekto: details => {
          audio.currentTime = details.seekTime;
        }
      };
      Object.entries(actions).forEach(([ action, handler ]) => navigator.mediaSession.setActionHandler(action, handler));
    }
  }
  async setupOffline() {
    if (!('serviceWorker' in navigator)) {
      this.log('This browser cannot open the page offline');
      return;
    }
    try {
      await navigator.serviceWorker.register('/phone-test/sw.js', {
        scope: '/phone-test/'
      });
      await navigator.serviceWorker.ready;
      if (await caches.match('/phone-test/index.html')) {
        this.pass('cached');
      }
    } catch (error) {
      if (navigator.onLine) {
        this.fail('Could not save the page for offline use', error);
      }
    }
  }
  addFolder(files) {
    const songs = files.filter(file => !file.name.startsWith('.') && PhoneTest.TYPES[file.name.split('.').pop().toLowerCase()]).sort((a, b) => a.name.localeCompare(b.name));
    this.els.folderInput.value = '';
    this.log(`Folder opened: ${songs.length} songs, ${this.megabytes(songs.reduce((total, song) => total + song.size, 0))}`);
    if (songs.length) {
      this.pass('folder');
    }
    return this.addFiles(songs.slice(0, PhoneTest.FOLDER_LIMIT));
  }
  async addFiles(files) {
    this.els.fileInput.value = '';
    if (!files.length || !this.files) {
      return;
    }
    const wasEmpty = !this.songs.length;
    const persisted = await navigator.storage?.persist?.().catch(() => false);
    this.log(`Protected storage: ${persisted ? 'yes' : 'no'}`);
    for (const [ i, file ] of files.entries()) {
      this.els.status.textContent = `Saving ${i + 1} of ${files.length}: ${file.name}`;
      const extension = (file.name.match(/\.(\w+)$/)?.[1] || 'mp3').toLowerCase();
      const id = `${Date.now()}-${i}.${extension}`;
      const startedAt = Date.now();
      try {
        await this.files.save(id, file);
        const { size } = await this.files.read(id);
        if (size !== file.size) {
          await this.files.remove(id);
          throw new Error(`only ${size} of ${file.size} bytes were kept`);
        }
        this.songs.push({
          id: id,
          name: file.name.replace(/\.\w+$/, ''),
          size: file.size,
          type: file.type || PhoneTest.TYPES[extension] || 'audio/mpeg'
        });
        this.save(PhoneTest.SONGS_KEY, this.songs);
        this.log(`Saved ${file.name} (${this.megabytes(file.size)}) in ${Date.now() - startedAt} ms`);
      } catch (error) {
        this.fail(`Could not save ${file.name}`, error);
      }
    }
    if (wasEmpty && this.songs.length) {
      await this.playAt(0, false);
    } else {
      this.prepareNext();
    }
    this.render();
  }
  async urlFor(song) {
    const file = await this.files.read(song.id);
    if (file.size !== song.size) {
      throw new Error('the saved file is incomplete');
    }
    return URL.createObjectURL(file.slice(0, file.size, song.type));
  }
  async playAt(index, play) {
    const token = ++this.token;
    const song = this.songs[index];
    if (!song) {
      return;
    }
    let url = '';
    try {
      url = this.takePrepared(song) || await this.urlFor(song);
    } catch (error) {
      this.fail(`Could not open ${song.name}`, error);
      return;
    }
    if (token !== this.token) {
      URL.revokeObjectURL(url);
      return;
    }
    const oldUrl = this.currentUrl;
    this.index = index;
    this.currentUrl = url;
    this.proof = null;
    this.audio.src = url;
    this.setMetadata(song);
    if (play) {
      this.play();
    }
    if (oldUrl) {
      URL.revokeObjectURL(oldUrl);
    }
    this.render();
    this.prepareNext();
  }
  play() {
    this.audio.play().catch(error => {
      if (error.name !== 'AbortError') {
        this.fail('Playback was refused', error);
      }
    });
  }
  takePrepared(song) {
    const prepared = this.prepared;
    this.prepared = null;
    if (!prepared) {
      return '';
    }
    if (prepared.id === song.id) {
      return prepared.url;
    }
    URL.revokeObjectURL(prepared.url);
    return '';
  }
  async prepareNext() {
    const song = this.songs[(this.index + 1) % this.songs.length];
    const token = this.token;
    if (!song || this.prepared?.id === song.id) {
      return;
    }
    try {
      const url = await this.urlFor(song);
      if (token !== this.token || this.prepared) {
        URL.revokeObjectURL(url);
        return;
      }
      this.prepared = {
        id: song.id,
        url: url
      };
    } catch (error) {
      this.fail(`Could not get ${song.name} ready`, error);
    }
  }
  step(direction) {
    if (this.songs.length) {
      this.switchedAt = 0;
      this.playAt((this.index + direction + this.songs.length) % this.songs.length, true);
    }
  }
  advance() {
    if (!this.songs.length) {
      return;
    }
    this.switchedAt = Date.now();
    this.log(`Song ended, next one ${this.prepared ? 'ready' : 'not ready'}`);
    this.playAt((this.index + 1) % this.songs.length, true);
  }
  lockButton(direction) {
    this.log(direction > 0 ? 'Next pressed outside the page' : 'Previous pressed outside the page');
    if (document.hidden) {
      this.pass('lockButtons', 1);
    }
    this.step(direction);
  }
  skipToEnding() {
    const { audio } = this;
    if (this.els.quickInput.checked && audio.duration - audio.currentTime > PhoneTest.QUICK_SECONDS + 1) {
      audio.currentTime = audio.duration - PhoneTest.QUICK_SECONDS;
    }
  }
  onPlaying() {
    this.setPlaybackState('playing');
    if (this.proof) {
      return;
    }
    const gap = this.switchedAt ? Date.now() - this.switchedAt : 0;
    this.proof = {
      automatic: this.switchedAt > 0,
      hiddenStart: document.hidden,
      from: this.audio.currentTime,
      done: false
    };
    this.log(`Playing ${this.songs[this.index]?.name}${this.switchedAt ? `, ${gap} ms after the last song` : ''}`);
    this.switchedAt = 0;
  }
  onTime() {
    const { audio, proof } = this;
    if (proof && !proof.done && audio.currentTime - proof.from >= PhoneTest.PROOF_SECONDS) {
      proof.done = true;
      if (!navigator.onLine) {
        this.pass('playedOffline', 1);
      }
      if (proof.automatic && proof.hiddenStart && document.hidden) {
        this.pass('lockedNext', 1);
        this.log('Next song is playing while locked');
      }
    }
    if (this.els.earlyInput.checked && !this.switchedAt && !audio.paused && !audio.ended && audio.duration - audio.currentTime < PhoneTest.EARLY_SECONDS) {
      this.advance();
    }
  }
  setMetadata(song) {
    if ('mediaSession' in navigator) {
      navigator.mediaSession.metadata = new MediaMetadata({
        title: song.name,
        artist: 'SweetEscape phone test',
        artwork: [ {
          src: '/icons/icon-192.png',
          sizes: '192x192',
          type: 'image/png'
        } ]
      });
    }
  }
  setPlaybackState(state) {
    if ('mediaSession' in navigator) {
      navigator.mediaSession.playbackState = state;
    }
  }
  pass(key, add = 0) {
    this.results[key] = add ? (this.results[key] || 0) + add : 1;
    this.save(PhoneTest.RESULTS_KEY, this.results);
    this.render();
  }
  countFor(key) {
    return key === 'saved' ? this.songs.length : this.results[key] || 0;
  }
  log(text) {
    const line = `${new Date().toLocaleTimeString('en-GB')} ${document.hidden ? '[locked] ' : ''}${text}`;
    this.lines = [ ...this.lines, line ].slice(-PhoneTest.LOG_LIMIT);
    this.save(PhoneTest.LOG_KEY, this.lines);
    this.renderLog();
  }
  fail(text, error) {
    console.error(text, error);
    this.log(`Problem: ${text}${error ? ` (${error.name || 'code ' + error.code}: ${error.message || 'no details'})` : ''}`);
    this.els.status.textContent = text;
  }
  megabytes(bytes) {
    return `${(bytes / 1048576).toFixed(1)} MB`;
  }
  renderLog() {
    if (!document.hidden) {
      this.els.log.textContent = [ ...this.lines ].reverse().join('\n');
    }
  }
  render() {
    if (document.hidden) {
      return;
    }
    const { els, songs } = this;
    els.checks.replaceChildren(...PhoneTest.CHECKS.map(([ key, label, goal ]) => {
      const count = this.countFor(key);
      const row = document.createElement('li');
      const name = document.createElement('span');
      const value = document.createElement('strong');
      row.classList.toggle('passed', count >= goal);
      name.textContent = label;
      value.textContent = goal > 1 ? `${count} of ${goal}` : count ? 'Yes' : 'Not yet';
      row.append(name, value);
      return row;
    }));
    els.songs.replaceChildren(...songs.map((song, i) => {
      const row = document.createElement('li');
      row.textContent = song.name;
      if (i === this.index) {
        row.setAttribute('aria-current', 'true');
      }
      return row;
    }));
    if (songs.length) {
      els.status.textContent = `${songs.length} saved, ${this.megabytes(songs.reduce((total, song) => total + song.size, 0))}`;
    } else {
      els.status.textContent = 'No songs yet. Add at least three.';
    }
    els.previousBtn.disabled = els.nextBtn.disabled = !songs.length;
    this.renderLog();
  }
  async copyResults() {
    const checks = PhoneTest.CHECKS.map(([ key, label, goal ]) => `${label}: ${this.countFor(key)} of ${goal}`);
    const options = `Last 20 seconds: ${this.els.quickInput.checked}, early start: ${this.els.earlyInput.checked}`;
    try {
      await navigator.clipboard.writeText([ navigator.userAgent, options, ...checks, '', ...this.lines ].join('\n'));
      this.els.status.textContent = 'Results copied';
    } catch (error) {
      this.fail('Could not copy the results', error);
    }
  }
  resetResults() {
    const { installed, cached, folder } = this.results;
    this.results = {
      installed: installed,
      cached: cached,
      folder: folder
    };
    this.lines = [];
    this.save(PhoneTest.RESULTS_KEY, this.results);
    this.log('Results reset');
    this.render();
  }
  async removeSongs() {
    if (!this.files || !this.songs.length || !confirm('Remove the test songs from this app? The originals are not touched.')) {
      return;
    }
    this.token++;
    this.audio.pause();
    this.audio.removeAttribute('src');
    this.audio.load();
    [ this.currentUrl, this.prepared?.url ].filter(Boolean).forEach(url => URL.revokeObjectURL(url));
    this.currentUrl = '';
    this.prepared = null;
    this.index = 0;
    for (const song of this.songs) {
      await this.files.remove(song.id).catch(error => console.warn('Could not remove a test song:', error));
    }
    this.songs = [];
    this.save(PhoneTest.SONGS_KEY, this.songs);
    this.log('Songs removed');
    this.render();
  }
}

if (location.pathname === '/phone-test') {
  location.replace('/phone-test/index.html');
} else {
  new PhoneTest().start();
}
