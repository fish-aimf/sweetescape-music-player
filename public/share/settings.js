import { state, isPlain, decode, note, chips, modal, fail, readFailure, run, showLink } from './common.js';

const FORMAT = 1;

const MAX_IMAGE = 12 * 1024 * 1024;

const DEVICE_KEYS = new Set([ 'listeningTime', 'offlineFolder', 'downloadFolder', 'backgroundBlob', 'discordRPC' ]);

const LOCAL_KEYS = [ 'controlBarVisible', 'controlsLayout', 'disguiseCustomUrl', 'faviconDisguise', 'lyricsStageMode', 'playlistSidebarMode', 'playlistSidebarSides' ];

const KEYBIND_ROWS = [ 'keybindsV2', 'keybinds' ];

const THEME_KEY = /^(themeMode|custom[A-Z]\w*|surfaceStyle|glass(Tint|Blur|Sat)|background(Kind|Gradient|Fit|Dim|Blur|AlbumArt)|albumArt(Blur|Sat)|visualizerColor(Mode)?)$/;

const WORD = /^[\w-]{0,40}$/;

const HEX = /^#[0-9a-f]{3,8}$/i;

const COLOR = /^(#[0-9a-f]{3,8}|rgba?\([\d\s.,%]{1,60}\))$/i;

const THEME_COLORS = [ 'primary', 'background', 'secondary', 'textPrimary', 'textSecondary', 'hover', 'border', 'accent', 'buttonText', 'shadowHex', 'error', 'errorHover', 'youtubeRed' ];

const CUSTOM_DEFAULTS = {
  primary: [ 'customPrimary', '#3b82f6' ],
  background: [ 'customBackground', '#1e293b' ],
  secondary: [ 'customSecondary', '#334155' ],
  textPrimary: [ 'customTextPrimary', '#e2e8f0' ],
  textSecondary: [ 'customTextSecondary', '#94a3b8' ],
  hover: [ 'customHover', '#2563eb' ],
  border: [ 'customBorder', '#475569' ],
  accent: [ 'customAccent', '#3b82f6' ],
  buttonText: [ 'customButtonText', '#ffffff' ],
  shadow: [ 'customShadow', 'rgba(0, 0, 0, 0.1)' ],
  error: [ 'customError', '#dc3545' ],
  errorHover: [ 'customErrorHover', '#c82333' ],
  youtubeRed: [ 'customYoutubeRed', '#FF0000' ]
};

const KIND = Object.fromEntries([ [ 'boolean', 'allowDuplicates autoplay confirmLeave explorerFit isLooping isPlaylistLooping libraryReverseOrder librarySortAlphabetically listeningStatsEnabled visualizerEnabled backgroundAlbumArt advertisementEnabled' ], [ 'number', 'volume playbackSpeed recentlyPlayedLimit visualizerGain glassTint glassBlur glassSat backgroundDim backgroundBlur albumArtBlur albumArtSat' ], [ 'object', 'batterySaver dataSaver toolbarLayout searchHistory' ], [ 'array', 'sectionOrder' ] ].flatMap(([kind, keys]) => keys.split(' ').map(key => [ key, kind ])));

const GROUPS = [ [ 'Theme', 'fa-palette', /^(themeMode|savedThemes|custom[A-Z])/ ], [ 'Appearance', 'fa-image', /^(surfaceStyle|glass|background|albumArt)/ ], [ 'Visualizer', 'fa-wave-square', /^visualizer/ ], [ 'Playback', 'fa-play', /^(volume|playbackSpeed|isLooping|isPlaylistLooping|autoplay|allowDuplicates)$/ ], [ 'Home & library', 'fa-house', /DisplayLimit$|^(recentlyPlayedLimit|sectionOrder|librarySortAlphabetically|libraryReverseOrder|explorerFit)$/ ], [ 'Layout', 'fa-table-columns', /^(toolbarLayout|controlBarVisible|controlsLayout|playlistSidebar|lyricsStageMode)/ ], [ 'Battery & data saver', 'fa-battery-half', /^(batterySaver|dataSaver)$/ ], [ 'Privacy', 'fa-user-shield', /^(confirmLeave|searchHistory|listeningStatsEnabled|faviconDisguise|disguiseCustomUrl|advertisementEnabled)$/ ] ];

export function start(player, { kind = 'settings', code = null } = {}) {
  const scope = kind === 'theme' ? 'theme' : 'settings';
  return run(player, () => code === null ? share(player, scope) : receive(player, scope, code));
}

function inScope(scope, key) {
  return scope === 'settings' || THEME_KEY.test(key);
}

function cssSafe(text) {
  const plain = text.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\\([0-9a-f]{1,6})\s?/gi, (_, hex) => String.fromCodePoint(Math.min(parseInt(hex, 16), 1114111) || 65533)).replace(/\\(.)/g, '$1');
  return !/\b(url|src|image(-set)?|element)\s*\(|@import|expression\s*\(|javascript:|[<>"]/i.test(plain);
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

function sanitize(player, scope, payload) {
  if (!isPlain(payload) || payload.v !== FORMAT || !isPlain(payload.s)) {
    return null;
  }
  const settings = new Map();
  Object.entries(payload.s).slice(0, 500).forEach(([key, value]) => {
    const clean = inScope(scope, key) ? cleanSetting(player, key, value) : undefined;
    if (clean !== undefined) {
      settings.set(key, clean);
    }
  });
  const local = new Map();
  let keybinds = null;
  if (scope === 'settings') {
    if (isPlain(payload.l)) {
      LOCAL_KEYS.forEach(key => {
        const clean = cleanLocal(player, key, payload.l[key]);
        if (clean !== undefined) {
          local.set(key, clean);
        }
      });
    }
    keybinds = payload.k === undefined ? null : cleanKeybinds(payload.k);
  }
  if (keybinds === undefined || !settings.size && !local.size && !keybinds) {
    return null;
  }
  return {
    settings,
    local,
    keybinds
  };
}

async function collect(player, scope) {
  const [rows, userRows] = await Promise.all([ player._getAllStoreRows('settings'), player._getAllStoreRows('userSettings') ]);
  const s = {};
  rows.forEach(row => {
    if (row && typeof row.name === 'string' && Object.hasOwn(row, 'value') && inScope(scope, row.name)) {
      const clean = cleanSetting(player, row.name, row.value);
      if (clean !== undefined) {
        s[row.name] = clean;
      }
    }
  });
  const payload = {
    v: FORMAT,
    s
  };
  if (scope === 'theme') {
    return payload;
  }
  const l = {};
  LOCAL_KEYS.forEach(key => {
    const clean = cleanLocal(player, key, localStorage.getItem(key));
    if (clean !== undefined) {
      l[key] = clean;
    }
  });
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
  return chips([ ...found ]);
}

async function share(player, scope) {
  if (!player.db) {
    fail(player, 'Settings are not available right now. Reload the page and try again.');
    return;
  }
  const payload = await collect(player, scope);
  const keys = [ ...Object.keys(payload.s), ...Object.keys(payload.l || {}) ];
  const theme = scope === 'theme';
  await showLink(player, {
    kind: scope,
    data: payload,
    title: theme ? 'Share theme' : 'Share settings',
    icon: theme ? 'fa-palette' : 'fa-share-nodes',
    shareTitle: theme ? 'SweetEscape theme' : 'SweetEscape settings',
    intro: theme ? 'Anyone who opens this link can preview your colours, background and glass style, then keep them.' : 'Open this link on another device to give it the same settings.',
    before: [ keys.length || payload.k ? groupsOf(keys, Boolean(payload.k)) : note(theme ? 'Your look is still the default, so the link resets the other device to it.' : 'Everything here is still on its default, so the link resets the other device to the defaults.') ],
    after: [ theme ? null : note('Songs, playlists, history and linked folders stay on this device.'), payload.s.backgroundKind === 'image' ? note('Your background picture is not in the link. The other device will be asked to choose one.') : null ]
  });
}

function preview(player, settings) {
  const root = document.documentElement;
  const saved = {
    style: root.getAttribute('style'),
    theme: root.getAttribute('data-theme'),
    appearance: {
      ...player.appearance
    }
  };
  const mode = settings.get('themeMode') || 'dark';
  if (mode === 'custom') {
    player.applyCustomColors(Object.fromEntries(Object.entries(CUSTOM_DEFAULTS).map(([name, [key, fallback]]) => [ name, settings.get(key) || fallback ])));
  }
  root.setAttribute('data-theme', mode);
  const appearance = player.getAppearanceDefaults();
  Object.keys(appearance).forEach(key => {
    if (settings.has(key)) {
      appearance[key] = settings.get(key);
    }
  });
  if (appearance.backgroundKind === 'image' && !player.backgroundObjectUrl) {
    appearance.backgroundKind = 'none';
  }
  player.appearance = appearance;
  player.applyAppearance();
  return () => {
    player.appearance = saved.appearance;
    if (saved.style === null) {
      root.removeAttribute('style');
    } else {
      root.setAttribute('style', saved.style);
    }
    root.setAttribute('data-theme', saved.theme || 'dark');
    player.applyAppearance();
  };
}

async function receive(player, scope, code) {
  if (!player.db) {
    fail(player, 'Settings cannot be saved in this browser, so the link was not applied.');
    return;
  }
  const theme = scope === 'theme';
  const payload = await decode(code);
  const data = sanitize(player, scope, payload);
  if (!data) {
    readFailure(player, payload, FORMAT, theme ? 'theme' : 'settings');
    return;
  }
  const restore = theme ? preview(player, data.settings) : null;
  let applying = false;
  const view = modal({
    title: theme ? 'Use this theme?' : 'Apply shared settings?',
    icon: theme ? 'fa-palette' : 'fa-sliders',
    onClose: () => applying || restore?.()
  });
  view.overlay.classList.toggle('share-preview', theme);
  view.body.append(note(theme ? 'You are looking at a preview of a shared theme:' : 'This link carries settings from another device:'), groupsOf([ ...data.settings.keys(), ...data.local.keys() ], Boolean(data.keybinds)), note(theme ? 'Keep it to replace your colours, background and glass style. Your other settings stay as they are. SweetEscape reloads to apply it.' : 'They replace the settings on this device. Your songs, playlists, history and linked folders are not touched. SweetEscape reloads to apply them.'));
  const applyBtn = UI.button(theme ? 'Keep theme' : 'Apply settings', {
    variant: 'primary',
    icon: 'fa-check',
    onClick: async () => {
      applying = true;
      view.close();
      state.busy = true;
      const background = data.settings.get('backgroundKind') === 'image' ? await chooseBackground(player) : {};
      if (!background) {
        state.busy = false;
        restore?.();
        return;
      }
      try {
        await write(player, scope, data, background);
      } catch (error) {
        console.error('Could not apply shared settings:', error);
        restore?.();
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
    error.classList.add('share-error');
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
    view.body.append(note('This look uses a custom background picture. Pictures are not part of the link, so choose one from this device.'), error, input);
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

function write(player, scope, data, background) {
  const settings = new Map(data.settings);
  if (background.none) {
    settings.set('backgroundKind', 'none');
  }
  const full = scope === 'settings';
  return new Promise((resolve, reject) => {
    const tx = player.db.transaction(full ? [ 'settings', 'userSettings' ] : [ 'settings' ], 'readwrite');
    const store = tx.objectStore('settings');
    const existing = store.getAll();
    existing.onsuccess = () => {
      const rows = new Map(existing.result.map(row => [ row.name, row ]));
      if (full && !settings.has('searchHistory') && rows.has('searchHistory')) {
        settings.set('searchHistory', {
          enabled: true
        });
      }
      rows.forEach((row, name) => {
        if (!settings.has(name) && Object.hasOwn(row, 'value') && !DEVICE_KEYS.has(name) && inScope(scope, name)) {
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
    if (full) {
      const users = tx.objectStore('userSettings');
      KEYBIND_ROWS.forEach(category => users.delete(category));
      if (data.keybinds) {
        users.put({
          category: 'keybindsV2',
          settings: data.keybinds
        });
      }
    }
    tx.oncomplete = () => {
      if (full) {
        LOCAL_KEYS.forEach(key => data.local.has(key) ? localStorage.setItem(key, data.local.get(key)) : localStorage.removeItem(key));
      }
      player._restoringBackup = true;
      player._reloadingForUpdate = true;
      location.reload();
      resolve();
    };
    tx.onabort = () => reject(tx.error || new Error('Transaction aborted'));
  });
}
