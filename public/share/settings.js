const BASE = new URL('./', import.meta.url);

const FORMAT = 1;

const MAX_CODE = 32768;

const MAX_BYTES = 262144;

const MAX_IMAGE = 12 * 1024 * 1024;

const DEVICE_KEYS = new Set([ 'listeningTime', 'offlineFolder', 'downloadFolder', 'backgroundBlob', 'discordRPC' ]);

const LOCAL_KEYS = [ 'controlBarVisible', 'controlsLayout', 'disguiseCustomUrl', 'faviconDisguise', 'lyricsStageMode', 'playlistSidebarMode', 'playlistSidebarSides' ];

const KEYBIND_ROWS = [ 'keybindsV2', 'keybinds' ];

const WORD = /^[\w-]{0,40}$/;

const HEX = /^#[0-9a-f]{3,8}$/i;

const COLOR = /^(#[0-9a-f]{3,8}|rgba?\([\d\s.,%]{1,60}\))$/i;

const THEME_COLORS = [ 'primary', 'background', 'secondary', 'textPrimary', 'textSecondary', 'hover', 'border', 'accent', 'buttonText', 'shadowHex', 'error', 'errorHover', 'youtubeRed' ];

const KIND = Object.fromEntries([ [ 'boolean', 'allowDuplicates autoplay confirmLeave explorerFit isLooping isPlaylistLooping libraryReverseOrder librarySortAlphabetically listeningStatsEnabled visualizerEnabled backgroundAlbumArt advertisementEnabled' ], [ 'number', 'volume playbackSpeed recentlyPlayedLimit visualizerGain glassTint glassBlur glassSat backgroundDim backgroundBlur albumArtBlur albumArtSat' ], [ 'object', 'batterySaver dataSaver toolbarLayout searchHistory' ], [ 'array', 'sectionOrder' ] ].flatMap(([kind, keys]) => keys.split(' ').map(key => [ key, kind ])));

const GROUPS = [ [ 'Theme', 'fa-palette', /^(themeMode|savedThemes|custom[A-Z])/ ], [ 'Appearance', 'fa-image', /^(surfaceStyle|glass|background|albumArt)/ ], [ 'Visualizer', 'fa-wave-square', /^visualizer/ ], [ 'Playback', 'fa-play', /^(volume|playbackSpeed|isLooping|isPlaylistLooping|autoplay|allowDuplicates)$/ ], [ 'Home & library', 'fa-house', /DisplayLimit$|^(recentlyPlayedLimit|sectionOrder|librarySortAlphabetically|libraryReverseOrder|explorerFit)$/ ], [ 'Layout', 'fa-table-columns', /^(toolbarLayout|controlBarVisible|controlsLayout|playlistSidebar|lyricsStageMode)/ ], [ 'Battery & data saver', 'fa-battery-half', /^(batterySaver|dataSaver)$/ ], [ 'Privacy', 'fa-user-shield', /^(confirmLeave|searchHistory|listeningStatsEnabled|faviconDisguise|disguiseCustomUrl|advertisementEnabled)$/ ] ];

let busy = false;

export async function start(player, { code = null } = {}) {
  if (busy) {
    return;
  }
  busy = true;
  try {
    await loadStyles();
    await (code === null ? share(player) : receive(player, code));
  } catch (error) {
    busy = false;
    throw error;
  }
}

function loadStyles() {
  if (document.querySelector('link[data-settings-share]')) {
    return Promise.resolve();
  }
  return new Promise((resolve, reject) => {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = new URL('settings.css', BASE).href;
    link.dataset.settingsShare = '';
    link.onload = resolve;
    link.onerror = () => {
      link.remove();
      reject(new Error('settings.css failed to load'));
    };
    document.head.appendChild(link);
  });
}

function supported() {
  return typeof CompressionStream === 'function' && typeof DecompressionStream === 'function';
}

async function encode(data) {
  const stream = new Blob([ JSON.stringify(data) ]).stream().pipeThrough(new CompressionStream('deflate-raw'));
  const bytes = new Uint8Array(await new Response(stream).arrayBuffer());
  let binary = '';
  for (let i = 0; i < bytes.length; i += 32768) {
    binary += String.fromCharCode(...bytes.subarray(i, i + 32768));
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

async function decode(code) {
  const binary = atob(code.replace(/-/g, '+').replace(/_/g, '/'));
  const bytes = Uint8Array.from(binary, char => char.charCodeAt(0));
  const reader = new Blob([ bytes ]).stream().pipeThrough(new DecompressionStream('deflate-raw')).getReader();
  const chunks = [];
  let size = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) {
      break;
    }
    size += value.length;
    if (size > MAX_BYTES) {
      reader.cancel();
      throw new Error('Settings link is too large');
    }
    chunks.push(value);
  }
  return JSON.parse(await new Blob(chunks).text());
}

function cssSafe(text) {
  const plain = text.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\\([0-9a-f]{1,6})\s?/gi, (_, hex) => String.fromCodePoint(Math.min(parseInt(hex, 16), 1114111) || 65533)).replace(/\\(.)/g, '$1');
  return !/\b(url|src|image(-set)?|element)\s*\(|@import|expression\s*\(|javascript:|[<>"]/i.test(plain);
}

function isPlain(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value) && [ Object.prototype, null ].includes(Object.getPrototypeOf(value));
}

function cleanTree(value, depth = 0) {
  if (typeof value === 'boolean' || value === null) {
    return true;
  }
  if (typeof value === 'number') {
    return Number.isFinite(value);
  }
  if (typeof value === 'string') {
    return WORD.test(value);
  }
  if (depth > 4) {
    return false;
  }
  if (Array.isArray(value)) {
    return value.length <= 200 && value.every(item => cleanTree(item, depth + 1));
  }
  if (isPlain(value)) {
    const entries = Object.entries(value);
    return entries.length <= 200 && entries.every(([key, item]) => WORD.test(key) && cleanTree(item, depth + 1));
  }
  return false;
}

function cleanThemes(raw) {
  let themes;
  try {
    themes = JSON.parse(raw);
  } catch {
    return undefined;
  }
  if (!Array.isArray(themes)) {
    return undefined;
  }
  const seen = new Set();
  const kept = themes.slice(0, 100).filter(isPlain).map((theme, index) => {
    const data = isPlain(theme.data) ? theme.data : {};
    const colors = Object.fromEntries(THEME_COLORS.filter(key => typeof data[key] === 'string' && HEX.test(data[key])).map(key => [ key, data[key] ]));
    const opacity = Number(data.shadowOpacity);
    if (Number.isFinite(opacity) && opacity >= 0 && opacity <= 1) {
      colors.shadowOpacity = String(opacity);
    }
    const savedAt = Number.isFinite(theme.savedAt) ? theme.savedAt : Date.now() - index;
    let id = typeof theme.id === 'string' && /^st_\d{1,16}$/.test(theme.id) ? theme.id : `st_${savedAt}`;
    while (seen.has(id)) {
      id += '1';
    }
    seen.add(id);
    return {
      id,
      name: typeof theme.name === 'string' && theme.name.trim() ? theme.name.trim().slice(0, 60) : 'Shared theme',
      data: colors,
      savedAt
    };
  });
  return JSON.stringify(kept);
}

function cleanSetting(player, key, value) {
  if (DEVICE_KEYS.has(key) || !/^[A-Za-z][\w]{0,63}$/.test(key)) {
    return undefined;
  }
  if (key === 'savedThemes') {
    return typeof value === 'string' ? cleanThemes(value) : undefined;
  }
  if (key === 'searchHistory') {
    return isPlain(value) ? {
      enabled: value.enabled !== false
    } : undefined;
  }
  if (/^custom[A-Z]/.test(key)) {
    return typeof value === 'string' && COLOR.test(value) && cssSafe(value) ? value : undefined;
  }
  if (key === 'visualizerColor') {
    return typeof value === 'string' && HEX.test(value) ? value : undefined;
  }
  if (key === 'backgroundGradient') {
    return value === '' || player.getBackgroundGradients().some(item => item.css === value) ? value : undefined;
  }
  const kind = Array.isArray(value) ? 'array' : value === null ? 'null' : typeof value;
  const expected = KIND[key] || (/DisplayLimit$/.test(key) ? 'number' : null);
  if (expected ? kind !== expected : kind === 'object' || kind === 'array') {
    return undefined;
  }
  return cleanTree(value) ? value : undefined;
}

function cleanLocal(player, key, value) {
  if (typeof value !== 'string') {
    return undefined;
  }
  if (key === 'disguiseCustomUrl') {
    const url = value.length <= 2048 && player.normalizeEmbedUrl(value);
    return url && /^https?:/i.test(url) && cssSafe(url) ? url : undefined;
  }
  if (key === 'playlistSidebarSides') {
    try {
      const sides = JSON.parse(value);
      return JSON.stringify(Object.fromEntries([ 'overlay', 'expanded' ].filter(mode => [ 'left', 'right' ].includes(sides?.[mode])).map(mode => [ mode, sides[mode] ])));
    } catch {
      return undefined;
    }
  }
  return value && WORD.test(value) ? value : undefined;
}

function cleanKeybinds(raw) {
  if (!isPlain(raw) || !isPlain(raw.binds)) {
    return undefined;
  }
  const keys = list => Array.isArray(list) ? list.filter(bind => typeof bind === 'string' && /^[\w+ ]{1,80}$/.test(bind)).slice(0, 8) : [];
  const binds = Object.fromEntries(Object.entries(raw.binds).filter(([id, list]) => WORD.test(id) && Array.isArray(list)).slice(0, 300).map(([id, list]) => [ id, keys(list) ]));
  const values = Array.isArray(raw.values) ? raw.values.filter(item => isPlain(item) && typeof item.type === 'string' && WORD.test(item.type) && (typeof item.value === 'number' && Number.isFinite(item.value) || typeof item.value === 'string' && WORD.test(item.value))).slice(0, 100).map(item => ({
    type: item.type,
    value: item.value,
    keys: keys(item.keys)
  })) : undefined;
  return values ? {
    binds,
    values
  } : {
    binds
  };
}

function sanitize(player, payload) {
  if (!isPlain(payload) || !isPlain(payload.s)) {
    return null;
  }
  const settings = new Map();
  Object.entries(payload.s).slice(0, 500).forEach(([key, value]) => {
    const clean = cleanSetting(player, key, value);
    if (clean !== undefined) {
      settings.set(key, clean);
    }
  });
  const local = new Map();
  if (isPlain(payload.l)) {
    LOCAL_KEYS.forEach(key => {
      const clean = cleanLocal(player, key, payload.l[key]);
      if (clean !== undefined) {
        local.set(key, clean);
      }
    });
  }
  const keybinds = payload.k === undefined ? null : cleanKeybinds(payload.k);
  if (keybinds === undefined || !settings.size && !local.size && !keybinds) {
    return null;
  }
  return {
    settings,
    local,
    keybinds
  };
}

async function collect(player) {
  const [rows, userRows] = await Promise.all([ player._getAllStoreRows('settings'), player._getAllStoreRows('userSettings') ]);
  const s = {};
  rows.forEach(row => {
    if (row && typeof row.name === 'string' && Object.hasOwn(row, 'value')) {
      const clean = cleanSetting(player, row.name, row.value);
      if (clean !== undefined) {
        s[row.name] = clean;
      }
    }
  });
  const l = {};
  LOCAL_KEYS.forEach(key => {
    const clean = cleanLocal(player, key, localStorage.getItem(key));
    if (clean !== undefined) {
      l[key] = clean;
    }
  });
  const payload = {
    v: FORMAT,
    s
  };
  if (Object.keys(l).length) {
    payload.l = l;
  }
  if (userRows.some(row => KEYBIND_ROWS.includes(row?.category))) {
    payload.k = cleanKeybinds({
      binds: player.keybinds,
      values: player.valueKeybinds
    });
  }
  return payload;
}

function groupsOf(keys, hasKeybinds) {
  const found = new Map();
  keys.forEach(key => {
    const group = GROUPS.find(([, , test]) => test.test(key)) || [ 'Other preferences', 'fa-sliders' ];
    found.set(group[0], group[1]);
  });
  if (hasKeybinds) {
    found.set('Keyboard shortcuts', 'fa-keyboard');
  }
  return found;
}

function chips(found) {
  const wrap = UI.el('div', 'settings-share__chips');
  found.forEach((icon, label) => {
    const chip = UI.el('span', 'ui-chip', UI.icon(icon));
    chip.append(` ${label}`);
    wrap.append(chip);
  });
  return wrap;
}

function note(text) {
  return UI.el('p', 'settings-share__note', text);
}

function dialog(options) {
  return UI.modal({
    size: 'sm',
    bodyClassName: 'ui-modal__body--stack',
    ...options,
    onClose: () => {
      busy = false;
      options.onClose?.();
    }
  });
}

function fail(player, message) {
  busy = false;
  player.showNotification(message, 'error');
}

async function share(player) {
  if (!supported()) {
    fail(player, 'This browser cannot make settings links. Update it and try again.');
    return;
  }
  if (!player.db) {
    fail(player, 'Settings are not available right now. Reload the page and try again.');
    return;
  }
  const payload = await collect(player);
  const url = `${location.origin}/share/settings/${await encode(payload)}`;
  const keys = [ ...Object.keys(payload.s), ...Object.keys(payload.l || {}) ];
  const view = dialog({
    title: 'Share settings',
    icon: 'fa-share-nodes'
  });
  const field = UI.el('input', 'ui-input settings-share__link');
  field.type = 'text';
  field.readOnly = true;
  field.value = url;
  field.setAttribute('aria-label', 'Settings link');
  field.addEventListener('focus', () => field.select());
  view.body.append(note('Open this link on another device to give it the same settings.'));
  if (keys.length || payload.k) {
    view.body.append(chips(groupsOf(keys, Boolean(payload.k))));
  } else {
    view.body.append(note('Everything here is still on its default, so the link resets the other device to the defaults.'));
  }
  view.body.append(field, note('Songs, playlists, history and linked folders stay on this device.'));
  if (payload.s.backgroundKind === 'image') {
    view.body.append(note('Your background picture is not in the link. The other device will be asked to choose one.'));
  }
  const copyBtn = UI.button('Copy link', {
    variant: 'primary',
    icon: 'fa-copy',
    onClick: async () => {
      try {
        await navigator.clipboard.writeText(url);
      } catch {
        field.focus();
        field.select();
        if (!document.execCommand('copy')) {
          player.showNotification('Copy the link from the box above.', 'info');
          return;
        }
      }
      copyBtn.innerHTML = `${UI.icon('fa-check')} Copied`;
    }
  });
  const data = {
    title: 'SweetEscape settings',
    url
  };
  if (navigator.share && navigator.canShare?.(data)) {
    view.addFooter(UI.button('Share', {
      variant: 'ghost',
      icon: 'fa-share-nodes',
      onClick: () => navigator.share(data).catch(error => error.name === 'AbortError' || player.showNotification('Could not open the share sheet.', 'error'))
    }));
  }
  view.addFooter(copyBtn);
  view.open();
  copyBtn.focus();
}

async function receive(player, code) {
  if (!supported()) {
    fail(player, 'This browser cannot read settings links. Update it and try again.');
    return;
  }
  if (!player.db) {
    fail(player, 'Settings cannot be saved in this browser, so the link was not applied.');
    return;
  }
  let payload = null;
  if (code && code.length <= MAX_CODE && /^[\w-]+$/.test(code)) {
    try {
      payload = await decode(code);
    } catch {}
  }
  if (isPlain(payload) && Number.isInteger(payload.v) && payload.v > FORMAT) {
    fail(player, 'This settings link was made by a newer version of SweetEscape. Reload the page to update, then open the link again.');
    return;
  }
  const data = payload?.v === FORMAT ? sanitize(player, payload) : null;
  if (!data) {
    fail(player, 'This settings link is broken or incomplete. Ask for a new link and make sure it was copied in full.');
    return;
  }
  const keys = [ ...data.settings.keys(), ...data.local.keys() ];
  const view = dialog({
    title: 'Apply shared settings?',
    icon: 'fa-sliders'
  });
  view.body.append(note('This link carries settings from another device:'), chips(groupsOf(keys, Boolean(data.keybinds))), note('They replace the settings on this device. Your songs, playlists, history and linked folders are not touched. SweetEscape reloads to apply them.'));
  const applyBtn = UI.button('Apply settings', {
    variant: 'primary',
    icon: 'fa-check',
    onClick: async () => {
      view.close();
      busy = true;
      const background = data.settings.get('backgroundKind') === 'image' ? await chooseBackground(player) : {};
      if (!background) {
        busy = false;
        return;
      }
      try {
        await write(player, data, background);
      } catch (error) {
        console.error('Could not apply shared settings:', error);
        fail(player, 'Could not save the shared settings. Nothing was changed.');
      }
    }
  });
  view.addFooter(UI.button('Cancel', {
    variant: 'ghost',
    onClick: view.close
  }), applyBtn);
  view.open();
  applyBtn.focus();
}

async function chooseBackground(player) {
  const current = await player.getSetting('backgroundBlob');
  const hasCurrent = current instanceof Blob;
  return new Promise(resolve => {
    let picked = null;
    const view = UI.modal({
      title: 'Choose a background picture',
      icon: 'fa-image',
      size: 'sm',
      bodyClassName: 'ui-modal__body--stack',
      onClose: () => resolve(picked)
    });
    const finish = choice => {
      picked = choice;
      view.close();
    };
    const error = note('');
    error.classList.add('settings-share__error');
    error.hidden = true;
    const input = UI.el('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.hidden = true;
    input.addEventListener('change', () => {
      const file = input.files?.[0];
      input.value = '';
      if (!file) {
        return;
      }
      const problem = !file.type.startsWith('image/') ? 'That file is not an image. Choose a picture.' : file.size > MAX_IMAGE ? 'That picture is larger than 12 MB. Choose a smaller one.' : '';
      error.textContent = problem;
      error.hidden = !problem;
      if (!problem) {
        finish({
          blob: file
        });
      }
    });
    view.body.append(note('These settings use a custom background picture. Pictures are not part of the link, so choose one from this device.'), error, input);
    view.addFooter(UI.button('No picture', {
      variant: 'ghost',
      onClick: () => finish({
        none: true
      })
    }));
    if (hasCurrent) {
      view.addFooter(UI.button('Keep current', {
        variant: 'ghost',
        onClick: () => finish({})
      }));
    }
    const chooseBtn = UI.button('Choose picture', {
      variant: 'primary',
      icon: 'fa-folder-open',
      onClick: () => input.click()
    });
    view.addFooter(chooseBtn);
    view.open();
    chooseBtn.focus();
  });
}

function write(player, data, background) {
  const settings = new Map(data.settings);
  if (background.none) {
    settings.set('backgroundKind', 'none');
  }
  return new Promise((resolve, reject) => {
    const tx = player.db.transaction([ 'settings', 'userSettings' ], 'readwrite');
    const store = tx.objectStore('settings');
    const users = tx.objectStore('userSettings');
    const existing = store.getAll();
    existing.onsuccess = () => {
      const rows = new Map(existing.result.map(row => [ row.name, row ]));
      if (!settings.has('searchHistory') && rows.has('searchHistory')) {
        settings.set('searchHistory', {
          enabled: true
        });
      }
      rows.forEach((row, name) => {
        if (!settings.has(name) && Object.hasOwn(row, 'value') && !DEVICE_KEYS.has(name)) {
          store.delete(name);
        }
      });
      settings.forEach((value, name) => {
        const local = rows.get(name)?.value;
        store.put({
          name,
          value: name === 'searchHistory' ? {
            enabled: value.enabled,
            terms: value.enabled && Array.isArray(local?.terms) ? local.terms : []
          } : value
        });
      });
      if (background.blob) {
        store.put({
          name: 'backgroundBlob',
          value: background.blob
        });
      }
    };
    KEYBIND_ROWS.forEach(category => users.delete(category));
    if (data.keybinds) {
      users.put({
        category: 'keybindsV2',
        settings: data.keybinds
      });
    }
    tx.oncomplete = () => {
      LOCAL_KEYS.forEach(key => data.local.has(key) ? localStorage.setItem(key, data.local.get(key)) : localStorage.removeItem(key));
      player._restoringBackup = true;
      player._reloadingForUpdate = true;
      location.reload();
      resolve();
    };
    tx.onabort = () => reject(tx.error || new Error('Transaction aborted'));
  });
}
