const BASE = new URL('./', import.meta.url);

const ZOOMS = [ 4, 8, 15, 30, 60, 120 ];

const RATES = [ 0.5, 0.75, 1 ];

const GAP = 0.05;

let editor = null;

function loadStyles() {
  if (document.querySelector('link[data-lyrics-editor-styles]')) {
    return Promise.resolve();
  }
  return new Promise((resolve, reject) => {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = new URL('editor.css', BASE).href;
    link.dataset.lyricsEditorStyles = '';
    link.onload = resolve;
    link.onerror = () => {
      link.remove();
      reject(new Error('editor.css failed to load'));
    };
    document.head.appendChild(link);
  });
}

export async function open(app, song, options = {}) {
  await loadStyles();
  editor?.destroy();
  editor = new LyricsEditor(app, song, options);
  return editor;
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

function button(label, { icon = '', variant = '', size = 'sm', title = '', className = '' } = {}) {
  const node = UI.button(label, { variant, size, icon, className });
  if (title) {
    node.title = title;
    if (!label) {
      node.setAttribute('aria-label', title);
    }
  }
  return node;
}

function kbd(text) {
  return el('kbd', 'lyr-kbd', text);
}

function formatClock(seconds, precise = true) {
  const safe = Math.max(0, seconds || 0);
  const hundredths = Math.round(safe * 100);
  const minutes = Math.floor(hundredths / 6000);
  const rest = hundredths % 6000;
  const secs = String(Math.floor(rest / 100)).padStart(2, '0');
  return precise ? `${minutes}:${secs}.${String(rest % 100).padStart(2, '0')}` : `${minutes}:${secs}`;
}

function lrcTag(seconds) {
  const whole = Math.max(0, Math.round((seconds || 0) * 100));
  const rest = whole % 6000;
  return `[${String(Math.floor(whole / 6000)).padStart(2, '0')}:${String(Math.floor(rest / 100)).padStart(2, '0')}.${String(rest % 100).padStart(2, '0')}]`;
}

function parseClock(text) {
  const value = String(text || '').trim();
  if (!value) {
    return null;
  }
  const match = value.match(/^(?:(\d+):)?(\d+(?:\.\d+)?)$/);
  if (!match) {
    return undefined;
  }
  return (Number(match[1]) || 0) * 60 + Number(match[2]);
}

function lowerBound(times, time) {
  let low = 0;
  let high = times.length;
  while (low < high) {
    const mid = (low + high) >> 1;
    if (times[mid] <= time) {
      low = mid + 1;
    } else {
      high = mid;
    }
  }
  return low - 1;
}

class LyricsEditor {
  constructor(app, song, options) {
    this.app = app;
    this.song = song;
    this.options = options;
    this.lines = [];
    this.cursor = 0;
    this.selected = -1;
    this.history = [];
    this.dirty = false;
    this.discardArmed = false;
    this.step = 'words';
    this.zoom = 1;
    this.viewStart = 0;
    this.manualViewUntil = 0;
    this.rate = 1;
    this.frame = 0;
    this.drag = null;
    this.liveIndex = -1;
    this.player = { yt: null, audio: null, handle: null, fileName: '', source: '', waitTimer: null, playing: false };
    this.handleKey = this.handleKey.bind(this);
    this.handleKeyUp = this.handleKeyUp.bind(this);
    this.handleResize = () => this.layoutTimeline();
    this.build();
    const initial = options.text ?? song.lyrics ?? '';
    this.setLinesFromText(initial);
    this.textArea.value = this.plainText();
    this.syncWordsNote();
    document.addEventListener('keydown', this.handleKey, true);
    document.addEventListener('keyup', this.handleKeyUp, true);
    window.addEventListener('resize', this.handleResize);
    this.dialog.open();
    if (options.step === 'timing' && this.lines.length) {
      this.showStep('timing');
    } else {
      this.showStep('words');
      if (!this.lines.length && app.autoFetchLyrics) {
        this.findLyrics(true);
      } else {
        this.textArea.focus();
      }
    }
  }

  build() {
    this.dialog = UI.modal({
      title: '',
      icon: 'fa-closed-captioning',
      size: 'full',
      className: 'lyr-overlay',
      bodyClassName: 'lyr-body',
      dismissible: false,
      onClose: () => this.destroy(true)
    });
    const { heading, header, body } = this.dialog;
    heading.append('Lyrics', el('span', 'lyr-heading-song', this.song.name || ''));
    const closeBtn = header.querySelector('.ui-modal__close');
    closeBtn.addEventListener('click', event => {
      if (this.dirty && !this.discardArmed) {
        event.stopImmediatePropagation();
        this.discardArmed = true;
        this.setStatus('You have unsaved changes. Press Save to keep them, or close again to throw them away.', 'warn');
      }
    }, true);

    this.tabs = el('div', 'lyr-steps ui-tabs');
    this.tabs.setAttribute('role', 'tablist');
    this.wordsTab = this.stepTab('1', 'Words', 'Type, paste or find the lyrics');
    this.timingTab = this.stepTab('2', 'Timing', 'Optional: make them follow the song');
    this.wordsTab.addEventListener('click', () => this.showStep('words'));
    this.timingTab.addEventListener('click', () => this.showStep('timing'));
    this.tabs.append(this.wordsTab, this.timingTab);

    this.wordsPane = this.buildWords();
    this.timingPane = this.buildTiming();
    body.append(this.tabs, this.wordsPane, this.timingPane);

    this.status = el('p', 'lyr-status');
    this.status.setAttribute('role', 'status');
    this.backBtn = button('Back to words', { icon: 'fa-arrow-left', size: '' });
    this.backBtn.addEventListener('click', () => this.showStep('words'));
    this.nextBtn = button('Add timings', { icon: 'fa-stopwatch', size: '' });
    this.nextBtn.addEventListener('click', () => this.showStep('timing'));
    this.shareBtn = button('Share to LRCLIB', { icon: 'fa-cloud-arrow-up', size: '', title: 'Send these timings to LRCLIB, the free lyrics library, so other people get them too' });
    this.shareBtn.addEventListener('click', () => this.shareToLrclib());
    this.saveBtn = button('Save lyrics', { icon: 'fa-floppy-disk', variant: 'primary', size: '' });
    this.saveBtn.addEventListener('click', () => this.save());
    const actions = el('div', 'lyr-footer-actions');
    actions.append(this.backBtn, this.nextBtn, this.shareBtn, this.saveBtn);
    this.dialog.addFooter(this.status, actions).classList.add('lyr-footer');
  }

  stepTab(number, label, hint) {
    const tab = el('button', 'lyr-step ui-tab');
    tab.type = 'button';
    tab.setAttribute('role', 'tab');
    tab.append(el('span', 'lyr-step__num', number), el('span', 'lyr-step__label', label), el('span', 'lyr-step__hint', hint));
    return tab;
  }

  buildWords() {
    const pane = el('section', 'lyr-words');
    const tools = el('div', 'lyr-tools');
    this.findBtn = button('Find lyrics', { icon: 'fa-magnifying-glass', variant: 'primary', size: '' });
    this.findBtn.addEventListener('click', () => this.findLyrics(false));
    const fileBtn = button('Open file', { icon: 'fa-file-lines', title: 'Open a .txt or .lrc file' });
    const fileInput = el('input');
    fileInput.type = 'file';
    fileInput.accept = '.txt,.lrc,text/plain';
    fileInput.hidden = true;
    fileBtn.addEventListener('click', () => fileInput.click());
    fileInput.addEventListener('change', () => this.openLyricsFile(fileInput));
    const web = el('div', 'lyr-web');
    web.append(el('span', 'lyr-web__label', 'Search the web:'));
    [ [ 'Genius', 'https://genius.com/search?q=' ], [ 'Google', 'https://www.google.com/search?q=' ] ].forEach(([ name, url ]) => {
      const link = button(name, { variant: 'ghost', icon: name === 'Google' ? 'fab fa-google' : 'fa-arrow-up-right-from-square' });
      link.addEventListener('click', () => this.searchWeb(url, name === 'Google'));
      web.append(link);
    });
    const auto = el('label', 'lyr-auto');
    this.autoBox = el('input', 'lyr-auto__box');
    this.autoBox.type = 'checkbox';
    this.autoBox.checked = Boolean(this.app.autoFetchLyrics);
    this.autoBox.addEventListener('change', () => this.app.setAutoFetchLyrics(this.autoBox.checked));
    auto.append(this.autoBox, el('span', '', 'Find lyrics automatically when a song has none (in the Lyrics tab and here)'));
    tools.append(this.findBtn, fileBtn, fileInput, web);
    this.wordsNote = el('div', 'lyr-note');
    this.textArea = el('textarea', 'ui-textarea lyr-text');
    this.textArea.placeholder = 'Type or paste the lyrics here, one line each.\nTimings are optional: Save now to show them as text.';
    this.textArea.spellcheck = false;
    this.textArea.addEventListener('input', () => {
      this.dirty = true;
      this.discardArmed = false;
      this.syncFooter();
    });
    pane.append(tools, auto, this.wordsNote, this.textArea);
    return pane;
  }

  buildTiming() {
    const pane = el('section', 'lyr-timing');
    pane.hidden = true;
    const stage = el('div', 'lyr-stage');
    const mediaCol = el('div', 'lyr-media');
    this.mediaBox = el('div', 'lyr-media__box');
    const source = el('div', 'lyr-source');
    this.sourceLabel = el('span', 'lyr-source__label', 'No audio loaded');
    this.linkedBtn = button('Offline file', { icon: 'fa-hard-drive', variant: 'ghost' });
    this.pickBtn = button('Audio file', { icon: 'fa-folder-open', variant: 'ghost', title: 'Time the lyrics against an audio file on this device' });
    this.youtubeBtn = button('YouTube', { icon: 'fab fa-youtube', variant: 'ghost' });
    this.linkBtn = button("Save as this song's offline file", { icon: 'fa-link', variant: 'ghost' });
    this.audioInput = el('input');
    this.audioInput.type = 'file';
    this.audioInput.accept = 'audio/*';
    this.audioInput.hidden = true;
    this.linkedBtn.addEventListener('click', () => this.openLinkedFile(false));
    this.pickBtn.addEventListener('click', () => this.pickAudioFile());
    this.youtubeBtn.addEventListener('click', () => this.loadYouTube());
    this.linkBtn.addEventListener('click', () => this.linkAudioToSong());
    this.audioInput.addEventListener('change', () => {
      const [ file ] = this.audioInput.files;
      this.audioInput.value = '';
      if (file) {
        this.useAudioFile(file, 'file');
      }
    });
    source.append(this.sourceLabel, this.linkedBtn, this.pickBtn, this.youtubeBtn, this.linkBtn, this.audioInput);
    mediaCol.append(this.mediaBox, source);

    const tap = el('div', 'lyr-tap');
    this.tapLabel = el('div', 'lyr-tap__label');
    const tapLines = el('div', 'lyr-tap__lines');
    this.tapPrev = el('div', 'lyr-tap__prev');
    this.tapLine = el('div', 'lyr-tap__line');
    this.tapNext = el('div', 'lyr-tap__next');
    this.tapPrev.dataset.caption = 'Before';
    this.tapNext.dataset.caption = 'Next';
    tapLines.append(this.tapPrev, this.tapLine, this.tapNext);
    const tapActions = el('div', 'lyr-tap__actions');
    this.tapBtn = button('Tap', { icon: 'fa-hand-pointer', variant: 'primary', size: '', className: 'lyr-tap__btn', title: 'Mark the start of this line at the current moment' });
    this.tapBtn.append(kbd('Space'));
    this.tapBtn.addEventListener('click', () => this.tap());
    this.undoBtn = button('Undo', { icon: 'fa-rotate-left', size: '', title: 'Take back the last tap and jump back to retry it' });
    this.undoBtn.append(kbd('⌫'));
    this.undoBtn.addEventListener('click', () => this.undo());
    tapActions.append(this.tapBtn, this.undoBtn);
    const tapHelp = el('p', 'lyr-tap__help', 'Play the song and press Tap the moment each line starts. Drag the blocks below or use the arrows in the list to fine-tune.');
    tap.append(this.tapLabel, tapLines, tapActions, tapHelp);
    stage.append(mediaCol, tap);

    const transport = el('div', 'lyr-transport');
    this.backSeekBtn = button('5s', { icon: 'fa-backward', variant: 'ghost', title: 'Back 5 seconds (J)' });
    this.playBtn = button('Play', { icon: 'fa-play', size: '', title: 'Play or pause (K)' });
    this.fwdSeekBtn = button('5s', { icon: 'fa-forward', variant: 'ghost', title: 'Forward 5 seconds (L)' });
    this.backSeekBtn.addEventListener('click', () => this.seekBy(-5));
    this.fwdSeekBtn.addEventListener('click', () => this.seekBy(5));
    this.playBtn.addEventListener('click', () => this.togglePlay());
    this.clock = el('span', 'lyr-clock', '0:00.00');
    const speed = el('div', 'lyr-seg');
    speed.setAttribute('role', 'group');
    speed.setAttribute('aria-label', 'Speed');
    speed.append(el('span', 'lyr-seg__label', 'Speed'));
    this.rateBtns = RATES.map(rate => {
      const node = button(`${rate}×`, { variant: 'ghost', title: rate < 1 ? 'Slow the song down to tap more precisely' : 'Normal speed' });
      node.addEventListener('click', () => this.setRate(rate));
      speed.append(node);
      return node;
    });
    const zoom = el('div', 'lyr-seg');
    zoom.setAttribute('role', 'group');
    zoom.setAttribute('aria-label', 'Zoom');
    zoom.append(el('span', 'lyr-seg__label', 'Zoom'));
    const zoomOut = button('', { icon: 'fa-magnifying-glass-minus', variant: 'ghost', title: 'Show more of the song' });
    const zoomIn = button('', { icon: 'fa-magnifying-glass-plus', variant: 'ghost', title: 'Zoom in for finer dragging' });
    zoomOut.addEventListener('click', () => this.setZoom(this.zoom + 1));
    zoomIn.addEventListener('click', () => this.setZoom(this.zoom - 1));
    zoom.append(zoomOut, zoomIn);
    const shift = el('div', 'lyr-seg');
    shift.setAttribute('role', 'group');
    shift.setAttribute('aria-label', 'Shift every line');
    shift.append(el('span', 'lyr-seg__label', 'All lines'));
    [ -0.1, 0.1 ].forEach(amount => {
      const node = button(`${amount > 0 ? '+' : '−'}0.1s`, { variant: 'ghost', title: amount > 0 ? 'Move every timed line later' : 'Move every timed line earlier' });
      node.addEventListener('click', () => this.shiftAll(amount));
      shift.append(node);
    });
    transport.append(this.backSeekBtn, this.playBtn, this.fwdSeekBtn, this.clock, speed, zoom, shift);

    this.timeline = el('div', 'lyr-timeline');
    this.timeline.setAttribute('aria-label', 'Timeline: drag a line to move when it starts');
    this.track = el('div', 'lyr-timeline__track');
    this.ruler = el('div', 'lyr-timeline__ruler');
    this.blocks = el('div', 'lyr-timeline__blocks');
    this.track.append(this.ruler, this.blocks);
    this.playhead = el('div', 'lyr-timeline__playhead');
    this.dragTip = el('div', 'lyr-timeline__tip');
    this.dragTip.hidden = true;
    this.timeline.append(this.track, this.playhead, this.dragTip);
    this.timeline.addEventListener('pointerdown', event => this.timelineDown(event));
    this.timeline.addEventListener('wheel', event => this.timelineWheel(event), { passive: false });

    this.overview = el('div', 'lyr-overview');
    this.overview.title = 'The whole song: click to jump';
    this.overviewTicks = el('div', 'lyr-overview__ticks');
    this.overviewWindow = el('div', 'lyr-overview__window');
    this.overviewHead = el('div', 'lyr-overview__head');
    this.overview.append(this.overviewTicks, this.overviewWindow, this.overviewHead);
    this.overview.addEventListener('pointerdown', event => this.overviewDown(event));

    this.list = el('ol', 'lyr-list ui-scroll');
    this.list.addEventListener('click', event => this.listClick(event));
    this.list.addEventListener('change', event => this.listChange(event));

    const keys = el('p', 'lyr-keys');
    [ [ 'Space', 'tap' ], [ '⌫', 'undo' ], [ 'K', 'play or pause' ], [ 'J L', 'back or forward 5s' ], [ '↑ ↓', 'pick a line' ], [ '← →', 'nudge it 0.1s (Shift 0.01s)' ] ].forEach(([ key, what ]) => {
      const item = el('span', 'lyr-keys__item');
      item.append(kbd(key), ` ${what}`);
      keys.append(item);
    });
    pane.append(stage, transport, this.timeline, this.overview, this.list, keys);
    return pane;
  }

  parseRow(row) {
    const trailing = row.match(/^(.*?)\s*\[(\d+):(\d{1,2}(?:\.\d+)?)\]\s*$/);
    if (trailing && trailing[1].trim()) {
      return [ { text: trailing[1].trim(), time: Number(trailing[2]) * 60 + Number(trailing[3]) } ];
    }
    const leading = row.match(/^\s*((?:\[\d+:\d{1,2}(?:[.:]\d+)?\]\s*)+)(.*)$/);
    if (leading) {
      const text = leading[2].replace(/<\d+:\d{1,2}(?:[.:]\d+)?>/g, '').replace(/\s+/g, ' ').trim();
      return text ? [ ...leading[1].matchAll(/\[(\d+):(\d{1,2}(?:[.:]\d+)?)\]/g) ].map(tag => ({ text, time: Number(tag[1]) * 60 + Number(tag[2].replace(':', '.')) })) : [];
    }
    if (/^\[[a-z]+:.*\]$/i.test(row)) {
      return [];
    }
    return [ { text: row, time: null } ];
  }

  rowsFromText(text) {
    return String(text || '').split(/\r?\n/).map(row => row.trim()).filter(Boolean).flatMap(row => this.parseRow(row));
  }

  setLinesFromText(text) {
    const rows = this.rowsFromText(text);
    this.lines = rows.every(row => row.time !== null) ? rows.sort((a, b) => a.time - b.time) : rows;
    this.resetCursor();
  }

  plainText() {
    return this.lines.map(line => line.text).join('\n');
  }

  syncLinesFromWords() {
    const rows = this.rowsFromText(this.textArea.value);
    const old = this.lines;
    let from = 0;
    rows.forEach(row => {
      if (row.time !== null) {
        return;
      }
      for (let k = from; k < Math.min(old.length, from + 60); k++) {
        if (old[k].text === row.text) {
          row.time = old[k].time;
          from = k + 1;
          return;
        }
      }
    });
    this.lines = rows;
    this.history = [];
    this.textArea.value = this.plainText();
    this.resetCursor();
  }

  resetCursor() {
    const first = this.lines.findIndex(line => line.time === null);
    this.cursor = first === -1 ? this.lines.length : first;
    this.selected = Math.min(this.selected, this.lines.length - 1);
  }

  timedCount() {
    return this.lines.reduce((count, line) => count + (line.time !== null ? 1 : 0), 0);
  }

  showStep(step) {
    if (step === 'timing') {
      if (this.step === 'words') {
        this.syncLinesFromWords();
      }
      if (!this.lines.length) {
        this.setStatus('Add some lyrics first: type them, paste them or press Find lyrics.', 'warn');
        this.textArea.focus();
        return;
      }
    } else if (this.step === 'timing') {
      this.textArea.value = this.plainText();
      this.pause();
    }
    this.step = step;
    this.wordsPane.hidden = step !== 'words';
    this.timingPane.hidden = step !== 'timing';
    this.wordsTab.classList.toggle('active', step === 'words');
    this.timingTab.classList.toggle('active', step === 'timing');
    this.wordsTab.setAttribute('aria-selected', String(step === 'words'));
    this.timingTab.setAttribute('aria-selected', String(step === 'timing'));
    if (step === 'timing') {
      if (!this.player.source) {
        this.loadMedia();
      }
      this.renderList();
      this.layoutTimeline();
      this.renderTap();
      this.syncTransport();
    } else {
      this.syncWordsNote();
    }
    this.syncFooter();
  }

  syncWordsNote(message = '', undoText = null) {
    this.wordsNote.replaceChildren();
    const timed = this.timedCount();
    const text = message || (timed ? `These lyrics have timings for ${timed} of ${this.lines.length} lines, so they follow the song. Open Timing to check or change them.` : '');
    if (!text) {
      this.wordsNote.hidden = true;
      return;
    }
    this.wordsNote.hidden = false;
    this.wordsNote.append(el('span', '', text));
    if (undoText !== null) {
      const undo = button('Undo', { variant: 'ghost', icon: 'fa-rotate-left' });
      undo.addEventListener('click', () => {
        this.setLinesFromText(undoText);
        this.textArea.value = this.plainText();
        this.syncWordsNote();
        this.syncFooter();
      });
      this.wordsNote.append(undo);
    }
  }

  syncFooter() {
    const words = this.step === 'words';
    this.backBtn.hidden = words;
    this.nextBtn.hidden = !words;
    this.shareBtn.hidden = !this.lines.length || this.timedCount() !== this.lines.length;
    const count = words ? this.rowsFromText(this.textArea.value).length : this.lines.length;
    const timed = words ? null : this.timedCount();
    this.saveBtn.disabled = false;
    if (words) {
      this.saveBtn.lastChild.textContent = ' Save lyrics';
      this.setStatus(count ? `${count} line${count === 1 ? '' : 's'}. Timings are optional: Save now, or Add timings to make the lyrics follow the song.` : 'Add the lyrics, then Save. Timings are optional.');
    } else {
      this.saveBtn.lastChild.textContent = timed ? ' Save timed lyrics' : ' Save lyrics';
      this.setStatus(timed === count ? `All ${count} lines are timed.` : `${timed} of ${count} lines timed.${timed ? ' Lines without a time are placed between their neighbours when you save.' : ''}`);
    }
  }

  setStatus(text, tone = '') {
    this.status.textContent = text;
    this.status.dataset.tone = tone;
  }

  networkBlocked() {
    const reason = this.app.lyricsNetworkBlock();
    if (reason) {
      this.app.showNotification(reason, 'error');
    }
    return Boolean(reason);
  }

  async findLyrics(automatic) {
    if (this.findBusy) {
      return;
    }
    if (automatic && this.app.lyricsNetworkBlock()) {
      return;
    }
    this.findBusy = true;
    this.findBtn.disabled = true;
    const before = this.textArea.value;
    this.syncWordsNote('Looking for lyrics…');
    const found = await this.app.fetchLyrics(this.song, { quiet: automatic, duration: this.duration() });
    this.findBusy = false;
    this.findBtn.disabled = false;
    if (!this.dialog.overlay.isConnected) {
      return;
    }
    if (!found) {
      this.syncWordsNote(automatic ? '' : 'No lyrics found for this song. Paste them in, open a file or search the web.');
      return;
    }
    this.setLinesFromText(found.synced || found.lyrics);
    this.textArea.value = this.plainText();
    this.dirty = true;
    this.discardArmed = false;
    const timed = this.timedCount();
    const where = `Found on ${found.source || 'the web'}`;
    this.syncWordsNote(timed ? `${where}, with timings. Check them in Timing, or just Save.` : `${where}. Save them as they are, or Add timings.`, before.trim() ? before : null);
    this.syncFooter();
  }

  searchWeb(base, google) {
    if (this.networkBlocked()) {
      return;
    }
    const query = [ this.song.name, this.song.author, google ? 'lyrics' : '' ].filter(Boolean).join(' ');
    window.open(base + encodeURIComponent(query), '_blank', 'noopener');
  }

  async openLyricsFile(input) {
    const [ file ] = input.files;
    input.value = '';
    if (!file) {
      return;
    }
    try {
      const before = this.textArea.value;
      const text = await file.text();
      const rows = this.rowsFromText(text);
      if (!rows.length) {
        this.app.showNotification(`${file.name} has no lyrics in it.`, 'error');
        return;
      }
      this.setLinesFromText(text);
      this.textArea.value = this.plainText();
      this.dirty = true;
      this.syncWordsNote(`Opened ${file.name}${this.timedCount() ? ', with timings' : ''}.`, before.trim() ? before : null);
      this.syncFooter();
    } catch (error) {
      console.error('Reading lyrics file failed:', error);
      this.app.showNotification(`Could not read ${file.name}.`, 'error');
    }
  }

  ready() {
    return Boolean(this.player.audio || this.player.yt?.getDuration);
  }

  time() {
    return (this.player.audio ? this.player.audio.currentTime : this.player.yt?.getCurrentTime?.()) || 0;
  }

  duration() {
    const value = this.player.audio ? this.player.audio.duration : this.player.yt?.getDuration?.();
    return Number.isFinite(value) && value > 0 ? value : 0;
  }

  span() {
    return this.zoom >= ZOOMS.length ? Math.max(this.songLength(), 10) : ZOOMS[this.zoom];
  }

  songLength() {
    const last = this.lines.reduce((max, line) => Math.max(max, line.time ?? 0), 0);
    return this.duration() || Math.max(60, last + 10);
  }

  play() {
    if (!this.ready()) {
      this.setStatus('Load the song first: use its offline file, pick an audio file, or use YouTube.', 'warn');
      return;
    }
    this.app.pauseForLyricsEditor();
    if (this.player.audio) {
      this.player.audio.play().catch(error => console.warn('Lyrics editor audio play failed:', error));
    } else {
      this.player.yt?.playVideo?.();
    }
  }

  pause() {
    if (this.player.audio) {
      this.player.audio.pause();
    } else {
      this.player.yt?.pauseVideo?.();
    }
  }

  togglePlay() {
    if (this.player.playing) {
      this.pause();
    } else {
      this.play();
    }
  }

  seek(seconds) {
    const end = this.duration();
    const target = Math.max(0, end ? Math.min(end - 0.05, seconds) : seconds);
    if (this.player.audio) {
      this.player.audio.currentTime = target;
    } else {
      this.player.yt?.seekTo?.(target, true);
    }
    this.seekTarget = target;
    this.seekTargetAt = performance.now();
    this.followTo(target, true);
    this.paint();
  }

  seekBy(seconds) {
    if (this.ready()) {
      this.seek(this.currentTime() + seconds);
    }
  }

  currentTime() {
    if (this.seekTarget !== undefined && !this.player.audio) {
      const elapsed = performance.now() - this.seekTargetAt;
      if (elapsed < 600 && Math.abs(this.time() - this.seekTarget) > 0.4) {
        return this.seekTarget + (this.player.playing ? elapsed / 1000 * this.rate : 0);
      }
    }
    this.seekTarget = undefined;
    return this.time();
  }

  setRate(rate) {
    this.rate = rate;
    if (this.player.audio) {
      this.player.audio.playbackRate = rate;
    } else {
      this.player.yt?.setPlaybackRate?.(rate);
    }
    this.syncTransport();
  }

  setPlaying(playing) {
    this.player.playing = playing;
    this.syncTransport();
    cancelAnimationFrame(this.frame);
    if (playing) {
      const loop = () => {
        this.paint();
        this.frame = requestAnimationFrame(loop);
      };
      this.frame = requestAnimationFrame(loop);
    } else {
      this.paint();
    }
  }

  syncTransport() {
    const playing = this.player.playing;
    this.playBtn.innerHTML = `${UI.icon(playing ? 'fa-pause' : 'fa-play')} ${playing ? 'Pause' : 'Play'}`;
    this.rateBtns.forEach((node, index) => node.classList.toggle('is-on', RATES[index] === this.rate));
  }

  renderSource(message = '') {
    const labels = {
      linked: `Offline file: ${this.player.fileName}`,
      file: `Audio file: ${this.player.fileName}`,
      youtube: 'Playing from YouTube',
      '': 'No audio loaded'
    };
    this.sourceLabel.textContent = message || labels[this.player.source];
    this.linkedBtn.hidden = !(this.song.localFileHandle?.getFile && this.player.source !== 'linked');
    this.youtubeBtn.hidden = !(this.song.videoId && this.player.source !== 'youtube');
    this.linkBtn.hidden = !(this.player.source === 'file' && this.player.handle);
  }

  releaseMedia() {
    clearInterval(this.player.waitTimer);
    this.player.waitTimer = null;
    if (this.player.yt) {
      try {
        this.player.yt.destroy();
      } catch {}
      this.player.yt = null;
    }
    if (this.player.audio) {
      const audio = this.player.audio;
      this.player.audio = null;
      audio.pause();
      URL.revokeObjectURL(audio.src);
      audio.removeAttribute('src');
      audio.load();
    }
    this.player.handle = null;
    this.player.fileName = '';
    this.player.source = '';
    this.mediaBox.classList.remove('lyr-media__box--audio');
    this.mediaBox.replaceChildren();
    this.setPlaying(false);
  }

  audioPanel(icon, text) {
    const panel = el('div', 'lyr-media__panel');
    panel.append(el('i', `fas ${icon}`), el('p', '', text));
    return panel;
  }

  showNoSource(message) {
    this.releaseMedia();
    this.mediaBox.classList.add('lyr-media__box--audio');
    this.mediaBox.append(this.audioPanel('fa-file-audio', message));
    this.renderSource();
    this.layoutTimeline();
  }

  useAudioFile(file, source, handle = null) {
    this.releaseMedia();
    const audio = el('audio', 'lyr-media__audio');
    audio.controls = true;
    audio.preload = 'metadata';
    audio.volume = (this.app.savedVolume ?? 100) / 100;
    audio.playbackRate = this.rate;
    audio.addEventListener('loadedmetadata', () => this.layoutTimeline());
    audio.addEventListener('play', () => {
      this.app.pauseForLyricsEditor();
      this.setPlaying(true);
    });
    audio.addEventListener('pause', () => this.setPlaying(false));
    audio.addEventListener('seeked', () => this.paint());
    audio.addEventListener('ratechange', () => {
      this.rate = audio.playbackRate;
      this.syncTransport();
    });
    audio.addEventListener('error', () => {
      if (this.player.audio === audio) {
        this.showNoSource(`${file.name} could not be played. Pick a different audio file.`);
      }
    });
    audio.src = URL.createObjectURL(file);
    const panel = this.audioPanel('fa-music', file.name);
    panel.append(audio);
    this.mediaBox.classList.add('lyr-media__box--audio');
    this.mediaBox.append(panel);
    Object.assign(this.player, { audio, handle, fileName: file.name, source });
    this.renderSource();
  }

  async openLinkedFile(quiet) {
    const handle = this.song.localFileHandle;
    if (!handle?.getFile) {
      return false;
    }
    try {
      let permission = await handle.queryPermission?.({ mode: 'read' });
      if (permission && permission !== 'granted' && handle.requestPermission && !quiet) {
        permission = await handle.requestPermission({ mode: 'read' });
      }
      if (permission && permission !== 'granted') {
        throw new DOMException('Permission denied', 'NotAllowedError');
      }
      this.useAudioFile(await handle.getFile(), 'linked', handle);
      return true;
    } catch (error) {
      if (!quiet) {
        const reasons = { NotFoundError: 'was renamed or moved', NotAllowedError: 'was not given permission to be read' };
        this.app.showNotification(`This song's offline file ${reasons[error.name] || 'could not be opened'}. Pick the audio file instead.`, 'error');
      }
      return false;
    }
  }

  async pickAudioFile() {
    if (window.showOpenFilePicker) {
      try {
        const [ handle ] = await window.showOpenFilePicker({
          types: [ { description: 'Audio files', accept: { 'audio/*': [ '.mp3', '.flac', '.wav', '.m4a', '.ogg', '.aac' ] } } ]
        });
        this.useAudioFile(await handle.getFile(), 'file', handle);
        return;
      } catch (error) {
        if (error.name === 'AbortError') {
          return;
        }
        console.warn('Lyrics editor file picker error:', error);
      }
    }
    this.audioInput.click();
  }

  async linkAudioToSong() {
    const handle = this.player.handle;
    if (!handle) {
      return;
    }
    this.song.localFileHandle = handle;
    this.song.localFileName = handle.name;
    try {
      await this.app.saveSingleSong(this.song);
      this.player.source = 'linked';
      this.renderSource();
      this.app.renderSongLibrary();
      this.app.showNotification(`${handle.name} is now this song's offline file.`, 'success');
    } catch (error) {
      console.error('Linking offline file failed:', error);
      this.app.showNotification('Could not link the file to this song.', 'error');
    }
  }

  async loadMedia() {
    this.renderSource('Loading…');
    if (this.song.localFileHandle?.getFile && await this.openLinkedFile(true)) {
      return;
    }
    this.loadYouTube();
  }

  loadYouTube() {
    if (!this.song.videoId) {
      this.showNoSource('This song has no YouTube video. Pick its audio file to time the lyrics.');
      return;
    }
    const blocked = this.app.lyricsNetworkBlock();
    if (blocked) {
      this.showNoSource(`${blocked} Pick this song's audio file to time the lyrics.`);
      return;
    }
    this.releaseMedia();
    this.player.source = 'youtube';
    this.renderSource('Loading YouTube…');
    let waited = 0;
    const ready = () => {
      if (!window.YT?.Player) {
        return false;
      }
      clearInterval(this.player.waitTimer);
      this.player.waitTimer = null;
      this.createYouTubePlayer();
      return true;
    };
    if (!ready()) {
      this.player.waitTimer = setInterval(() => {
        waited += 250;
        if (!ready() && waited >= 8000) {
          this.showNoSource("YouTube could not be reached. Pick this song's audio file to time the lyrics.");
        }
      }, 250);
    }
  }

  createYouTubePlayer() {
    const mount = el('div');
    this.mediaBox.replaceChildren(mount);
    this.player.yt = new YT.Player(mount, {
      host: this.app.constructor.YOUTUBE_HOST,
      height: '288',
      width: '512',
      videoId: this.song.videoId,
      playerVars: { playsinline: 1, controls: 1, rel: 0 },
      events: {
        onReady: () => {
          this.player.yt?.setPlaybackRate?.(this.rate);
          this.renderSource();
          this.layoutTimeline();
        },
        onStateChange: event => {
          if (event.data === YT.PlayerState.PLAYING) {
            this.app.pauseForLyricsEditor();
            this.setPlaying(true);
            if (document.activeElement?.tagName === 'IFRAME') {
              this.tapBtn.focus({ preventScroll: true });
            }
          } else if (event.data === YT.PlayerState.PAUSED || event.data === YT.PlayerState.ENDED) {
            this.setPlaying(false);
          }
        },
        onPlaybackRateChange: event => {
          this.rate = event.data;
          this.syncTransport();
        },
        onError: () => this.renderSource('YouTube could not play this video. Pick an audio file instead.')
      }
    });
    this.renderSource();
  }

  renderTap() {
    const total = this.lines.length;
    const text = index => this.lines[index]?.text || '';
    const done = this.cursor >= total;
    const live = this.liveIndex >= 0 && this.liveIndex < total ? this.liveIndex : -1;
    const target = !done && live + 1 === this.cursor;
    if (done) {
      this.tapLabel.textContent = 'Every line has a time. Play to check them, or pick a line in the list to re-time it.';
    } else if (target || live < 0 && this.cursor === 0) {
      this.tapLabel.textContent = `Tap when the next line starts (line ${this.cursor + 1} of ${total})`;
    } else {
      this.tapLabel.textContent = `Tap marks line ${this.cursor + 1} of ${total}: “${text(this.cursor)}”`;
    }
    this.tapPrev.textContent = text(live - 1);
    this.tapLine.textContent = live >= 0 ? text(live) : '♪';
    this.tapLine.classList.toggle('is-idle', live < 0);
    this.tapNext.textContent = text(live + 1);
    this.tapNext.classList.toggle('is-target', target || live < 0 && this.cursor === 0);
    this.tapNext.dataset.caption = this.tapNext.classList.contains('is-target') ? 'Tap next' : 'Next';
    this.tapBtn.disabled = done;
    this.undoBtn.disabled = !this.history.length;
  }

  setCursor(index, { select = true, seek = false } = {}) {
    if (index < 0 || index > this.lines.length) {
      return;
    }
    this.cursor = index;
    if (select && index < this.lines.length) {
      this.select(index);
    }
    if (seek && this.lines[index] && this.lines[index].time !== null && this.ready()) {
      this.seek(this.lines[index].time);
    }
    this.renderTap();
  }

  select(index) {
    if (this.selected === index) {
      return;
    }
    this.list.children[this.selected]?.classList.remove('is-selected');
    this.blocks.querySelector('.is-selected')?.classList.remove('is-selected');
    this.selected = index;
    const row = this.list.children[index];
    if (row) {
      row.classList.add('is-selected');
      const box = this.list.getBoundingClientRect();
      const rect = row.getBoundingClientRect();
      if (rect.top < box.top) {
        this.list.scrollTop -= box.top - rect.top;
      } else if (rect.bottom > box.bottom) {
        this.list.scrollTop += rect.bottom - box.bottom;
      }
    }
    this.blockFor(index)?.classList.add('is-selected');
  }

  tap() {
    if (this.step !== 'timing') {
      return;
    }
    if (!this.ready()) {
      this.setStatus('Load the song first: use its offline file, pick an audio file, or use YouTube.', 'warn');
      return;
    }
    if (this.cursor >= this.lines.length) {
      return;
    }
    const index = this.cursor;
    const time = this.currentTime();
    const before = this.lines.map(line => line.time);
    this.lines[index].time = time;
    this.lines.forEach((line, other) => {
      if (line.time !== null && other !== index && (other > index ? line.time <= time : line.time >= time)) {
        line.time = null;
      }
    });
    this.history.push({ before, index, time });
    if (this.history.length > 200) {
      this.history.shift();
    }
    const next = this.lines.findIndex((line, other) => other > index && line.time === null);
    this.changed();
    this.select(index);
    this.setCursor(next === -1 ? this.lines.length : next, { select: false });
    this.flash(index);
  }

  undo() {
    const entry = this.history.pop();
    if (!entry) {
      return;
    }
    entry.before.forEach((time, index) => {
      if (this.lines[index]) {
        this.lines[index].time = time;
      }
    });
    this.changed();
    this.setCursor(entry.index);
    if (this.ready()) {
      const previous = this.lines.slice(0, entry.index).reduce((latest, line) => line.time ?? latest, 0);
      this.seek(Math.max(previous, entry.time - 3));
    }
  }

  flash(index) {
    const row = this.list.children[index];
    row?.classList.remove('is-flash');
    void row?.offsetWidth;
    row?.classList.add('is-flash');
  }

  bounds(index) {
    let low = 0;
    let high = this.songLength();
    for (let k = index - 1; k >= 0; k--) {
      if (this.lines[k].time !== null) {
        low = this.lines[k].time + GAP;
        break;
      }
    }
    for (let k = index + 1; k < this.lines.length; k++) {
      if (this.lines[k].time !== null) {
        high = this.lines[k].time - GAP;
        break;
      }
    }
    return [ low, Math.max(low, high) ];
  }

  setTime(index, time) {
    if (time === null) {
      this.lines[index].time = null;
    } else {
      const [ low, high ] = this.bounds(index);
      this.lines[index].time = Math.round(Math.min(high, Math.max(low, time)) * 100) / 100;
    }
    this.changed();
  }

  nudge(index, amount) {
    if (index < 0 || this.lines[index]?.time === null || this.lines[index] === undefined) {
      return;
    }
    this.setTime(index, this.lines[index].time + amount);
    if (this.ready() && !this.player.playing) {
      this.seek(this.lines[index].time);
    }
  }

  shiftAll(amount) {
    const timed = this.lines.filter(line => line.time !== null);
    if (!timed.length) {
      return;
    }
    const lowest = Math.min(...timed.map(line => line.time));
    const step = amount < 0 ? Math.max(amount, -lowest) : amount;
    timed.forEach(line => {
      line.time = Math.round((line.time + step) * 100) / 100;
    });
    this.changed();
  }

  changed() {
    this.dirty = true;
    this.discardArmed = false;
    this.liveIndex = -2;
    this.renderList();
    this.layoutTimeline();
    this.renderTap();
    this.syncFooter();
  }

  renderList() {
    const rows = this.lines.map((line, index) => {
      const row = el('li', 'lyr-row');
      row.dataset.index = index;
      if (line.time === null) {
        row.classList.add('is-untimed');
      }
      if (index === this.selected) {
        row.classList.add('is-selected');
      }
      const play = el('button', 'lyr-row__play');
      play.type = 'button';
      play.dataset.act = 'play';
      play.title = 'Play from this line';
      play.innerHTML = UI.icon('fa-play');
      play.disabled = line.time === null;
      const num = el('span', 'lyr-row__num', String(index + 1));
      const text = el('span', 'lyr-row__text', line.text);
      const time = el('input', 'lyr-row__time');
      time.type = 'text';
      time.inputMode = 'decimal';
      time.value = line.time === null ? '' : formatClock(line.time);
      time.placeholder = 'no time';
      time.setAttribute('aria-label', `Start time of line ${index + 1}`);
      const tools = el('span', 'lyr-row__tools');
      [ [ 'earlier', 'fa-minus', 'Earlier by 0.1s' ], [ 'later', 'fa-plus', 'Later by 0.1s' ], [ 'now', 'fa-location-crosshairs', 'Set to the current moment' ], [ 'clear', 'fa-xmark', 'Remove this time' ] ].forEach(([ act, icon, title ]) => {
        const node = el('button', 'lyr-row__tool');
        node.type = 'button';
        node.dataset.act = act;
        node.title = title;
        node.innerHTML = UI.icon(icon);
        tools.append(node);
      });
      row.append(play, num, text, time, tools);
      return row;
    });
    this.list.replaceChildren(...rows);
    this.liveIndex = -2;
  }

  listClick(event) {
    const row = event.target.closest('.lyr-row');
    if (!row) {
      return;
    }
    const index = Number(row.dataset.index);
    const act = event.target.closest('[data-act]')?.dataset.act;
    if (event.target.closest('.lyr-row__time')) {
      this.setCursor(index);
      return;
    }
    if (act === 'play') {
      this.setCursor(index);
      this.seek(Math.max(0, this.lines[index].time - 1));
      this.play();
    } else if (act === 'earlier' || act === 'later') {
      this.select(index);
      this.nudge(index, act === 'later' ? 0.1 : -0.1);
    } else if (act === 'now') {
      if (this.ready()) {
        this.select(index);
        this.setTime(index, this.currentTime());
      }
    } else if (act === 'clear') {
      this.setTime(index, null);
      this.setCursor(index);
    } else {
      this.setCursor(index, { seek: !this.player.playing });
    }
  }

  listChange(event) {
    const input = event.target.closest('.lyr-row__time');
    if (!input) {
      return;
    }
    const index = Number(input.closest('.lyr-row').dataset.index);
    const value = parseClock(input.value);
    if (value === undefined) {
      input.value = this.lines[index].time === null ? '' : formatClock(this.lines[index].time);
      this.setStatus('Write times like 1:23.45 or 83.45.', 'warn');
      return;
    }
    this.setTime(index, value);
    this.list.querySelector(`.lyr-row[data-index="${index}"] .lyr-row__time`)?.focus();
  }

  pps() {
    return (this.timeline.clientWidth || 1) / this.span();
  }

  setZoom(level, anchorTime) {
    const next = Math.max(0, Math.min(ZOOMS.length, level));
    if (next === this.zoom) {
      return;
    }
    const anchor = anchorTime ?? this.currentTime();
    const ratio = (anchor - this.viewStart) / this.span();
    this.zoom = next;
    this.viewStart = anchor - Math.max(0, Math.min(1, ratio)) * this.span();
    this.layoutTimeline();
  }

  clampView() {
    const max = Math.max(0, this.songLength() - this.span() * 0.5);
    this.viewStart = Math.max(-this.span() * 0.1, Math.min(max, this.viewStart));
  }

  followTo(time, force = false) {
    const span = this.span();
    if (force || performance.now() > this.manualViewUntil && !this.drag) {
      if (force || time < this.viewStart + span * 0.1 || time > this.viewStart + span * 0.7) {
        this.viewStart = time - span * 0.3;
        this.clampView();
      }
    }
  }

  layoutTimeline() {
    if (this.step !== 'timing' || this.timingPane.hidden) {
      return;
    }
    const pps = this.pps();
    const length = this.songLength();
    this.track.style.width = `${length * pps}px`;
    const span = this.span();
    const tick = [ 0.5, 1, 2, 5, 10, 15, 30, 60 ].find(step => step * pps >= 48) || 120;
    const label = tick < 1 ? 1 : tick;
    const marks = [];
    for (let t = 0; t <= length; t += tick) {
      const mark = el('span', Math.abs(t / label - Math.round(t / label)) < 1e-6 ? 'lyr-tick lyr-tick--major' : 'lyr-tick');
      mark.style.left = `${t * pps}px`;
      if (mark.classList.contains('lyr-tick--major')) {
        mark.textContent = formatClock(t, false);
      }
      marks.push(mark);
    }
    this.ruler.replaceChildren(...marks);
    const timedIndexes = [];
    this.lines.forEach((line, index) => {
      if (line.time !== null) {
        timedIndexes.push(index);
      }
    });
    this.timedIndexes = timedIndexes;
    this.timedTimes = timedIndexes.map(index => this.lines[index].time);
    const blocks = timedIndexes.map((index, order) => {
      const line = this.lines[index];
      const next = this.timedTimes[order + 1];
      const end = next ?? Math.min(length, line.time + 4);
      const block = el('div', `lyr-block lyr-block--${order % 2 ? 'low' : 'high'}`);
      block.dataset.index = index;
      block.style.left = `${line.time * pps}px`;
      block.style.width = `${Math.max(2, (end - line.time) * pps)}px`;
      block.title = `${index + 1}. ${line.text} (${formatClock(line.time)}): drag to move`;
      if (index === this.selected) {
        block.classList.add('is-selected');
      }
      block.append(el('span', 'lyr-block__grip'), el('span', 'lyr-block__text', line.text));
      return block;
    });
    this.blocks.replaceChildren(...blocks);
    const total = this.duration() || length;
    const ticks = this.timedTimes.map(time => {
      const mark = el('span', 'lyr-overview__tick');
      mark.style.left = `${Math.min(100, time / total * 100)}%`;
      return mark;
    });
    this.overviewTicks.replaceChildren(...ticks);
    this.overviewWindow.style.width = `${Math.min(100, span / total * 100)}%`;
    this.clampView();
    this.paint();
  }

  blockFor(index) {
    return this.blocks.querySelector(`.lyr-block[data-index="${index}"]`);
  }

  paint() {
    if (this.step !== 'timing') {
      return;
    }
    const now = this.currentTime();
    if (this.player.playing) {
      this.followTo(now);
    }
    const pps = this.pps();
    this.track.style.transform = `translateX(${-this.viewStart * pps}px)`;
    const head = (now - this.viewStart) * pps;
    this.playhead.style.transform = `translateX(${head}px)`;
    this.playhead.hidden = head < 0 || head > this.timeline.clientWidth;
    const total = this.duration() || this.songLength();
    this.overviewHead.style.left = `${Math.min(100, now / total * 100)}%`;
    this.overviewWindow.style.left = `${Math.max(0, Math.min(100, this.viewStart / total * 100))}%`;
    this.clock.textContent = `${formatClock(now)} / ${formatClock(this.duration(), false)}`;
    const order = this.timedTimes?.length ? lowerBound(this.timedTimes, now) : -1;
    const live = order >= 0 ? this.timedIndexes[order] : -1;
    if (live !== this.liveIndex) {
      this.list.querySelector('.is-live')?.classList.remove('is-live');
      this.blocks.querySelector('.is-live')?.classList.remove('is-live');
      if (live >= 0) {
        this.list.children[live]?.classList.add('is-live');
        this.blockFor(live)?.classList.add('is-live');
      }
      this.liveIndex = live;
      this.renderTap();
    }
  }

  timeAt(clientX) {
    const rect = this.timeline.getBoundingClientRect();
    return this.viewStart + (clientX - rect.left) / this.pps();
  }

  timelineDown(event) {
    if (event.button !== 0) {
      return;
    }
    const block = event.target.closest('.lyr-block');
    this.timeline.setPointerCapture(event.pointerId);
    const index = block ? Number(block.dataset.index) : -1;
    this.drag = {
      index,
      startX: event.clientX,
      lastX: event.clientX,
      time: index >= 0 ? this.lines[index].time : 0,
      viewStart: this.viewStart,
      moved: false,
      bounds: index >= 0 ? this.bounds(index) : null
    };
    if (index >= 0) {
      this.select(index);
      block.classList.add('is-dragging');
    }
    const move = moveEvent => this.timelineMove(moveEvent);
    const up = upEvent => {
      this.timeline.removeEventListener('pointermove', move);
      this.timeline.removeEventListener('pointerup', up);
      this.timeline.removeEventListener('pointercancel', up);
      this.timelineUp(upEvent);
    };
    this.timeline.addEventListener('pointermove', move);
    this.timeline.addEventListener('pointerup', up);
    this.timeline.addEventListener('pointercancel', up);
    event.preventDefault();
  }

  timelineMove(event) {
    const drag = this.drag;
    if (!drag) {
      return;
    }
    const pps = this.pps();
    if (!drag.moved && Math.abs(event.clientX - drag.startX) < 4) {
      return;
    }
    drag.moved = true;
    if (drag.index < 0) {
      this.viewStart = drag.viewStart - (event.clientX - drag.startX) / pps;
      this.manualViewUntil = performance.now() + 2500;
      this.clampView();
      this.paint();
      return;
    }
    const factor = event.shiftKey ? 0.2 : 1;
    drag.time += (event.clientX - drag.lastX) / pps * factor;
    drag.lastX = event.clientX;
    const [ low, high ] = drag.bounds;
    const time = Math.min(high, Math.max(low, drag.time));
    const block = this.blockFor(drag.index);
    if (block) {
      block.style.left = `${time * pps}px`;
    }
    this.dragTip.hidden = false;
    this.dragTip.textContent = formatClock(time);
    this.dragTip.style.transform = `translateX(${(time - this.viewStart) * pps}px)`;
    drag.final = time;
  }

  timelineUp(event) {
    const drag = this.drag;
    this.drag = null;
    this.dragTip.hidden = true;
    if (!drag) {
      return;
    }
    if (drag.index >= 0) {
      this.blockFor(drag.index)?.classList.remove('is-dragging');
      if (drag.moved && drag.final !== undefined) {
        this.setTime(drag.index, drag.final);
        this.setCursor(drag.index, { select: true });
        if (!this.player.playing && this.ready()) {
          this.seek(this.lines[drag.index].time);
        }
      } else {
        this.setCursor(drag.index, { seek: true });
      }
      return;
    }
    if (!drag.moved && this.ready()) {
      this.seek(this.timeAt(event.clientX));
    }
  }

  timelineWheel(event) {
    event.preventDefault();
    if (event.ctrlKey || event.metaKey) {
      this.setZoom(this.zoom + (event.deltaY > 0 ? 1 : -1), this.timeAt(event.clientX));
      return;
    }
    const delta = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
    this.viewStart += delta / this.pps();
    this.manualViewUntil = performance.now() + 2500;
    this.clampView();
    this.paint();
  }

  overviewDown(event) {
    if (event.button !== 0) {
      return;
    }
    const jump = pointer => {
      const rect = this.overview.getBoundingClientRect();
      const total = this.duration() || this.songLength();
      const time = Math.max(0, Math.min(1, (pointer.clientX - rect.left) / rect.width)) * total;
      if (this.ready()) {
        this.seek(time);
      } else {
        this.viewStart = time - this.span() * 0.3;
        this.clampView();
        this.paint();
      }
    };
    this.overview.setPointerCapture(event.pointerId);
    jump(event);
    const move = moveEvent => jump(moveEvent);
    const up = () => {
      this.overview.removeEventListener('pointermove', move);
      this.overview.removeEventListener('pointerup', up);
      this.overview.removeEventListener('pointercancel', up);
    };
    this.overview.addEventListener('pointermove', move);
    this.overview.addEventListener('pointerup', up);
    this.overview.addEventListener('pointercancel', up);
  }

  isTopmost() {
    const shown = [ ...document.querySelectorAll('.ui-overlay') ].filter(node => this.app._layerShown(node));
    return shown.reduce((top, node) => !top || this.app._layerAbove(node, top) ? node : top, null) === this.dialog.overlay;
  }

  handleKey(event) {
    if (this.step !== 'timing' || event.isComposing || event.altKey || !this.dialog.overlay.isConnected || !this.isTopmost()) {
      return;
    }
    const target = event.target;
    if (target.closest?.('input, textarea, select, [contenteditable="true"]')) {
      if (event.key === 'Enter' && target.classList.contains('lyr-row__time')) {
        target.blur();
      }
      return;
    }
    const ctrl = event.ctrlKey || event.metaKey;
    const key = event.key;
    if (key === 'Enter' && target.closest?.('button, a')) {
      return;
    }
    let handled = true;
    if (ctrl && key.toLowerCase() === 'z') {
      this.undo();
    } else if (ctrl) {
      handled = false;
    } else if (key === ' ' || key === 'Enter') {
      if (!event.repeat) {
        this.tap();
      }
      this.swallowKeyUp = key;
    } else if (key === 'Backspace') {
      this.undo();
    } else if (key === 'k' || key === 'K') {
      this.togglePlay();
    } else if (key === 'j' || key === 'J') {
      this.seekBy(-5);
    } else if (key === 'l' || key === 'L') {
      this.seekBy(5);
    } else if (key === 'ArrowLeft' || key === 'ArrowRight') {
      this.nudge(this.selected, (key === 'ArrowRight' ? 1 : -1) * (event.shiftKey ? 0.01 : 0.1));
    } else if (key === 'ArrowUp' || key === 'ArrowDown') {
      const from = this.selected < 0 ? this.cursor : this.selected;
      this.setCursor(Math.max(0, Math.min(this.lines.length - 1, from + (key === 'ArrowDown' ? 1 : -1))), { seek: !this.player.playing });
    } else if (key === '+' || key === '=') {
      this.setZoom(this.zoom - 1);
    } else if (key === '-') {
      this.setZoom(this.zoom + 1);
    } else {
      handled = false;
    }
    if (handled) {
      event.preventDefault();
      event.stopPropagation();
    }
  }

  handleKeyUp(event) {
    if (this.swallowKeyUp && event.key === this.swallowKeyUp) {
      this.swallowKeyUp = null;
      event.preventDefault();
      event.stopPropagation();
    }
  }

  composeText() {
    const lines = this.lines.map(line => ({ ...line }));
    const timed = lines.filter(line => line.time !== null).length;
    if (!timed) {
      return { text: lines.map(line => line.text).join('\n'), filled: 0, timed: false };
    }
    let filled = 0;
    const length = this.songLength();
    for (let index = 0; index < lines.length; index++) {
      if (lines[index].time !== null) {
        continue;
      }
      let end = index;
      while (end < lines.length && lines[end].time === null) {
        end++;
      }
      const before = index > 0 ? lines[index - 1].time : null;
      const after = end < lines.length ? lines[end].time : null;
      const count = end - index;
      for (let k = 0; k < count; k++) {
        let time;
        if (before !== null && after !== null) {
          time = before + (after - before) * (k + 1) / (count + 1);
        } else if (after !== null) {
          time = after * (k + 1) / (count + 1);
        } else {
          time = Math.min(length, before + 2.5 * (k + 1));
        }
        lines[index + k].time = time;
        filled++;
      }
      index = end - 1;
    }
    return {
      text: lines.map(line => `${lrcTag(line.time)}${line.text}`).join('\n'),
      filled,
      timed: true
    };
  }

  async shareToLrclib() {
    if (this.networkBlocked()) {
      return;
    }
    if (this.step === 'words') {
      this.syncLinesFromWords();
      this.syncFooter();
    }
    if (!this.lines.length || this.timedCount() !== this.lines.length) {
      this.setStatus('Time every line before sharing. LRCLIB only gets timings you tapped yourself, never guessed ones.', 'warn');
      return;
    }
    if (this.step !== 'timing') {
      this.showStep('timing');
    }
    this.shareBtn.disabled = true;
    const duration = await this.waitForDuration();
    this.shareBtn.disabled = false;
    if (this.destroyed || this.step !== 'timing') {
      return;
    }
    if (!duration || !this.player.source) {
      this.setStatus('Load the recording you timed against first (offline file, audio file or YouTube), so LRCLIB gets its exact length.', 'warn');
      return;
    }
    this.pause();
    this.shareBtn.disabled = true;
    try {
      const module = await import('/lrclib/publish.js');
      await module.open(this.app, {
        song: this.song,
        lines: this.lines.map(line => ({ text: line.text, time: line.time })).sort((a, b) => a.time - b.time),
        duration,
        source: this.player.source,
        fileName: this.player.fileName,
        videoId: this.player.source === 'youtube' ? this.song.videoId : ''
      });
    } catch (error) {
      console.error('LRCLIB sharing failed to load:', error);
      this.app.showNotification('Sharing to LRCLIB could not load. Check your connection and try again.', 'error');
    } finally {
      this.shareBtn.disabled = false;
    }
  }

  async waitForDuration() {
    const started = Date.now();
    while (!this.destroyed && !this.duration() && (this.player.source || Date.now() - started < 2000) && Date.now() - started < 15000) {
      this.setStatus('Loading the recording you timed against…');
      await new Promise(resolve => setTimeout(resolve, 200));
    }
    if (!this.destroyed) {
      this.syncFooter();
    }
    return this.duration();
  }

  async save() {
    if (this.step === 'words') {
      this.syncLinesFromWords();
    }
    const { text, filled, timed } = this.composeText();
    const song = this.app.songLibrary.find(item => item.id === this.song.id) || this.song;
    this.saveBtn.disabled = true;
    try {
      await this.app.updateSongDetails(song.id, song.name, song.author, song.videoId, text);
      this.dirty = false;
      this.options.onSaved?.(text);
      const note = filled ? ` ${filled} line${filled === 1 ? ' had' : 's had'} no time, so ${filled === 1 ? 'it was' : 'they were'} placed between ${filled === 1 ? 'its' : 'their'} neighbours.` : '';
      this.app.showNotification(text ? `${timed ? 'Timed lyrics' : 'Lyrics'} saved.${note}` : 'Lyrics removed.', 'success');
      this.dialog.close();
    } catch (error) {
      console.error('Saving lyrics failed:', error);
      this.saveBtn.disabled = false;
      this.app.showNotification('Could not save the lyrics. Please try again.', 'error');
    }
  }

  destroy(closed = false) {
    if (this.destroyed) {
      return;
    }
    this.destroyed = true;
    cancelAnimationFrame(this.frame);
    document.removeEventListener('keydown', this.handleKey, true);
    document.removeEventListener('keyup', this.handleKeyUp, true);
    window.removeEventListener('resize', this.handleResize);
    this.releaseMedia();
    if (!closed) {
      this.dialog.overlay.remove();
    }
    if (editor === this) {
      editor = null;
    }
  }
}
