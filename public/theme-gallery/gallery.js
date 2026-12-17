const BASE = new URL('./', import.meta.url);

const LIST_URL = `${AdvancedMusicPlayer.SUPABASE_URL}/rest/v1/theme_presets?select=id,name,colors,appearance,background_path,thumb_path&order=sort_order.asc,created_at.desc&limit=200`;

const FILES_URL = `${AdvancedMusicPlayer.SUPABASE_URL}/storage/v1/object/public/theme-presets/`;

const HEX = /^#[0-9a-f]{6}$/i;

const FILE = /^[\w.-]{1,120}$/;

const GRADIENT = /^(linear|radial|conic)-gradient\([#\w\s%,.()-]+\)$/;

const CHOICES = {
  surfaceStyle: [ 'solid', 'glass' ],
  backgroundKind: [ 'none', 'image', 'gradient' ],
  backgroundFit: [ 'cover', 'contain', 'tile' ],
  visualizerColorMode: [ 'primary', 'custom', 'auto' ]
};

const COLORS = {
  primary: [ 'primaryColorPicker', '#3b82f6' ],
  background: [ 'backgroundColorPicker', '#1e293b' ],
  secondary: [ 'secondaryColorPicker', '#334155' ],
  textPrimary: [ 'textPrimaryColorPicker', '#e2e8f0' ],
  textSecondary: [ 'textSecondaryColorPicker', '#94a3b8' ],
  hover: [ 'hoverColorPicker', '#2563eb' ],
  border: [ 'borderColorPicker', '#475569' ],
  accent: [ 'accentColorPicker', '#3b82f6' ],
  buttonText: [ 'buttonTextColorPicker', '#ffffff' ],
  shadowHex: [ 'shadowColorPicker', '#000000' ],
  error: [ 'errorColorPicker', '#dc3545' ],
  errorHover: [ 'errorHoverColorPicker', '#c82333' ],
  youtubeRed: [ 'youtubeRedColorPicker', '#ff0000' ]
};

const BACKGROUND_STEPS = [ [ 2560, 0.86 ], [ 1920, 0.82 ], [ 1600, 0.76 ] ];

const THUMB_STEPS = [ [ 640, 0.8 ], [ 480, 0.7 ] ];

const SONG = '<div class="tg-mock__panel tg-mock__song"><i class="tg-mock__art"></i><span class="tg-mock__lines"><i class="tg-mock__line"></i><i class="tg-mock__line tg-mock__line--sub"></i></span></div>';

const MOCK = document.createElement('template');

MOCK.innerHTML = `<div class="tg-mock" aria-hidden="true"><img class="tg-mock__photo" alt="" loading="lazy" decoding="async"><i class="tg-mock__scrim"></i><div class="tg-mock__app"><div class="tg-mock__side"><i class="tg-mock__line tg-mock__line--title"></i><div class="tg-mock__panel tg-mock__now"><i class="tg-mock__line tg-mock__line--label"></i>${SONG}</div><i class="tg-mock__line tg-mock__line--label"></i>${SONG.repeat(3)}</div><div class="tg-mock__main"><div class="tg-mock__tabs tg-mock__panel"><i></i><i class="tg-mock__tab-on"></i><i></i><i></i></div><div class="tg-mock__tools"><i class="tg-mock__panel tg-mock__search"></i><i class="tg-mock__panel tg-mock__tool"></i><i class="tg-mock__panel tg-mock__tool"></i></div><i class="tg-mock__line tg-mock__line--label"></i><div class="tg-mock__covers">${'<i class="tg-mock__art"></i>'.repeat(6)}</div><i class="tg-mock__line tg-mock__line--label"></i><div class="tg-mock__list">${SONG.repeat(6)}</div></div></div><div class="tg-mock__panel tg-mock__player"><i class="tg-mock__art"></i><span class="tg-mock__lines"><i class="tg-mock__line"></i><i class="tg-mock__line tg-mock__line--sub"></i></span><i class="tg-mock__seek"></i></div></div>`;

let session = null;

export async function start(player) {
  if (session) {
    return;
  }
  await loadStyles();
  session = new Gallery(player);
}

function loadStyles() {
  if (document.querySelector('link[data-theme-gallery]')) {
    return Promise.resolve();
  }
  return new Promise((resolve, reject) => {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = new URL('gallery.css', BASE).href;
    link.dataset.themeGallery = '';
    link.onload = resolve;
    link.onerror = () => {
      link.remove();
      reject(new Error('gallery.css failed to load'));
    };
    document.head.appendChild(link);
  });
}

function cleanAppearance(raw, defaults, hasImage) {
  const source = raw && typeof raw === 'object' ? raw : {};
  const appearance = { ...defaults };
  Object.keys(defaults).forEach(key => {
    const value = source[key];
    if (typeof value === typeof defaults[key] && (typeof value !== 'number' || Number.isFinite(value))) {
      appearance[key] = typeof value === 'number' ? Math.min(300, Math.max(0, value)) : value;
    }
  });
  Object.entries(CHOICES).forEach(([key, allowed]) => {
    if (!allowed.includes(appearance[key])) {
      appearance[key] = defaults[key];
    }
  });
  if (!HEX.test(appearance.visualizerColor)) {
    appearance.visualizerColor = defaults.visualizerColor;
  }
  if (appearance.backgroundGradient.length > 300 || !GRADIENT.test(appearance.backgroundGradient) || /url|image|var|expression/i.test(appearance.backgroundGradient)) {
    appearance.backgroundGradient = '';
  }
  if (appearance.backgroundKind === 'image' && !hasImage || appearance.backgroundKind === 'gradient' && !appearance.backgroundGradient) {
    appearance.backgroundKind = 'none';
  }
  return appearance;
}

function cleanPreset(row, defaults) {
  if (!row || !Number.isSafeInteger(row.id) || typeof row.name !== 'string' || !row.name.trim()) {
    return null;
  }
  const source = row.colors && typeof row.colors === 'object' ? row.colors : {};
  const colors = {};
  Object.entries(COLORS).forEach(([key, [, fallback]]) => {
    colors[key] = HEX.test(source[key]) ? source[key] : fallback;
  });
  const opacity = Number(source.shadowOpacity);
  colors.shadowOpacity = String(Number.isFinite(opacity) ? Math.min(1, Math.max(0, opacity)) : 0.1);
  const path = value => typeof value === 'string' && FILE.test(value.trim()) ? value.trim() : null;
  const background = path(row.background_path);
  return {
    id: row.id,
    name: row.name.trim().slice(0, 60),
    colors,
    appearance: cleanAppearance(row.appearance, defaults, Boolean(background)),
    background,
    thumb: background && (path(row.thumb_path) || background)
  };
}

function liveColors(player, colors) {
  return {
    primary: colors.primary,
    background: colors.background,
    secondary: colors.secondary,
    textPrimary: colors.textPrimary,
    textSecondary: colors.textSecondary,
    hover: colors.hover,
    border: colors.border,
    accent: colors.accent,
    buttonText: colors.buttonText,
    shadow: player.hexToRgba(colors.shadowHex, colors.shadowOpacity),
    error: colors.error,
    errorHover: colors.errorHover,
    youtubeRed: colors.youtubeRed
  };
}

function mock(preset) {
  const node = MOCK.content.firstElementChild.cloneNode(true);
  const { colors, appearance } = preset;
  const style = node.style;
  style.setProperty('--tg-bg', colors.background);
  style.setProperty('--tg-panel', colors.secondary);
  style.setProperty('--tg-text', colors.textPrimary);
  style.setProperty('--tg-muted', colors.textSecondary);
  style.setProperty('--tg-primary', colors.primary);
  style.setProperty('--tg-border', colors.border);
  style.setProperty('--tg-tint', appearance.surfaceStyle === 'glass' ? String(Math.max(appearance.glassTint, 8) / 100) : '1');
  style.setProperty('--tg-dim', String(appearance.backgroundDim / 100));
  if (appearance.backgroundKind === 'gradient') {
    style.setProperty('--tg-gradient', appearance.backgroundGradient);
  }
  const photo = node.querySelector('.tg-mock__photo');
  if (appearance.backgroundKind === 'image') {
    photo.src = FILES_URL + preset.thumb;
  } else {
    photo.nextElementSibling.remove();
    photo.remove();
  }
  return node;
}

function spin(button, label) {
  button.disabled = true;
  button.innerHTML = `${UI.icon('fa-spinner', 'fa-spin')} ${label}`;
}

async function encode(image, steps, limit) {
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  for (const [width, quality] of steps) {
    const scale = Math.min(1, width / image.width);
    canvas.width = Math.round(image.width * scale);
    canvas.height = Math.round(image.height * scale);
    ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/webp', quality));
    if (blob?.type !== 'image/webp') {
      throw new Error('this browser cannot save WebP images');
    }
    if (blob.size <= limit) {
      const bytes = new Uint8Array(await blob.arrayBuffer());
      let binary = '';
      for (let i = 0; i < bytes.length; i += 32768) {
        binary += String.fromCharCode(...bytes.subarray(i, i + 32768));
      }
      return btoa(binary);
    }
  }
  throw new Error('the background photo is too large');
}

class Gallery {
  constructor(player) {
    this.player = player;
    this.controller = new AbortController();
    this.presets = new Map();
    this.busy = false;
    this.admin = false;
    this.publishBtn = null;
    this.view = UI.modal({
      title: 'Premade themes',
      icon: 'fa-swatchbook',
      size: '2xl',
      className: 'tg-gallery',
      onClose: () => this.destroy()
    });
    this.status = UI.el('div', 'tg-status');
    this.grid = UI.el('div', 'tg-grid');
    this.grid.addEventListener('click', event => this.handleClick(event));
    const stack = UI.el('div', 'tg-stack');
    stack.append(UI.el('p', 'tg-note', 'Preview a theme to see your own library in it. Nothing changes until you keep it.'), this.status, this.grid);
    this.view.body.append(stack);
    this.view.open();
    this.load();
  }

  destroy() {
    this.controller.abort();
    this.presets.clear();
    session = null;
  }

  setStatus(text, action = null) {
    this.status.hidden = !text;
    this.status.textContent = text;
    if (action) {
      this.status.append(action);
    }
  }

  async load() {
    const signal = this.controller.signal;
    this.setStatus('Loading themes…');
    this.grid.replaceChildren();
    const admin = localStorage.getItem('accessCode') ? this.player.apiFetch('/api/theme-presets', {
      signal
    }).then(reply => reply.ok ? reply.json() : null).then(data => data?.admin === true).catch(() => false) : Promise.resolve(false);
    try {
      const reply = await fetch(LIST_URL, {
        headers: {
          apikey: AdvancedMusicPlayer.SUPABASE_KEY
        },
        signal
      });
      if (!reply.ok) {
        throw new Error(`HTTP ${reply.status}`);
      }
      const rows = await reply.json();
      const defaults = this.player.getAppearanceDefaults();
      this.render((Array.isArray(rows) ? rows : []).map(row => cleanPreset(row, defaults)).filter(Boolean), await admin);
    } catch (error) {
      if (signal.aborted) {
        return;
      }
      console.warn('Premade themes could not load:', error);
      this.setStatus('Themes could not load. Check your connection and try again.', UI.button('Try again', {
        size: 'sm',
        icon: 'fa-rotate-right',
        onClick: () => this.load()
      }));
    }
  }

  render(presets, admin) {
    this.admin = admin;
    this.presets = new Map(presets.map(preset => [ preset.id, preset ]));
    this.setStatus(presets.length ? '' : 'No premade themes yet. Check back soon.');
    this.grid.replaceChildren(...presets.map(preset => this.card(preset)));
    if (admin && !this.publishBtn) {
      this.publishBtn = UI.button('Publish my current theme', {
        variant: 'primary',
        icon: 'fa-upload',
        onClick: () => this.openPublish()
      });
      this.view.addFooter(this.publishBtn);
    }
  }

  card(preset) {
    const card = UI.el('article', 'tg-card');
    card.dataset.id = String(preset.id);
    const shot = UI.el('div', 'tg-card__shot');
    shot.dataset.action = 'preview';
    shot.append(mock(preset));
    const meta = UI.el('div', 'tg-card__meta');
    const name = UI.el('span', 'tg-card__name');
    name.textContent = preset.name;
    name.title = preset.name;
    const preview = UI.button('Preview', {
      size: 'sm',
      icon: 'fa-eye',
      className: 'tg-card__try'
    });
    preview.dataset.action = 'preview';
    preview.setAttribute('aria-label', `Preview ${preset.name} on your library`);
    meta.append(name, preview);
    if (this.admin) {
      const remove = UI.button('', {
        variant: 'ghost',
        size: 'sm',
        icon: 'fa-trash'
      });
      remove.dataset.action = 'delete';
      remove.title = 'Delete from the gallery';
      remove.setAttribute('aria-label', `Delete ${preset.name} from the gallery`);
      meta.append(remove);
    }
    card.append(shot, meta);
    return card;
  }

  handleClick(event) {
    const target = event.target.closest('[data-action]');
    const card = target?.closest('.tg-card');
    if (!card) {
      return;
    }
    const id = Number(card.dataset.id);
    if (target.dataset.action === 'delete') {
      this.remove(id, target);
    } else {
      this.preview(id, card.querySelector('.tg-card__try'));
    }
  }

  async preview(id, button) {
    const preset = this.presets.get(id);
    if (!preset || this.busy) {
      return;
    }
    this.busy = true;
    const label = button.innerHTML;
    spin(button, 'Loading');
    let blob = null;
    try {
      if (preset.appearance.backgroundKind === 'image') {
        const reply = await fetch(FILES_URL + preset.background, {
          signal: this.controller.signal
        });
        if (!reply.ok) {
          throw new Error(`HTTP ${reply.status}`);
        }
        blob = await reply.blob();
      }
    } catch (error) {
      if (!this.controller.signal.aborted) {
        console.warn('Theme background could not load:', error);
        this.player.showNotification('This theme’s background could not load. Try again.', 'error');
      }
      return;
    } finally {
      this.busy = false;
      button.disabled = false;
      button.innerHTML = label;
    }
    if (!this.controller.signal.aborted) {
      this.tryOn(preset, blob);
    }
  }

  tryOn(preset, blob) {
    const player = this.player;
    const root = document.documentElement;
    const before = {
      theme: root.getAttribute('data-theme') || 'dark',
      appearance: player.appearance,
      url: player.backgroundObjectUrl,
      tab: document.querySelector('.tab.active')?.dataset.tab
    };
    const url = blob ? URL.createObjectURL(blob) : null;
    const hidden = [ ...document.querySelectorAll('.ui-overlay, .qv2-backdrop') ].filter(el => el.getClientRects().length > 0).map(el => [ el, el.style.display ]);
    hidden.forEach(([el]) => {
      el.style.display = 'none';
    });
    player.applyCustomColors(liveColors(player, preset.colors), false);
    root.setAttribute('data-theme', 'custom');
    if (url) {
      player.backgroundObjectUrl = url;
      player.sampleAppearanceBackground();
    }
    player.appearance = {
      ...preset.appearance
    };
    player.applyAppearance();
    player.invalidateVisualizerPalette();
    if (before.tab && before.tab !== 'library') {
      player.switchTab('library');
    }
    let kept = false;
    const dock = UI.el('div', 'tg-preview');
    const bar = UI.modal({
      title: preset.name,
      icon: 'fa-palette',
      size: 'sm',
      dismissible: false,
      onClose: () => {
        dock.remove();
        hidden.forEach(([el, display]) => {
          el.style.display = display;
        });
        if (!kept) {
          player.applyCustomColors(player._readCustomThemeColors(), false);
          root.setAttribute('data-theme', before.theme);
          if (url) {
            player.backgroundObjectUrl = before.url;
            URL.revokeObjectURL(url);
            player.sampleAppearanceBackground();
          }
          player.appearance = before.appearance;
          player.applyAppearance();
          player.invalidateVisualizerPalette();
        }
        if (before.tab && before.tab !== 'library') {
          player.switchTab(before.tab);
        }
        if (kept) {
          this.view.close();
        } else {
          this.grid.querySelector(`.tg-card[data-id="${preset.id}"] .tg-card__try`)?.focus();
        }
      }
    });
    const keep = UI.button('Keep theme', {
      variant: 'primary',
      icon: 'fa-check',
      onClick: async () => {
        spin(keep, 'Saving');
        try {
          await this.keep(preset, blob, url, before.url);
          kept = true;
          bar.close();
          player.showNotification(`${preset.name} is now your theme`, 'success');
        } catch (error) {
          console.error('Could not keep the premade theme:', error);
          keep.disabled = false;
          keep.innerHTML = `${UI.icon('fa-check')} Keep theme`;
          player.showNotification('Could not save this theme. Try again.', 'error');
        }
      }
    });
    bar.body.append(UI.el('p', 'tg-note', 'Keep replaces your colours, glass style and background.'));
    bar.addFooter(UI.button('Revert', {
      variant: 'ghost',
      icon: 'fa-rotate-left',
      onClick: bar.close
    }), keep);
    bar.shell.classList.add('tg-preview__card');
    dock.append(bar.shell);
    document.body.append(dock);
    player.addDismissLayer(dock, bar.close);
    keep.focus();
  }

  async keep(preset, blob, url, previousUrl) {
    const player = this.player;
    const els = player.elements;
    Object.entries(COLORS).forEach(([key, [id]]) => {
      if (els[id]) {
        els[id].value = preset.colors[key];
      }
    });
    if (els.shadowOpacity) {
      els.shadowOpacity.value = preset.colors.shadowOpacity;
    }
    if (blob) {
      await player.saveSetting('backgroundBlob', blob);
      if (previousUrl && previousUrl !== url) {
        URL.revokeObjectURL(previousUrl);
      }
    }
    player.handleSaveCustomTheme(true);
    await player.updateAppearance({
      ...preset.appearance
    });
    await player.addSavedTheme(preset.name, {
      ...preset.colors
    }, {
      ...preset.appearance
    }, blob);
  }

  async remove(id, button) {
    const preset = this.presets.get(id);
    if (!preset) {
      return;
    }
    if (!button.classList.contains('ui-btn--danger')) {
      button.classList.replace('ui-btn--ghost', 'ui-btn--danger');
      button.innerHTML = `${UI.icon('fa-trash')} Delete?`;
      clearTimeout(button._reset);
      button._reset = setTimeout(() => {
        button.classList.replace('ui-btn--danger', 'ui-btn--ghost');
        button.innerHTML = UI.icon('fa-trash');
      }, 3000);
      return;
    }
    clearTimeout(button._reset);
    spin(button, '');
    try {
      const reply = await this.player.apiFetch(`/api/theme-presets?id=${id}`, {
        method: 'DELETE',
        signal: this.controller.signal
      });
      if (!reply.ok) {
        throw new Error(`HTTP ${reply.status}`);
      }
      this.presets.delete(id);
      button.closest('.tg-card').remove();
      if (!this.presets.size) {
        this.setStatus('No premade themes yet. Check back soon.');
      }
      this.player.showNotification(`${preset.name} was removed from the gallery`, 'success');
    } catch (error) {
      if (this.controller.signal.aborted) {
        return;
      }
      console.warn('Could not delete the premade theme:', error);
      button.disabled = false;
      button.innerHTML = `${UI.icon('fa-trash')} Delete?`;
      this.player.showNotification('Could not delete that theme. Try again.', 'error');
    }
  }

  async openPublish() {
    const player = this.player;
    const root = document.documentElement;
    const blob = await player.getSetting('backgroundBlob');
    const dialog = UI.modal({
      title: 'Publish to the gallery',
      icon: 'fa-upload',
      size: 'sm'
    });
    const name = UI.el('input', 'ui-input');
    name.type = 'text';
    name.maxLength = 60;
    name.placeholder = 'Theme name';
    name.setAttribute('aria-label', 'Theme name');
    const form = UI.el('div', 'tg-stack');
    form.append(name);
    dialog.body.append(form);
    let include = null;
    if (blob instanceof Blob) {
      const label = UI.el('label', 'tg-check');
      include = UI.el('input');
      include.type = 'checkbox';
      include.checked = root.getAttribute('data-app-bg') === 'on' && player.appearance.backgroundKind === 'image';
      label.append(include, document.createTextNode('Include my background photo'));
      form.append(label);
    }
    const custom = root.getAttribute('data-theme') === 'custom';
    form.append(UI.el('p', custom ? 'tg-note' : 'tg-note tg-note--warn', custom ? 'Publishes your colours and glass style exactly as they look now. Everyone can see it in the gallery.' : 'Theme mode is not Custom, so this publishes the colours from the Custom editor, not the ones on screen.'));
    const error = UI.el('p', 'tg-note tg-note--warn');
    error.hidden = true;
    form.append(error);
    const submit = UI.button('Publish', {
      variant: 'primary',
      icon: 'fa-upload',
      onClick: async () => {
        const title = name.value.replace(/\s+/g, ' ').trim();
        if (!title) {
          name.focus();
          return;
        }
        spin(submit, 'Publishing');
        error.hidden = true;
        try {
          const body = await this.pack(title, include?.checked ? blob : null);
          const reply = await player.apiFetch('/api/theme-presets', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json'
            },
            body: JSON.stringify(body)
          });
          if (!reply.ok) {
            const data = await reply.json().catch(() => null);
            throw new Error(data?.error || `HTTP ${reply.status}`);
          }
          dialog.close();
          player.showNotification(`${title} is now in the gallery`, 'success');
          if (session === this) {
            this.load();
          }
        } catch (failure) {
          console.warn('Could not publish the theme:', failure);
          error.textContent = `Could not publish: ${failure.message}.`;
          error.hidden = false;
          submit.disabled = false;
          submit.innerHTML = `${UI.icon('fa-upload')} Publish`;
        }
      }
    });
    name.addEventListener('keydown', event => {
      if (event.key === 'Enter') {
        submit.click();
      }
    });
    dialog.addFooter(UI.button('Cancel', {
      variant: 'ghost',
      onClick: dialog.close
    }), submit);
    dialog.open();
    name.focus();
  }

  async pack(name, blob) {
    const els = this.player.elements;
    const colors = {};
    Object.entries(COLORS).forEach(([key, [id, fallback]]) => {
      colors[key] = els[id]?.value || fallback;
    });
    colors.shadowOpacity = els.shadowOpacity?.value || '0.1';
    const appearance = {
      ...this.player.appearance
    };
    if (!blob && appearance.backgroundKind === 'image') {
      appearance.backgroundKind = 'none';
    }
    const body = {
      name,
      colors,
      appearance
    };
    if (blob) {
      const image = await createImageBitmap(blob);
      try {
        body.background = await encode(image, BACKGROUND_STEPS, 2700000);
        body.thumb = await encode(image, THUMB_STEPS, 380000);
      } finally {
        image.close();
      }
    }
    return body;
  }
}
