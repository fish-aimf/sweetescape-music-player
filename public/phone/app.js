import { Library, decodeBackup, isAudioName, normal } from './store.js';
import { Online, videoIdFrom } from './online.js';
import { Player, parseLyrics } from './player.js';

const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, char => `&#${char.charCodeAt(0)};`);

const icon = name => `<svg class="icon" aria-hidden="true"><use href="#i-${name}"/></svg>`;

const plural = (count, word) => `${count} ${word}${count === 1 ? '' : 's'}`;

const clock = seconds => {
  const whole = Math.max(0, Math.floor(seconds || 0));
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, '0')}`;
};

const size = bytes => bytes >= 1073741824 ? `${(bytes / 1073741824).toFixed(1)} GB` : `${Math.round(bytes / 1048576)} MB`;

class PhoneApp {
  static THEME_COLORS = {
    dark: '#000000',
    light: '#ffffff'
  };
  static DOWNLOADS_AT_ONCE = 2;
  static MB_PER_SONG = 5;
  view = 'library';
  panel = 'cover';
  playlist = null;
  editing = false;
  jobs = new Map();
  running = 0;
  busy = false;
  results = [];
  resultsNext = '';
  resultsTerm = '';
  lyricLine = -1;
  lyricTimer = 0;
  lookups = new Set();
  constructor() {
    this.els = Object.fromEntries([ ...document.querySelectorAll('[id]') ].map(el => [ el.id, el ]));
    this.offline = localStorage.getItem('phoneOffline') === '1';
    this.setTheme(localStorage.getItem('phoneTheme') === 'light' ? 'light' : 'dark');
    this.els.showSelect.value = localStorage.getItem('phoneShow') || 'all';
    this.els.sortSelect.value = localStorage.getItem('phoneSort') || 'name';
    [ this.els.showSelect, this.els.sortSelect ].filter(select => !select.value).forEach(select => {
      select.selectedIndex = 0;
    });
    this.library = new Library();
    this.online = new Online(() => this.networkBlock());
    this.player = new Player(this.els.audio, this.library);
  }
  async start() {
    this.bind();
    this.els.installHint.hidden = navigator.standalone === true || matchMedia('(display-mode: standalone)').matches;
    this.renderOffline();
    try {
      await this.library.open();
    } catch (error) {
      console.error('Could not open the library:', error);
      this.els.songList.innerHTML = '<li class="empty">Your library could not be opened. Close SweetEscape and open it again.</li>';
      return;
    }
    this.renderView();
    await this.player.restore();
    this.setupServiceWorker();
  }
  setupServiceWorker() {
    if ('serviceWorker' in navigator && !(this.networkBlock() && navigator.serviceWorker.controller)) {
      navigator.serviceWorker.register('/phone/sw.js', {
        scope: '/phone/'
      }).catch(error => console.warn('Could not save the app for offline use:', error));
    }
  }
  networkBlock() {
    return this.offline ? 'Offline is on' : navigator.onLine === false ? 'No internet connection' : '';
  }
  bind() {
    const { els, player } = this;
    document.addEventListener('click', event => {
      const target = event.target.closest('[data-act]');
      if (target && !target.disabled) {
        this[target.dataset.act](target);
      }
    });
    let filterTimer = 0;
    els.filterInput.addEventListener('input', () => {
      clearTimeout(filterTimer);
      filterTimer = setTimeout(() => this.renderLibrary(), 150);
    });
    els.showSelect.addEventListener('change', () => {
      localStorage.setItem('phoneShow', els.showSelect.value);
      this.renderLibrary();
    });
    els.sortSelect.addEventListener('change', () => {
      localStorage.setItem('phoneSort', els.sortSelect.value);
      this.renderLibrary();
    });
    els.searchForm.addEventListener('submit', event => {
      event.preventDefault();
      els.searchInput.blur();
      this.search();
    });
    els.fileInput.addEventListener('change', () => this.takeFiles(els.fileInput));
    els.folderInput.addEventListener('change', () => this.takeFiles(els.folderInput));
    els.backupInput.addEventListener('change', () => this.takeBackup());
    els.seekInput.addEventListener('input', () => {
      this.seeking = true;
      els.timeNow.textContent = clock(els.seekInput.value);
    });
    els.seekInput.addEventListener('change', () => {
      this.seeking = false;
      els.audio.currentTime = Number(els.seekInput.value);
    });
    els.audio.addEventListener('timeupdate', () => this.renderTime());
    els.audio.addEventListener('durationchange', () => this.renderTime());
    els.audio.addEventListener('seeked', () => {
      this.renderTime();
      this.syncLyrics();
    });
    player.addEventListener('song', () => this.renderSong());
    player.addEventListener('art', () => this.renderCover());
    player.addEventListener('state', () => this.renderState());
    player.addEventListener('queue', () => this.renderModes());
    player.addEventListener('problem', event => this.toast(event.detail));
    els.playerDialog.addEventListener('close', () => this.syncLyrics());
    els.sheet.addEventListener('close', () => {
      if (!els.sheet.open) {
        this.finishSheet();
      }
    });
    els.sheet.addEventListener('click', event => {
      if (event.target === els.sheet) {
        els.sheet.close();
      }
    });
    let dragFrom = null;
    els.playerTop.addEventListener('touchstart', event => {
      dragFrom = event.touches[0].clientY;
    }, {
      passive: true
    });
    els.playerTop.addEventListener('touchend', event => {
      if (dragFrom !== null && event.changedTouches[0].clientY - dragFrom > 60) {
        this.closePlayer();
      }
      dragFrom = null;
    });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        clearTimeout(this.lyricTimer);
        this.player.remember();
      } else {
        this.renderSong();
        this.renderState();
        this.renderDownloads();
      }
    });
    window.addEventListener('online', () => this.pump());
  }
  setTheme(theme) {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]').content = PhoneApp.THEME_COLORS[theme];
  }
  toggleTheme() {
    const theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('phoneTheme', theme);
    this.setTheme(theme);
  }
  toggleOffline() {
    this.offline = !this.offline;
    localStorage.setItem('phoneOffline', this.offline ? '1' : '0');
    if (this.offline) {
      this.online.stop();
    }
    this.renderOffline();
    this.renderView();
    this.toast(this.offline ? 'Offline is on. Only saved songs show and no data is used.' : 'Offline is off. You can search and download.');
    if (!this.offline) {
      this.pump();
    }
  }
  renderOffline() {
    const { els } = this;
    els.offlineBtn.setAttribute('aria-pressed', String(this.offline));
    els.downloadBtn.hidden = els.searchTab.hidden = this.offline;
    if (this.offline && this.view === 'search') {
      this.view = 'library';
      this.renderView();
    }
  }
  toast(text, stay = false) {
    const { toast } = this.els;
    clearTimeout(this.toastTimer);
    toast.textContent = text;
    if (toast.matches(':popover-open')) {
      toast.hidePopover();
    }
    toast.showPopover();
    if (!stay) {
      this.toastTimer = setTimeout(() => toast.hidePopover(), 3500);
    }
  }
  openSheet(title, html) {
    const { els } = this;
    this.finishSheet();
    els.sheetTitle.textContent = title;
    els.sheetBody.innerHTML = html;
    els.sheetBody.scrollTop = 0;
    if (!els.sheet.open) {
      els.sheet.showModal();
    }
  }
  closeSheet() {
    this.els.sheet.close();
  }
  finishSheet() {
    const answer = this.sheetAnswer;
    this.sheetAnswer = null;
    this.sheetName = '';
    answer?.(null);
  }
  ask(title, text, button, value = null) {
    return new Promise(resolve => {
      this.openSheet(title, `<form method="dialog" id="askForm">${text ? `<p class="detail">${escapeHtml(text)}</p>` : ''}${value === null ? '' : `<input type="text" id="askInput" aria-label="${escapeHtml(title)}" maxlength="200" autocomplete="off" value="${escapeHtml(value)}">`}<div class="buttons"><button class="button" type="button" data-act="closeSheet">Cancel</button><button class="button primary" type="submit">${escapeHtml(button)}</button></div></form>`);
      this.sheetAnswer = resolve;
      const input = document.getElementById('askInput');
      input?.focus();
      document.getElementById('askForm').addEventListener('submit', event => {
        event.preventDefault();
        const answer = input ? input.value.trim() : 'yes';
        if (answer) {
          this.sheetAnswer = null;
          this.closeSheet();
          resolve(answer);
        }
      });
    });
  }
  menu(title, items) {
    this.menuItems = items.filter(Boolean);
    this.openSheet(title, this.menuItems.map((item, i) => `<button class="action${item.danger ? ' danger' : ''}" type="button" data-act="runMenuItem" data-item="${i}">${escapeHtml(item.label)}${item.detail ? `<span class="sub">${escapeHtml(item.detail)}</span>` : ''}</button>`).join(''));
  }
  runMenuItem(target) {
    const item = this.menuItems[Number(target.dataset.item)];
    this.closeSheet();
    item.run();
  }
  showView(target) {
    if (this.view === target.dataset.view && this.playlist) {
      this.playlist = null;
    }
    this.view = target.dataset.view;
    this.renderView();
  }
  renderView() {
    const { els } = this;
    const inPlaylist = this.view === 'playlists' && this.playlist;
    [ 'library', 'playlists', 'search' ].forEach(name => {
      els[`${name}View`].hidden = name !== this.view;
    });
    document.querySelectorAll('nav button').forEach(button => {
      if (button.dataset.view === this.view) {
        button.setAttribute('aria-current', 'page');
      } else {
        button.removeAttribute('aria-current');
      }
    });
    els.backBtn.hidden = !inPlaylist;
    els.viewTitle.textContent = inPlaylist ? this.playlist.name : {
      library: 'Library',
      playlists: 'Playlists',
      search: 'Search'
    }[this.view];
    this.refresh();
  }
  refresh() {
    if (this.view === 'library') {
      this.renderLibrary();
    } else if (this.view === 'playlists') {
      this.renderPlaylists();
    } else {
      this.renderResults();
    }
  }
  songRow(song, extra = '') {
    const job = this.jobs.get(song.id);
    const classes = [ 'row', song.file ? '' : 'unsaved', song.id === this.player.song?.id ? 'current' : '' ].filter(Boolean).join(' ');
    const name = escapeHtml(song.name);
    const button = !song.file && song.videoId && !this.offline ? `<button class="icon-button" type="button" data-act="downloadSong" data-id="${song.id}" aria-label="Download ${name}"${job && job.state !== 'failed' ? ' disabled' : ''}>${icon('download')}</button>` : '';
    return `<li class="${classes}" data-song="${song.id}"><button class="row-main" type="button" data-act="playRow" data-id="${song.id}"><span class="name">${name}</span><span class="sub">${escapeHtml(job ? this.jobText(job) : song.author || 'Unknown artist')}</span></button>${extra || `${button}<button class="icon-button" type="button" data-act="openSongMenu" data-id="${song.id}" aria-label="More options for ${name}">${icon('more')}</button>`}</li>`;
  }
  visibleSongs() {
    const words = normal(this.els.filterInput.value).split(' ').filter(Boolean);
    const show = this.els.showSelect.value;
    const sort = this.els.sortSelect.value;
    const list = [ ...this.library.songs.values() ].filter(song => {
      if (song.hidden || this.offline && !song.file || show === 'favorites' && !song.favorite || show === 'saved' && !song.file || show === 'missing' && song.file) {
        return false;
      }
      if (!words.length) {
        return true;
      }
      const text = normal(`${song.name} ${song.author}`) + ` ${song.name} ${song.author}`.toLowerCase();
      return words.every(word => text.includes(word));
    });
    const compare = new Intl.Collator(undefined, {
      numeric: true,
      sensitivity: 'base'
    }).compare;
    return list.sort((a, b) => sort === 'added' ? b.addedAt - a.addedAt : sort === 'author' ? compare(a.author, b.author) || compare(a.name, b.name) : compare(a.name, b.name));
  }
  renderLibrary() {
    if (document.hidden || !this.library.db) {
      return;
    }
    const { els } = this;
    const songs = this.visibleSongs();
    const reviews = this.reviews().length;
    this.listed = songs.map(song => song.id);
    els.reviewBtn.hidden = !reviews;
    els.reviewBtn.textContent = `Check ${plural(reviews, 'possible match').replace('matchs', 'matches')}`;
    els.songList.innerHTML = songs.map(song => this.songRow(song)).join('') || `<li class="empty">${this.library.songs.size ? 'No songs match.' : 'Your library is empty.<br><br><button class="button primary" type="button" data-act="openAdd">Add music</button>'}</li>`;
  }
  markCurrent() {
    const id = this.player.song?.id;
    document.querySelectorAll('.row.current').forEach(row => row.classList.toggle('current', row.dataset.song === id));
    if (id) {
      document.querySelectorAll(`[data-song="${id}"]`).forEach(row => row.classList.add('current'));
    }
  }
  updateRow(song) {
    if (document.hidden) {
      return;
    }
    document.querySelectorAll(`.view [data-song="${song.id}"]`).forEach(row => {
      if (!this.editing) {
        row.outerHTML = this.songRow(song);
      }
    });
  }
  playRow(target) {
    const song = this.library.songs.get(target.dataset.id);
    if (!song.file) {
      if (song.videoId && !this.networkBlock()) {
        this.downloadSong(target);
      } else {
        this.toast(this.networkBlock() && song.videoId ? `Not saved on this phone. ${this.networkBlock()}.` : 'Not saved on this phone. Link a file from the menu beside it.');
      }
      return;
    }
    const queueRow = target.closest('#queuePanel');
    if (queueRow) {
      this.player.load(this.player.queue.indexOf(song.id), true);
    } else {
      this.player.start(this.listed, song.id);
    }
  }
  shuffleLibrary() {
    this.startList(this.listed, true);
  }
  startList(ids, mix) {
    if (this.player.playable(ids).length) {
      this.player.start(ids, null, mix);
    } else {
      this.toast('None of these songs are saved on this phone yet.');
    }
  }
  openSongMenu(target) {
    this.songMenu(this.library.songs.get(target.dataset.id));
  }
  openCurrentMenu() {
    if (this.player.song) {
      this.songMenu(this.player.song);
    }
  }
  songMenu(song) {
    const online = !this.networkBlock();
    const current = this.player.song === song;
    const listed = this.view === 'playlists' && this.playlist && !this.playlist.fixed && this.playlist.songs.includes(song.id);
    this.menu(song.name, [ song.file && !current && {
      label: 'Play next',
      run: () => this.queueSong(song, true)
    }, song.file && !current && {
      label: 'Add to queue',
      run: () => this.queueSong(song, false)
    }, {
      label: song.favorite ? 'Remove from favourites' : 'Add to favourites',
      run: () => this.setFavorite(song)
    }, {
      label: 'Add to playlist',
      run: () => this.choosePlaylist(song)
    }, listed && {
      label: 'Remove from this playlist',
      run: async () => {
        this.playlist.songs = this.playlist.songs.filter(id => id !== song.id);
        await this.library.putPlaylist(this.playlist);
        this.refresh();
      }
    }, !song.file && song.videoId && online && {
      label: 'Download',
      run: () => this.queueDownload(song)
    }, !song.file && {
      label: 'Link a file',
      detail: 'Pick the song from the Files app',
      run: () => this.pickFiles(song)
    }, online && {
      label: song.lyrics ? 'Look up lyrics again' : 'Find lyrics',
      run: () => this.findLyrics(song, true)
    }, {
      label: 'Edit title and artist',
      run: () => this.editSong(song)
    }, song.file && {
      label: 'Remove from phone',
      detail: `Frees ${size(song.file.size)} and keeps the song in your library`,
      danger: true,
      run: () => this.removeDownload(song)
    }, {
      label: 'Delete from library',
      danger: true,
      run: () => this.deleteSong(song)
    } ]);
  }
  queueSong(song, next) {
    this.player.add(song.id, next);
    this.toast(next ? 'Playing next' : 'Added to the queue');
  }
  async setFavorite(song) {
    song.favorite = !song.favorite;
    await this.library.putSong(song);
    this.renderFavorite();
    if (this.view === 'playlists' || this.els.showSelect.value === 'favorites') {
      this.refresh();
    }
  }
  favoriteCurrent() {
    if (this.player.song) {
      this.setFavorite(this.player.song);
    }
  }
  async editSong(song) {
    const name = await this.ask('Title', '', 'Next', song.name);
    if (!name) {
      return;
    }
    const author = await this.ask('Artist', '', 'Save', song.author || 'Unknown artist');
    if (!author) {
      return;
    }
    song.name = name;
    song.author = author === 'Unknown artist' ? '' : author;
    await this.library.putSong(song);
    this.refresh();
    if (this.player.song === song) {
      this.player.setMetadata(song);
      this.renderSong();
    }
  }
  async removeDownload(song) {
    if (!await this.ask('Remove from phone?', `${song.name} stays in your library, but you need its file or a download to play it again.`, 'Remove')) {
      return;
    }
    this.player.remove(song.id);
    await this.library.removeDownload(song);
    this.refresh();
  }
  async deleteSong(song) {
    if (!await this.ask('Delete song?', `${song.name} is removed from your library, your playlists and this phone.`, 'Delete')) {
      return;
    }
    this.jobs.delete(song.id);
    this.player.remove(song.id);
    await this.library.removeSong(song);
    this.refresh();
    this.renderDownloads();
  }
  choosePlaylist(song) {
    this.menu('Add to playlist', [ {
      label: 'New playlist',
      run: () => this.newPlaylist(song)
    }, ...this.library.playlists.map(playlist => ({
      label: playlist.name,
      detail: playlist.songs.includes(song.id) ? 'Already in this playlist' : plural(playlist.songs.length, 'song'),
      run: async () => {
        if (!playlist.songs.includes(song.id)) {
          playlist.songs.push(song.id);
          await this.library.putPlaylist(playlist);
        }
        this.toast(`Added to ${playlist.name}`);
        if (this.view === 'playlists') {
          this.refresh();
        }
      }
    })) ]);
  }
  async newPlaylist(song) {
    const name = await this.ask('New playlist', '', 'Create', '');
    if (!name) {
      return;
    }
    await this.library.putPlaylist({
      id: crypto.randomUUID(),
      name: name,
      songs: song?.id ? [ song.id ] : []
    });
    this.toast(`Created ${name}`);
    this.refresh();
  }
  createPlaylist() {
    this.newPlaylist(null);
  }
  favorites() {
    return {
      id: 'favorites',
      name: 'Favourites',
      fixed: true,
      songs: [ ...this.library.songs.values() ].filter(song => song.favorite).sort((a, b) => a.name.localeCompare(b.name)).map(song => song.id)
    };
  }
  openPlaylist(target) {
    const id = target.dataset.id;
    this.playlist = id === 'favorites' ? this.favorites() : this.library.playlists.find(playlist => playlist.id === id);
    this.editing = false;
    this.renderView();
    this.els.playlistsView.scrollTop = 0;
  }
  closePlaylist() {
    this.playlist = null;
    this.editing = false;
    this.renderView();
  }
  playlistSongs() {
    return this.playlist.songs.map(id => this.library.songs.get(id)).filter(Boolean);
  }
  renderPlaylists() {
    if (document.hidden || !this.library.db) {
      return;
    }
    const view = this.els.playlistsView;
    if (!this.playlist) {
      const lists = [ this.favorites(), ...this.library.playlists ].filter(playlist => !playlist.fixed || playlist.songs.length);
      const saved = playlist => playlist.songs.filter(id => this.library.songs.get(id)?.file).length;
      view.innerHTML = `<button class="button wide" type="button" data-act="createPlaylist">New playlist</button><ul class="rows">${lists.map(playlist => `<li class="row"><button class="row-main" type="button" data-act="openPlaylist" data-id="${escapeHtml(playlist.id)}"><span class="name">${escapeHtml(playlist.name)}</span><span class="sub">${plural(playlist.songs.length, 'song')}${saved(playlist) < playlist.songs.length ? `, ${saved(playlist)} saved` : ''}</span></button></li>`).join('') || '<li class="empty">No playlists yet.</li>'}</ul>`;
      return;
    }
    if (this.playlist.fixed) {
      this.playlist = this.favorites();
    }
    const songs = this.playlistSongs().filter(song => this.editing || song.file || !this.offline);
    const missing = songs.filter(song => !song.file && song.videoId).length;
    this.listed = songs.map(song => song.id);
    const buttons = this.editing ? '<button class="button primary" type="button" data-act="toggleEditing">Done</button>' : `<button class="button primary" type="button" data-act="playPlaylist">Play</button><button class="button" type="button" data-act="shufflePlaylist">Shuffle</button><button class="button" type="button" data-act="openPlaylistMenu">More</button>`;
    const editRow = (song, i) => this.songRow(song, [ [ 'up', 'Move up', i === 0 ], [ 'down', 'Move down', i === songs.length - 1 ], [ 'close', 'Remove', false ] ].map(([ name, label, disabled ]) => `<button class="icon-button" type="button" data-act="editPlaylist" data-edit="${name}" data-id="${song.id}" aria-label="${label} ${escapeHtml(song.name)}"${disabled ? ' disabled' : ''}>${icon(name)}</button>`).join(''));
    view.innerHTML = `<div class="buttons">${buttons}</div>${missing && !this.offline && !this.editing ? `<button class="button wide" type="button" data-act="downloadPlaylist">Download ${plural(missing, 'missing song')}</button>` : ''}<ul class="rows">${songs.map((song, i) => this.editing ? editRow(song, i) : this.songRow(song)).join('') || '<li class="empty">No songs here yet. Add some from the menu beside a song.</li>'}</ul>`;
  }
  playPlaylist() {
    this.startList(this.listed, false);
  }
  shufflePlaylist() {
    this.startList(this.listed, true);
  }
  toggleEditing() {
    this.editing = !this.editing;
    this.renderPlaylists();
  }
  async editPlaylist(target) {
    const { songs } = this.playlist;
    const { id, edit } = target.dataset;
    const at = songs.indexOf(id);
    songs.splice(at, 1);
    if (edit !== 'close') {
      songs.splice(at + (edit === 'up' ? -1 : 1), 0, id);
    }
    await this.library.putPlaylist(this.playlist);
    this.renderPlaylists();
    document.querySelector(`[data-edit="${edit}"][data-id="${id}"]`)?.focus();
  }
  openPlaylistMenu() {
    const { playlist } = this;
    this.menu(playlist.name, [ {
      label: 'Add all to queue',
      run: () => {
        this.player.playable(playlist.songs).forEach(id => this.player.add(id, false));
        this.toast('Added to the queue');
      }
    }, !playlist.fixed && {
      label: 'Edit order',
      run: () => this.toggleEditing()
    }, !playlist.fixed && {
      label: 'Rename',
      run: async () => {
        const name = await this.ask('Rename playlist', '', 'Save', playlist.name);
        if (name) {
          playlist.name = name;
          await this.library.putPlaylist(playlist);
          this.renderView();
        }
      }
    }, !playlist.fixed && {
      label: 'Delete playlist',
      detail: 'The songs stay in your library',
      danger: true,
      run: async () => {
        if (await this.ask('Delete playlist?', `${playlist.name} is deleted. Its songs stay in your library.`, 'Delete')) {
          await this.library.removePlaylist(playlist);
          this.closePlaylist();
        }
      }
    } ]);
  }
  async downloadPlaylist() {
    const songs = this.playlistSongs().filter(song => !song.file && song.videoId);
    await this.downloadMany(songs);
  }
  async downloadMany(songs) {
    if (songs.length > 1 && !await this.ask(`Download ${plural(songs.length, 'song')}?`, `This uses about ${songs.length * PhoneApp.MB_PER_SONG} MB of data and counts towards your monthly download limit. Keep SweetEscape open until it finishes.`, 'Download')) {
      return;
    }
    songs.forEach(song => this.queueDownload(song, true));
    this.refresh();
  }
  openAdd() {
    const saved = [ ...this.library.songs.values() ].filter(song => song.file);
    this.menu('Add music', [ {
      label: 'Add a music folder',
      detail: 'Copies new songs and skips ones already saved',
      run: () => this.pick(this.els.folderInput)
    }, {
      label: 'Add MP3s',
      detail: 'Pick one or more songs from the Files app',
      run: () => this.pickFiles(null)
    }, {
      label: 'Import your PC library',
      detail: 'Pick the backup file saved on your PC. Do this before adding songs, so they link to it.',
      run: () => this.pick(this.els.backupInput)
    } ]);
    this.els.sheetBody.insertAdjacentHTML('beforeend', `<p class="detail">${saved.length ? `${plural(saved.length, 'song')} saved, ${size(saved.reduce((total, song) => total + song.file.size, 0))}` : 'No songs saved on this phone yet'}</p>`);
  }
  pick(input) {
    if (this.busy) {
      this.toast('Still adding music. Wait for it to finish.');
      return;
    }
    input.click();
  }
  pickFiles(song) {
    this.linkTo = song;
    this.pick(this.els.fileInput);
  }
  async takeFiles(input) {
    const files = [ ...input.files ].filter(file => isAudioName(file.name)).sort((a, b) => a.name.localeCompare(b.name));
    const target = this.linkTo;
    input.value = '';
    this.linkTo = null;
    if (!files.length) {
      this.toast('No MP3 or other audio files were found there.');
      return;
    }
    if (this.busy) {
      return;
    }
    this.busy = true;
    await navigator.storage.persist?.().catch(() => false);
    const counts = {
      linked: 0,
      added: 0,
      kept: 0,
      failed: 0
    };
    let full = false;
    if (target && files.length === 1) {
      try {
        await this.library.saveFile(target, files[0], files[0].name);
        counts.linked++;
      } catch (error) {
        console.error('Could not link a file:', error);
        counts.failed++;
      }
    } else {
      const matcher = this.library.matcher();
      for (const [ i, file ] of files.entries()) {
        if (!document.hidden) {
          this.toast(`Adding ${i + 1} of ${files.length}. Keep SweetEscape open.`, true);
        }
        try {
          counts[await this.library.addFile(file, matcher)]++;
        } catch (error) {
          console.error(`Could not save ${file.name}:`, error);
          counts.failed++;
          if (error.name === 'QuotaExceededError') {
            full = true;
            break;
          }
        }
      }
    }
    this.busy = false;
    this.refresh();
    this.els.toast.hidePopover();
    const lines = [ [ counts.linked, 'linked to your library' ], [ counts.added, 'added as new' ], [ counts.kept, 'already saved' ], [ counts.failed, 'could not be saved' ] ].filter(([ count ]) => count).map(([ count, text ]) => `${plural(count, 'song')} ${text}`);
    const reviews = this.reviews().length;
    if (files.length === 1 && !counts.failed && !reviews) {
      this.toast(lines[0]);
      return;
    }
    this.openSheet(full ? 'Your phone is full' : 'Finished adding music', `<p class="detail">${lines.join('<br>')}${full ? '<br>The rest were not added.' : ''}</p><div class="buttons">${reviews ? '<button class="button primary" type="button" data-act="openReview">Check possible matches</button>' : ''}<button class="button" type="button" data-act="closeSheet">Done</button></div>`);
  }
  async takeBackup() {
    const file = this.els.backupInput.files[0];
    this.els.backupInput.value = '';
    if (!file || this.busy) {
      return;
    }
    this.busy = true;
    this.toast('Importing your library', true);
    try {
      const counts = await this.library.importBackup(await decodeBackup(await file.text()));
      this.refresh();
      this.els.toast.hidePopover();
      this.openSheet('Library imported', `<p class="detail">${plural(counts.added, 'song')} added<br>${plural(counts.updated, 'song')} updated<br>${plural(counts.playlists, 'playlist')} imported<br><br>Now add your music folder to link the songs to their files.</p><div class="buttons"><button class="button" type="button" data-act="closeSheet">Later</button><button class="button primary" type="button" data-act="pickFolder">Add music folder</button></div>`);
    } catch (error) {
      console.error('Could not import the backup:', error);
      this.toast('That is not a SweetEscape backup file.');
    }
    this.busy = false;
  }
  pickFolder() {
    this.closeSheet();
    this.pick(this.els.folderInput);
  }
  reviews() {
    return [ ...this.library.songs.values() ].filter(song => song.suggestion && this.library.songs.get(song.suggestion) && !this.library.songs.get(song.suggestion).file);
  }
  openReview() {
    const songs = this.reviews();
    if (!songs.length) {
      this.closeSheet();
      return;
    }
    const target = song => this.library.songs.get(song.suggestion);
    this.openSheet('Are these the same song?', songs.slice(0, 50).map(song => `<p class="detail">File: ${escapeHtml(song.fileName)}<br>Library: ${escapeHtml([ target(song).name, target(song).author ].filter(Boolean).join(' - '))}</p><div class="buttons"><button class="button primary" type="button" data-act="answerReview" data-id="${song.id}" data-same="1">Same song</button><button class="button" type="button" data-act="answerReview" data-id="${song.id}">Different</button></div>`).join(''));
  }
  async answerReview(target) {
    const song = this.library.songs.get(target.dataset.id);
    if (target.dataset.same) {
      this.player.remove(song.id);
      await this.library.acceptSuggestion(song);
    } else {
      await this.library.dismissSuggestion(song);
    }
    this.refresh();
    this.openReview();
  }
  async search(pageToken = '') {
    const term = pageToken ? this.resultsTerm : this.els.searchInput.value.trim();
    const block = this.networkBlock();
    if (!term || block) {
      if (block) {
        this.toast(block);
      }
      return;
    }
    const token = this.searchToken = (this.searchToken || 0) + 1;
    this.resultsTerm = term;
    if (!pageToken) {
      this.results = [];
      this.resultsNext = '';
      this.els.searchResults.innerHTML = '<p class="empty">Searching</p>';
    }
    try {
      const videoId = videoIdFrom(term);
      const found = videoId ? {
        items: [ await this.online.details(videoId) ],
        next: ''
      } : await this.online.search(term, pageToken);
      if (token !== this.searchToken) {
        return;
      }
      this.results = [ ...this.results, ...found.items ];
      this.resultsNext = found.next;
      this.renderResults();
    } catch (error) {
      if (token !== this.searchToken) {
        return;
      }
      console.warn('Search failed:', error);
      const text = this.networkBlock() || (error instanceof TypeError || /Abort|Timeout/.test(error.name) ? 'Could not reach YouTube search. Check your connection.' : error.message);
      if (pageToken) {
        this.toast(text);
      } else {
        this.els.searchResults.innerHTML = `<p class="empty">${escapeHtml(text)}</p>`;
      }
    }
  }
  moreResults() {
    this.search(this.resultsNext);
  }
  renderResults() {
    if (document.hidden) {
      return;
    }
    const known = new Map([ ...this.library.songs.values() ].filter(song => song.videoId).map(song => [ song.videoId, song ]));
    this.els.searchResults.innerHTML = this.results.length ? `<ul class="rows">${this.results.map((item, i) => {
      const song = known.get(item.videoId);
      const job = song && this.jobs.get(song.id);
      const done = song?.file;
      return `<li class="row"${song ? ` data-result="${song.id}"` : ''}><img class="thumb" src="https://i.ytimg.com/vi/${item.videoId}/default.jpg" alt="" loading="lazy"><button class="row-main" type="button" data-act="useResult" data-item="${i}"><span class="name">${escapeHtml(item.name)}</span><span class="sub">${escapeHtml(job ? this.jobText(job) : done ? 'Saved. Tap to play' : item.author)}</span></button><button class="icon-button" type="button" data-act="useResult" data-item="${i}" aria-label="${done ? 'Play' : 'Download'} ${escapeHtml(item.name)}"${job && job.state !== 'failed' ? ' disabled' : ''}>${icon(done ? 'play' : 'download')}</button></li>`;
    }).join('')}</ul>${this.resultsNext ? '<button class="button wide" type="button" data-act="moreResults">Show more</button>' : ''}` : `<p class="empty">${this.resultsTerm ? 'Nothing was found.' : 'Search for a song, then tap it to download it.'}</p>`;
  }
  async useResult(target) {
    const item = this.results[Number(target.dataset.item)];
    let song = [ ...this.library.songs.values() ].find(other => other.videoId === item.videoId);
    if (song?.file) {
      this.player.start([ song.id ], song.id, false);
      return;
    }
    if (this.networkBlock()) {
      this.toast(this.networkBlock());
      return;
    }
    if (!song) {
      song = this.library.newSong(item);
    }
    song.hidden = false;
    await this.library.putSong(song);
    this.queueDownload(song);
    this.renderResults();
  }
  downloadSong(target) {
    this.queueDownload(this.library.songs.get(target.dataset.id));
  }
  queueDownload(song, quiet = false) {
    const job = this.jobs.get(song.id);
    if (song.file || !song.videoId || job && job.state !== 'failed') {
      return;
    }
    if (this.networkBlock()) {
      this.toast(this.networkBlock());
      return;
    }
    this.jobs.set(song.id, {
      song: song,
      state: 'waiting',
      progress: 0
    });
    if (!quiet) {
      this.toast(`Downloading ${song.name}`);
    }
    this.updateRow(song);
    this.renderDownloads();
    this.pump();
  }
  pump() {
    if (this.networkBlock()) {
      return;
    }
    for (const job of this.jobs.values()) {
      if (this.running >= PhoneApp.DOWNLOADS_AT_ONCE) {
        return;
      }
      if (job.state === 'waiting') {
        this.running++;
        this.runDownload(job).finally(() => {
          this.running--;
          this.pump();
        });
      }
    }
  }
  async runDownload(job) {
    const { song } = job;
    try {
      this.setJob(job, 'converting');
      const link = await this.online.convert(song.videoId, progress => this.setJob(job, 'converting', progress), () => this.jobs.get(song.id) === job);
      this.setJob(job, 'receiving');
      const blob = await this.online.file(link, (received, total) => {
        const progress = total ? Math.floor(received / total * 100) : 0;
        if (progress >= job.progress + 5) {
          this.setJob(job, 'receiving', progress);
        }
      });
      if (this.jobs.get(song.id) !== job) {
        return;
      }
      this.setJob(job, 'saving');
      await navigator.storage.persist?.().catch(() => false);
      const base = song.name.replace(/[\\/:*?"<>|~]|\p{C}/gu, ' ').replace(/\s+/g, ' ').trim().slice(0, 150);
      await this.library.saveFile(song, blob, `${base || 'Song'} [${song.videoId}].mp3`);
      this.jobs.delete(song.id);
      this.finishDownload(song);
      this.findArt(song);
      if (!song.lyrics) {
        this.findLyrics(song, false);
      }
    } catch (error) {
      console.warn('Download failed:', error);
      if (this.jobs.get(song.id) === job) {
        job.problem = this.offline ? 'Stopped because Offline was turned on' : error.name === 'QuotaExceededError' ? 'Your phone is full' : error instanceof TypeError || /Abort|Timeout/.test(error.name) ? 'The connection was lost' : error.message;
        this.setJob(job, 'failed');
      }
    }
  }
  finishDownload(song) {
    this.updateRow(song);
    this.renderDownloads();
    if (this.view === 'search') {
      this.renderResults();
    }
    if (!document.hidden) {
      this.toast(`Saved ${song.name}`);
    }
  }
  setJob(job, state, progress = 0) {
    if (this.jobs.get(job.song.id) !== job) {
      return;
    }
    job.state = state;
    job.progress = progress;
    if (document.hidden) {
      return;
    }
    this.updateRow(job.song);
    this.renderDownloads();
    const result = document.querySelector(`[data-result="${job.song.id}"] .sub`);
    if (result) {
      result.textContent = this.jobText(job);
    }
  }
  jobText(job) {
    return {
      waiting: 'Waiting to download',
      converting: `Converting${job.progress ? ` ${job.progress}%` : ''}`,
      receiving: `Downloading${job.progress ? ` ${job.progress}%` : ''}`,
      saving: 'Saving',
      failed: `${job.problem}. Tap to try again`
    }[job.state];
  }
  openDownloads() {
    this.openSheet('Downloads', '');
    this.sheetName = 'downloads';
    this.renderDownloads();
  }
  renderDownloads() {
    if (document.hidden) {
      return;
    }
    const { els } = this;
    const jobs = [ ...this.jobs.values() ];
    els.downloadCount.hidden = !jobs.length;
    els.downloadCount.textContent = jobs.length;
    if (this.sheetName !== 'downloads') {
      return;
    }
    const missing = [ ...this.library.songs.values() ].filter(song => !song.hidden && !song.file && song.videoId && !this.jobs.has(song.id));
    els.sheetBody.innerHTML = `${jobs.map(job => `<button class="action" type="button" data-act="retryJob" data-id="${job.song.id}"><span class="name">${escapeHtml(job.song.name)}</span><span class="sub">${escapeHtml(this.jobText(job))}</span>${job.state === 'failed' ? '' : `<progress max="100" value="${job.progress}"></progress>`}</button>`).join('') || '<p class="detail">Nothing is downloading. Find songs in Search, or paste a YouTube link there.</p>'}<div class="buttons">${jobs.length ? '<button class="button danger" type="button" data-act="cancelDownloads">Cancel all</button>' : ''}${missing.length ? `<button class="button" type="button" data-act="downloadMissing">Download ${plural(missing.length, 'missing song')}</button>` : ''}</div>`;
  }
  retryJob(target) {
    const job = this.jobs.get(target.dataset.id);
    if (job?.state === 'failed') {
      this.queueDownload(job.song, true);
    }
  }
  cancelDownloads() {
    const songs = [ ...this.jobs.values() ].map(job => job.song);
    this.jobs.clear();
    this.online.stop();
    songs.forEach(song => this.updateRow(song));
    this.renderDownloads();
    if (this.view === 'search') {
      this.renderResults();
    }
  }
  downloadMissing() {
    this.downloadMany([ ...this.library.songs.values() ].filter(song => !song.hidden && !song.file && song.videoId && !this.jobs.has(song.id)));
  }
  async findArt(song) {
    if (!song.videoId || this.networkBlock() || this.lookups.has(`art ${song.id}`)) {
      return;
    }
    this.lookups.add(`art ${song.id}`);
    try {
      const art = await this.library.art(song.id) || await this.online.art(song.videoId);
      await this.library.putArt(song.id, art);
      if (this.player.song === song) {
        this.player.refreshArt(art);
      }
    } catch (error) {
      console.warn('Could not get a cover:', error);
    }
  }
  async findLyrics(song, asked) {
    if (this.networkBlock() || !asked && (song.lyricsTried || this.lookups.has(`lyrics ${song.id}`))) {
      return;
    }
    this.lookups.add(`lyrics ${song.id}`);
    if (asked) {
      this.toast('Looking for lyrics', true);
    }
    try {
      const duration = this.player.song === song ? this.els.audio.duration || 0 : 0;
      const lyrics = await this.online.lyrics(song, duration);
      if (lyrics) {
        song.lyrics = lyrics;
      }
      song.lyricsTried = true;
      if (this.library.songs.has(song.id)) {
        await this.library.putSong(song);
      }
      if (asked) {
        this.toast(lyrics ? 'Lyrics saved' : 'No lyrics were found for this song.');
      }
    } catch (error) {
      console.warn('Lyrics lookup failed:', error);
      if (asked) {
        this.toast(error instanceof TypeError || /Abort|Timeout/.test(error.name) ? 'Could not reach the lyrics service.' : error.message);
      }
    }
    if (this.player.song === song) {
      this.renderLyrics();
    }
  }
  findCurrentLyrics() {
    if (this.player.song) {
      this.findLyrics(this.player.song, true);
    }
  }
  togglePlay() {
    this.player.toggle();
  }
  next() {
    this.player.next();
  }
  previous() {
    this.player.previous();
  }
  toggleShuffle() {
    this.player.setShuffle(!this.player.shuffle);
  }
  cycleRepeat() {
    this.player.setRepeat({
      off: 'all',
      all: 'one',
      one: 'off'
    }[this.player.repeat]);
  }
  openPlayer() {
    this.els.playerDialog.showModal();
    this.renderSong();
  }
  closePlayer() {
    this.els.playerDialog.close();
  }
  showPanel(target) {
    this.panel = target.dataset.panel;
    document.querySelectorAll('[data-panel]').forEach(button => button.setAttribute('aria-pressed', String(button === target)));
    [ 'cover', 'lyrics', 'queue' ].forEach(name => {
      this.els[`${name}Panel`].hidden = name !== this.panel;
    });
    this.renderPanel();
  }
  renderSong() {
    if (document.hidden) {
      return;
    }
    const { els, player } = this;
    const { song } = player;
    els.mini.hidden = !song;
    this.markCurrent();
    if (!song) {
      if (els.playerDialog.open) {
        els.playerDialog.close();
      }
      return;
    }
    els.miniName.textContent = els.playerName.textContent = song.name;
    els.miniAuthor.textContent = els.playerAuthor.textContent = song.author || 'Unknown artist';
    this.renderFavorite();
    this.renderModes();
    this.renderTime();
    this.renderPanel();
    if (!player.art) {
      this.findArt(song);
    }
  }
  renderFavorite() {
    this.els.favoriteBtn.setAttribute('aria-pressed', String(this.player.song?.favorite === true));
  }
  renderState() {
    if (document.hidden) {
      return;
    }
    const { playing } = this.player;
    document.querySelectorAll('[data-play-button]').forEach(button => {
      button.setAttribute('aria-label', playing ? 'Pause' : 'Play');
      button.querySelector('use').setAttribute('href', playing ? '#i-pause' : '#i-play');
    });
    this.syncLyrics();
  }
  renderModes() {
    if (document.hidden) {
      return;
    }
    const { els, player } = this;
    els.shuffleBtn.setAttribute('aria-pressed', String(player.shuffle));
    els.repeatBtn.setAttribute('aria-pressed', String(player.repeat !== 'off'));
    els.repeatBtn.setAttribute('aria-label', {
      off: 'Repeat off',
      all: 'Repeat all',
      one: 'Repeat this song'
    }[player.repeat]);
    els.repeatOne.hidden = player.repeat !== 'one';
    if (this.panel === 'queue') {
      this.renderQueue();
    }
  }
  renderTime() {
    const { audio, playerDialog, seekInput, timeNow, timeTotal } = this.els;
    if (document.hidden || !playerDialog.open || this.seeking) {
      return;
    }
    const duration = Number.isFinite(audio.duration) ? audio.duration : 0;
    const now = clock(audio.currentTime);
    const total = clock(duration);
    if (timeNow.textContent !== now || timeTotal.textContent !== total) {
      seekInput.max = duration || 1;
      seekInput.value = audio.currentTime;
      seekInput.setAttribute('aria-valuetext', `${now} of ${total}`);
      timeNow.textContent = now;
      timeTotal.textContent = total;
    }
  }
  renderPanel() {
    if (document.hidden || !this.els.playerDialog.open) {
      return;
    }
    if (this.panel === 'cover') {
      this.renderCover();
    } else if (this.panel === 'queue') {
      this.renderQueue();
    }
    this.renderLyrics();
  }
  renderCover() {
    const src = this.player.art || '/phone/icon.svg';
    if (this.els.coverImage.getAttribute('src') !== src) {
      this.els.coverImage.src = src;
    }
  }
  renderQueue() {
    if (document.hidden || !this.els.playerDialog.open) {
      return;
    }
    const { player } = this;
    const upcoming = player.queue.slice(player.index + 1).map(id => this.library.songs.get(id)).filter(Boolean);
    this.els.queuePanel.innerHTML = `<p class="detail">${upcoming.length ? `Up next, ${plural(upcoming.length, 'song')}` : player.repeat === 'off' ? 'Nothing is up next.' : 'The queue starts again after this song.'}</p><ul class="rows">${upcoming.map(song => this.songRow(song, `<button class="icon-button" type="button" data-act="removeFromQueue" data-id="${song.id}" aria-label="Remove ${escapeHtml(song.name)} from the queue">${icon('close')}</button>`)).join('')}</ul>`;
  }
  removeFromQueue(target) {
    this.player.remove(target.dataset.id);
  }
  renderLyrics() {
    clearTimeout(this.lyricTimer);
    this.lyricLine = -1;
    const { els, player } = this;
    if (document.hidden || !els.playerDialog.open || this.panel !== 'lyrics' || !player.song) {
      return;
    }
    const { song } = player;
    const key = `${song.id} ${song.lyrics}`;
    this.lyrics = parseLyrics(song.lyrics);
    if (!this.lyrics.lines.length) {
      const block = this.networkBlock();
      const tried = song.lyricsTried || block;
      els.lyricsPanel.innerHTML = `<p class="empty">${tried ? 'No lyrics saved for this song.' : 'Looking for lyrics'}${song.lyricsTried && !block ? '<br><br><button class="button" type="button" data-act="findCurrentLyrics">Look again</button>' : ''}</p>`;
      this.lyricsKey = '';
      if (!tried) {
        this.findLyrics(song, false);
      }
      return;
    }
    if (this.lyricsKey !== key) {
      this.lyricsKey = key;
      els.lyricsPanel.innerHTML = this.lyrics.lines.map((line, i) => this.lyrics.timed ? `<button class="line" type="button" data-act="seekToLine" data-line="${i}">${escapeHtml(line.text)}</button>` : `<p class="line">${escapeHtml(line.text)}</p>`).join('');
      els.lyricsPanel.scrollTop = 0;
    } else {
      els.lyricsPanel.querySelector('.now')?.classList.remove('now');
    }
    this.syncLyrics();
  }
  syncLyrics() {
    clearTimeout(this.lyricTimer);
    const { audio, lyricsPanel, playerDialog } = this.els;
    if (document.hidden || !playerDialog.open || this.panel !== 'lyrics' || !this.lyrics?.timed || !this.lyricsKey) {
      return;
    }
    const { lines } = this.lyrics;
    const now = audio.currentTime + 0.05;
    let line = lines.length - 1;
    while (line >= 0 && lines[line].time > now) {
      line--;
    }
    if (line !== this.lyricLine) {
      lyricsPanel.children[this.lyricLine]?.classList.remove('now');
      this.lyricLine = line;
      const el = lyricsPanel.children[line];
      if (el) {
        el.classList.add('now');
        lyricsPanel.scrollTop = el.offsetTop - lyricsPanel.offsetTop - lyricsPanel.clientHeight * 0.35;
      }
    }
    const next = lines[line + 1];
    if (next && this.player.playing) {
      this.lyricTimer = setTimeout(() => this.syncLyrics(), Math.min(Math.max((next.time - now) * 1e3, 60), 3e4));
    }
  }
  seekToLine(target) {
    this.els.audio.currentTime = this.lyrics.lines[Number(target.dataset.line)].time;
    this.player.play();
  }
}

if (location.pathname.endsWith('/phone')) {
  location.replace('/phone/index.html');
} else {
  new PhoneApp().start();
}
