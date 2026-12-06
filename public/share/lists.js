import { state, isPlain, decode, note, chips, songList, modal, fail, readFailure, run, showLink } from './common.js';

const FORMAT = 1;

const MAX_QUEUE = 500;

const VIDEO_ID = /^[\w-]{11}$/;

export function start(player, { kind, code = null } = {}) {
  const mix = kind === 'mix';
  return run(player, () => code === null ? (mix ? shareMix : shareQueue)(player) : (mix ? receiveMix : receiveQueue)(player, code));
}

function text(value, limit = 200) {
  return typeof value === 'string' ? value.replace(/\s+/g, ' ').trim().slice(0, limit) : '';
}

function song(entry) {
  if (!Array.isArray(entry) || typeof entry[0] !== 'string' || !VIDEO_ID.test(entry[0])) {
    return null;
  }
  return {
    videoId: entry[0],
    name: text(entry[1]) || entry[0],
    author: text(entry[2])
  };
}

async function shareQueue(player) {
  const q = player.songQueue.map(block => {
    if (block.type === 'stop' || block.type === 'loop') {
      return block.type[0];
    }
    if (block.type !== 'song' || !VIDEO_ID.test(block.videoId || '')) {
      return null;
    }
    const entry = [ block.videoId, text(block.name), text(block.author) ];
    return block.repeat === 1 ? entry : [ ...entry, block.repeat ];
  }).filter(Boolean).slice(0, MAX_QUEUE);
  if (!q.some(Array.isArray)) {
    fail(player, 'The queue has no songs to share yet.');
    return;
  }
  const count = q.filter(Array.isArray).length;
  await showLink(player, {
    kind: 'queue',
    data: {
      v: FORMAT,
      q
    },
    title: 'Share queue',
    icon: 'fa-list-ol',
    shareTitle: 'SweetEscape queue',
    intro: `Anyone who opens this link can play these ${count} song${count === 1 ? '' : 's'} in this order, without saving them to their library.`
  });
}

function readQueue(payload) {
  if (!isPlain(payload) || payload.v !== FORMAT || !Array.isArray(payload.q)) {
    return null;
  }
  const blocks = payload.q.slice(0, MAX_QUEUE).map(entry => {
    if (entry === 's' || entry === 'l') {
      return {
        type: entry === 's' ? 'stop' : 'loop'
      };
    }
    const item = song(entry);
    if (!item) {
      return null;
    }
    const repeat = entry[3];
    item.repeat = repeat === -1 || Number.isInteger(repeat) && repeat >= 1 && repeat <= 99 ? repeat : 1;
    return item;
  }).filter(Boolean);
  return blocks.some(block => block.videoId) ? blocks : null;
}

function queueBlocks(player, blocks) {
  const stamp = Date.now();
  return blocks.map((block, index) => {
    const id = `${stamp}_${index}_${Math.random().toString(36).slice(2, 6)}`;
    if (!block.videoId) {
      return {
        type: block.type,
        name: block.type === 'stop' ? '— Stop —' : '— Loop Forever —',
        queueId: `${block.type}_${id}`
      };
    }
    const owned = player.songLibrary.find(item => item.videoId === block.videoId);
    return {
      ...owned || {
        id: `shared:${block.videoId}`,
        videoId: block.videoId,
        name: block.name,
        author: block.author
      },
      type: 'song',
      repeat: block.repeat,
      queueId: id
    };
  });
}

async function receiveQueue(player, code) {
  const payload = await decode(code);
  const blocks = readQueue(payload);
  if (!blocks) {
    readFailure(player, payload, FORMAT, 'queue');
    return;
  }
  const count = blocks.filter(block => block.videoId).length;
  const view = modal({
    title: 'Shared queue',
    icon: 'fa-list-ol'
  });
  view.body.append(note(`${count} song${count === 1 ? '' : 's'} to play in order. They are not added to your library.`), songList(blocks.map(block => block.videoId ? [ block.name, [ block.author, block.repeat === -1 ? 'on repeat' : block.repeat > 1 ? `×${block.repeat}` : '' ].filter(Boolean).join(' · ') ] : [ block.type === 'stop' ? 'Stop' : 'Loop forever', 'Queue block' ])));
  const finish = front => {
    const added = queueBlocks(player, blocks);
    player.songQueue = front ? [ ...added, ...player.songQueue ] : [ ...player.songQueue, ...added ];
    player.saveQueue();
    player.updateQueueVisualIndicators();
    player.updatePlayerUI();
    player._queueRefreshPanel();
    view.close();
    if (front) {
      player.playNextSong();
    } else {
      player.showQueueNotification(`Added ${count} song${count === 1 ? '' : 's'} to the queue`);
    }
  };
  const playBtn = UI.button('Play now', {
    variant: 'primary',
    icon: 'fa-play',
    onClick: () => finish(true)
  });
  view.addFooter(UI.button('Cancel', {
    variant: 'ghost',
    onClick: view.close
  }), UI.button('Add to queue', {
    variant: 'ghost',
    icon: 'fa-plus',
    onClick: () => finish(false)
  }), playBtn);
  view.open();
  playBtn.focus();
}

async function shareMix(player) {
  const lab = player.mixLab;
  const seeds = lab?.seeds?.length ? lab.seeds : lab?.basis || [];
  const m = seeds.map(seed => {
    if (seed.kind === 'mood') {
      return [ 'm', text(seed.text, 60) ];
    }
    const owned = player.songLibrary.find(item => item.id === seed.songId);
    return owned && VIDEO_ID.test(owned.videoId || '') ? [ 's', owned.videoId, text(owned.name), text(owned.author) ] : null;
  }).filter(Boolean);
  if (!m.length) {
    fail(player, 'Pick songs or moods in Mix Lab first.');
    return;
  }
  await showLink(player, {
    kind: 'mix',
    data: {
      v: FORMAT,
      m
    },
    title: 'Share mix',
    icon: 'fa-shuffle',
    shareTitle: 'SweetEscape mix',
    intro: 'Anyone who opens this link gets a Mix Lab mix built from the same picks. The songs it finds are picked fresh each time.',
    before: [ picks(m) ]
  });
}

function picks(m) {
  return chips(m.map(entry => entry[0] === 'm' ? [ entry[1], 'fa-tag' ] : [ entry[2] || entry[1], 'fa-music' ]));
}

function readMix(player, payload) {
  if (!isPlain(payload) || payload.v !== FORMAT || !Array.isArray(payload.m)) {
    return null;
  }
  const seen = new Set();
  const m = payload.m.map(entry => {
    if (!Array.isArray(entry)) {
      return null;
    }
    if (entry[0] === 'm') {
      const mood = text(entry[1], 60);
      return mood ? [ 'm', mood ] : null;
    }
    const item = entry[0] === 's' ? song(entry.slice(1)) : null;
    return item ? [ 's', item.videoId, item.name, item.author ] : null;
  }).filter(entry => {
    const key = entry && entry.slice(0, 2).join(':').toLowerCase();
    return key && !seen.has(key) && seen.add(key);
  }).slice(0, player.constructor.MIX_LAB_MAX_SEEDS);
  return m.length ? m : null;
}

async function receiveMix(player, code) {
  const payload = await decode(code);
  const m = player.mixLab ? readMix(player, payload) : null;
  if (!m) {
    readFailure(player, payload, FORMAT, 'mix');
    return;
  }
  const missing = m.filter(entry => entry[0] === 's' && !player.songLibrary.some(item => item.videoId === entry[1]));
  const view = modal({
    title: 'Shared mix',
    icon: 'fa-shuffle'
  });
  view.body.append(note('A Mix Lab mix built from these picks:'), picks(m), note(missing.length ? `${missing.length} of these songs ${missing.length === 1 ? 'is' : 'are'} not in your library yet. Mix Lab starts from songs in your library, so ${missing.length === 1 ? 'it is' : 'they are'} added when you open the mix.` : 'The songs it finds are picked fresh, so they may differ from what the sender heard.'));
  const openBtn = UI.button('Open in Mix Lab', {
    variant: 'primary',
    icon: 'fa-flask',
    onClick: async () => {
      view.close();
      state.busy = true;
      try {
        await openMix(player, m, missing);
      } catch (error) {
        console.error('Could not open the shared mix:', error);
        player.showNotification('Could not open the shared mix.', 'error');
      } finally {
        state.busy = false;
      }
    }
  });
  view.addFooter(UI.button('Cancel', {
    variant: 'ghost',
    onClick: view.close
  }), openBtn);
  view.open();
  openBtn.focus();
}

async function openMix(player, m, missing) {
  if (missing.length) {
    const used = new Set(player.songLibrary.map(item => item.id));
    let id = Date.now();
    await player.addImportedSongsOneByOne(missing.map(([, videoId, name, author]) => {
      while (used.has(id)) {
        id++;
      }
      used.add(id);
      return {
        id,
        name,
        author,
        videoId,
        favorite: false,
        lyrics: '',
        addedOn: new Date().toISOString()
      };
    }));
    player.renderSongLibrary();
  }
  const lab = player.mixLab;
  lab.savedSeeds = null;
  lab.seeds = m.map(entry => {
    if (entry[0] === 'm') {
      return player.mixLabMoodSeed(entry[1]);
    }
    const owned = player.songLibrary.find(item => item.videoId === entry[1]);
    return owned ? player.mixLabSongSeed(owned) : null;
  }).filter(Boolean);
  player.saveMixLabSeeds();
  player.openFindSongs();
  player.buildMixLab(false);
}
