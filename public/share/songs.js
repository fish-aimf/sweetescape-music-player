import { isPlain, encode, decode, note, chips, songList, modal, fail, readFailure, run, showLink, text, song, addToLibrary, VIDEO_ID } from './common.js';

const FORMAT = 1;

const CODEC = 'deflate';

const MAX_LINK = 12000;

const MAX_SONGS = 5000;

const MAX_LISTS = 200;

const plural = (count, word) => `${count} ${word}${count === 1 ? '' : 's'}`;

export function start(player, { code = null, playlistId = null } = {}) {
  return run(player, () => code !== null ? receive(player, code) : playlistId !== null ? shareDirect(player, playlistId) : pick(player));
}

function build(player, playlists, songs) {
  const index = new Map();
  const s = [];
  const add = item => {
    if (!VIDEO_ID.test(item?.videoId || '')) {
      return null;
    }
    if (!index.has(item.videoId)) {
      const owned = player.songLibrary.find(entry => entry.videoId === item.videoId) || item;
      const author = text(owned.author);
      index.set(item.videoId, s.length);
      s.push(author ? [ item.videoId, text(owned.name), author ] : [ item.videoId, text(owned.name) ]);
    }
    return index.get(item.videoId);
  };
  const p = playlists.map(list => [ text(list.name, 120), [ ...new Set((list.songs || []).map(add).filter(i => i !== null)) ] ]).filter(entry => entry[1].length);
  songs.forEach(add);
  if (!s.length) {
    return null;
  }
  if (p.length === 1 && p[0][1].length === s.length) {
    return {
      v: FORMAT,
      n: p[0][0],
      s
    };
  }
  return p.length ? {
    v: FORMAT,
    s,
    p
  } : {
    v: FORMAT,
    s
  };
}

async function link(player, data) {
  const code = await encode(data, CODEC);
  if (code.length > MAX_LINK) {
    return null;
  }
  const count = data.s.length;
  await showLink(player, {
    kind: 'playlist',
    code,
    title: data.n ? `Share ${player.escapeHtml(data.n)}` : 'Share songs',
    icon: 'fa-share-nodes',
    shareTitle: data.n ? `${data.n} on SweetEscape` : 'Songs on SweetEscape',
    intro: `Anyone who opens this link sees ${count === 1 ? 'this song' : `these ${count} songs`}${data.p ? ` and ${plural(data.p.length, 'playlist')}` : ''} and can add them to their library.`
  });
  return code;
}

async function shareDirect(player, playlistId) {
  const playlist = player.playlists.find(list => list.id === playlistId);
  const data = playlist && build(player, [ playlist ], []);
  if (!data) {
    fail(player, 'This playlist has no songs to share yet.');
    return;
  }
  if (!await link(player, data)) {
    fail(player, 'This playlist is too long for one link. Pick part of it in Settings, Share, or save a backup file instead.');
  }
}

function row(kind, item, name, detail) {
  const label = UI.el('label', 'share-pick');
  const box = UI.el('input');
  box.type = 'checkbox';
  box.dataset.kind = kind;
  label.item = item;
  label.search = `${name} ${detail}`.toLowerCase();
  const title = UI.el('span', 'share-list__name');
  title.textContent = name;
  const extra = UI.el('span', 'share-list__detail');
  extra.textContent = detail;
  label.append(box, title, extra);
  return label;
}

function pick(player) {
  const byName = (a, b) => String(a.name || '').localeCompare(String(b.name || ''));
  const lists = player.playlists.filter(list => list.songs?.length).sort(byName);
  const songs = player.songLibrary.filter(item => VIDEO_ID.test(item.videoId || '')).sort(byName);
  if (!songs.length && !lists.length) {
    fail(player, 'Your library has no songs to share yet.');
    return;
  }
  const view = modal({
    title: 'Share songs',
    icon: 'fa-share-nodes',
    size: 'md'
  });
  const search = UI.el('input', 'ui-input');
  search.type = 'search';
  search.placeholder = 'Search songs and playlists';
  search.setAttribute('aria-label', 'Search songs and playlists');
  const picks = UI.el('div', 'share-picks');
  const groups = [ [ 'Playlists', lists.map(list => row('list', list, list.name, plural(list.songs.length, 'song'))) ], [ 'Songs', songs.map(item => row('song', item, item.name, item.author || '')) ] ].filter(([, rows]) => rows.length);
  groups.forEach(([heading, rows]) => {
    const head = UI.el('p', 'share-picks__head');
    head.textContent = heading;
    picks.append(head, ...rows);
    head.rows = rows;
  });
  const status = note('Tick playlists or songs to put in the link.');
  const getBtn = UI.button('Get link', {
    variant: 'primary',
    icon: 'fa-link',
    onClick: async () => {
      const chosen = [ ...picks.querySelectorAll('input:checked') ].map(box => [ box.dataset.kind, box.parentElement.item ]);
      const data = build(player, chosen.filter(([kind]) => kind === 'list').map(([, item]) => item), chosen.filter(([kind]) => kind === 'song').map(([, item]) => item));
      if (!data) {
        return;
      }
      const code = await encode(data, CODEC);
      if (code.length > MAX_LINK) {
        status.textContent = 'That is too many songs for one link. Untick some, or save a backup file in Settings, Share, Backup.';
        status.classList.add('share-error');
        return;
      }
      view.close();
      await link(player, data);
    }
  });
  getBtn.disabled = true;
  picks.addEventListener('change', () => {
    const chosen = [ ...picks.querySelectorAll('input:checked') ];
    const listCount = chosen.filter(box => box.dataset.kind === 'list').length;
    const songCount = chosen.length - listCount;
    status.classList.remove('share-error');
    status.textContent = chosen.length ? [ listCount && plural(listCount, 'playlist'), songCount && plural(songCount, 'song') ].filter(Boolean).join(' and ') + ' picked.' : 'Tick playlists or songs to put in the link.';
    getBtn.disabled = !chosen.length;
  });
  search.addEventListener('input', () => {
    const query = search.value.trim().toLowerCase();
    picks.querySelectorAll('.share-picks__head').forEach(head => {
      head.rows.forEach(label => {
        label.hidden = Boolean(query) && !label.search.includes(query);
      });
      head.hidden = head.rows.every(label => label.hidden);
    });
  });
  view.body.append(search, picks, status);
  view.addFooter(UI.button('Cancel', {
    variant: 'ghost',
    onClick: view.close
  }), getBtn);
  view.open();
  search.focus();
}

function read(payload) {
  if (!isPlain(payload) || payload.v !== FORMAT || !Array.isArray(payload.s)) {
    return null;
  }
  const seen = new Map();
  const songs = [];
  const remap = payload.s.slice(0, MAX_SONGS).map(entry => {
    const item = song(entry);
    if (!item) {
      return null;
    }
    if (!seen.has(item.videoId)) {
      seen.set(item.videoId, songs.length);
      songs.push(item);
    }
    return seen.get(item.videoId);
  });
  let lists = [];
  if (Array.isArray(payload.p)) {
    lists = payload.p.slice(0, MAX_LISTS).map(entry => Array.isArray(entry) && Array.isArray(entry[1]) ? [ text(entry[0], 120) || 'Shared playlist', [ ...new Set(entry[1].map(i => Number.isInteger(i) ? remap[i] : null).filter(Number.isInteger)) ] ] : null).filter(entry => entry?.[1].length);
  } else if ('n' in payload) {
    lists = [ [ text(payload.n, 120) || 'Shared playlist', songs.map((_, i) => i) ] ];
  }
  return songs.length ? {
    songs,
    lists
  } : null;
}

async function receive(player, code) {
  const payload = await decode(code, CODEC);
  const shared = read(payload);
  if (!shared) {
    readFailure(player, payload, FORMAT, 'song');
    return;
  }
  const { songs, lists } = shared;
  const single = lists.length === 1 && lists[0][1].length === songs.length;
  const fresh = songs.filter(item => !player.songLibrary.some(owned => owned.videoId === item.videoId)).length;
  const view = modal({
    title: single ? player.escapeHtml(lists[0][0]) : 'Shared songs',
    icon: single ? 'fa-list' : 'fa-share-nodes'
  });
  const what = single ? `A playlist of ${plural(songs.length, 'song')}` : `${plural(songs.length, 'song')}${lists.length ? `, with ${plural(lists.length, 'playlist')}` : ''}`;
  view.body.append(note(`${what}. ${fresh === songs.length ? 'All of them are new to your library.' : fresh ? `${fresh} of them ${fresh === 1 ? 'is' : 'are'} new to your library; the rest you already have.` : 'You already have every song.'}`), !single && lists.length ? chips(lists.map(([name, picks]) => [ `${name} · ${picks.length}`, 'fa-list' ])) : null, songList(songs.map(item => [ item.name, item.author ])));
  const addBtn = UI.button(lists.length ? 'Add to library' : fresh ? `Add ${plural(fresh, 'song')}` : 'Add to library', {
    variant: 'primary',
    icon: 'fa-plus',
    onClick: async () => {
      addBtn.disabled = true;
      try {
        await add(player, songs, lists);
        view.close();
      } catch (error) {
        addBtn.disabled = false;
        console.error('Could not add the shared songs:', error);
        player.showNotification('Could not add the shared songs.', 'error');
      }
    }
  });
  addBtn.disabled = !fresh && !lists.length;
  view.addFooter(UI.button('Cancel', {
    variant: 'ghost',
    onClick: view.close
  }), addBtn);
  view.open();
  if (!addBtn.disabled) {
    addBtn.focus();
  }
}

async function add(player, songs, lists) {
  const added = await addToLibrary(player, songs);
  if (lists.length) {
    await player.createImportedPlaylists(lists.map(([name, picks]) => ({
      name,
      songs: picks.map(i => {
        const item = player.songLibrary.find(owned => owned.videoId === songs[i].videoId) || songs[i];
        return {
          videoId: item.videoId,
          name: item.name,
          author: item.author || '',
          entryId: Date.now() + Math.random() * 1e4
        };
      })
    })));
  }
  player.renderSongLibrary();
  player.updatePlaylistSelection?.();
  player.renderPlaylists();
  player.showQueueNotification([ added && `Added ${plural(added, 'song')}`, lists.length && `${added ? 'saved' : 'Saved'} ${lists.length === 1 ? `"${lists[0][0]}"` : plural(lists.length, 'playlist')}` ].filter(Boolean).join(' and ') || 'You already had every song');
}
