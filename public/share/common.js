const BASE = new URL('./', import.meta.url);

const MAX_CODE = 32768;

const MAX_BYTES = 262144;

export const VIDEO_ID = /^[\w-]{11}$/;

export const state = {
  busy: false
};

export function isPlain(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value) && [ Object.prototype, null ].includes(Object.getPrototypeOf(value));
}

export function loadStyles() {
  if (document.querySelector('link[data-share-styles]')) {
    return Promise.resolve();
  }
  return new Promise((resolve, reject) => {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = new URL('share.css', BASE).href;
    link.dataset.shareStyles = '';
    link.onload = resolve;
    link.onerror = () => {
      link.remove();
      reject(new Error('share.css failed to load'));
    };
    document.head.appendChild(link);
  });
}

export function supported() {
  return typeof CompressionStream === 'function' && typeof DecompressionStream === 'function';
}

export function text(value, limit = 200) {
  return typeof value === 'string' ? value.replace(/\s+/g, ' ').trim().slice(0, limit) : '';
}

export function song(entry) {
  if (!Array.isArray(entry) || typeof entry[0] !== 'string' || !VIDEO_ID.test(entry[0])) {
    return null;
  }
  return {
    videoId: entry[0],
    name: text(entry[1]) || entry[0],
    author: text(entry[2])
  };
}

export async function addToLibrary(player, songs) {
  const used = new Set(player.songLibrary.map(item => item.id));
  let id = Date.now();
  const fresh = songs.filter(item => !player.songLibrary.some(owned => owned.videoId === item.videoId)).map(item => {
    while (used.has(id)) {
      id++;
    }
    used.add(id);
    return {
      id,
      name: item.name,
      author: item.author,
      videoId: item.videoId,
      favorite: false,
      lyrics: '',
      addedOn: new Date().toISOString()
    };
  });
  if (fresh.length) {
    await player.addImportedSongsOneByOne(fresh);
  }
  return fresh.length;
}

export async function encode(data, format = 'deflate-raw') {
  const stream = new Blob([ JSON.stringify(data) ]).stream().pipeThrough(new CompressionStream(format));
  const bytes = new Uint8Array(await new Response(stream).arrayBuffer());
  let binary = '';
  for (let i = 0; i < bytes.length; i += 32768) {
    binary += String.fromCharCode(...bytes.subarray(i, i + 32768));
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

export async function decode(code, format = 'deflate-raw') {
  if (!code || code.length > MAX_CODE || !/^[\w-]+$/.test(code)) {
    return null;
  }
  try {
    const binary = atob(code.replace(/-/g, '+').replace(/_/g, '/'));
    const bytes = Uint8Array.from(binary, char => char.charCodeAt(0));
    const reader = new Blob([ bytes ]).stream().pipeThrough(new DecompressionStream(format)).getReader();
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
        return null;
      }
      chunks.push(value);
    }
    return JSON.parse(await new Blob(chunks).text());
  } catch {
    return null;
  }
}

export function note(text) {
  return UI.el('p', 'share-note', text);
}

export function chips(entries) {
  const wrap = UI.el('div', 'share-chips');
  entries.forEach(([label, icon]) => {
    const chip = UI.el('span', 'ui-chip', UI.icon(icon));
    chip.append(` ${label}`);
    wrap.append(chip);
  });
  return wrap;
}

export function songList(rows) {
  const list = UI.el('ol', 'share-list');
  rows.forEach(([title, detail]) => {
    const item = UI.el('li', 'share-list__item');
    const name = UI.el('span', 'share-list__name');
    name.textContent = title;
    item.append(name);
    if (detail) {
      const extra = UI.el('span', 'share-list__detail');
      extra.textContent = detail;
      item.append(extra);
    }
    list.append(item);
  });
  return list;
}

export function modal(options) {
  return UI.modal({
    size: 'sm',
    bodyClassName: 'ui-modal__body--stack',
    ...options,
    onClose: () => {
      state.busy = false;
      options.onClose?.();
    }
  });
}

export function fail(player, message) {
  state.busy = false;
  player.showNotification(message, 'error');
}

export function readFailure(player, payload, format, what) {
  if (isPlain(payload) && Number.isInteger(payload.v) && payload.v > format) {
    fail(player, `This ${what} link was made by a newer version of SweetEscape. Reload the page to update, then open the link again.`);
  } else {
    fail(player, `This ${what} link is broken or incomplete. Ask for a new link and make sure it was copied in full.`);
  }
}

export async function run(player, task) {
  if (state.busy) {
    return;
  }
  if (!supported()) {
    player.showNotification('This browser cannot open or make share links. Update it and try again.', 'error');
    return;
  }
  state.busy = true;
  try {
    await loadStyles();
    await task();
  } catch (error) {
    state.busy = false;
    throw error;
  }
}

export async function showLink(player, { kind, data, code, title, icon, intro, before = [], after = [], shareTitle }) {
  const url = `${location.origin}/${kind}/${code ?? await encode(data)}`;
  const view = modal({
    title,
    icon
  });
  const field = UI.el('input', 'ui-input share-link');
  field.type = 'text';
  field.readOnly = true;
  field.value = url;
  field.setAttribute('aria-label', 'Share link');
  field.addEventListener('focus', () => field.select());
  view.body.append(note(intro), ...before.filter(Boolean), field, ...after.filter(Boolean));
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
  const shared = {
    title: shareTitle,
    url
  };
  if (navigator.share && navigator.canShare?.(shared)) {
    view.addFooter(UI.button('Share', {
      variant: 'ghost',
      icon: 'fa-share-nodes',
      onClick: () => navigator.share(shared).catch(error => error.name === 'AbortError' || player.showNotification('Could not open the share sheet.', 'error'))
    }));
  }
  view.addFooter(copyBtn);
  view.open();
  copyBtn.focus();
  return url;
}
