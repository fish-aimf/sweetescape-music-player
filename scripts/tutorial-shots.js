const { chromium } = require(process.env.PLAYWRIGHT_PATH || 'playwright');
const path = require('path');
const fs = require('fs');
const os = require('os');

const root = path.join(__dirname, '..');
const PROFILE = fs.mkdtempSync(path.join(os.tmpdir(), 'se-shots-'));
const OUT = process.env.SHOT_OUT || path.join(root, 'public', 'learn', 'shots');
const BASE = process.env.BASE_URL || 'http://localhost:4173';
const only = process.argv.slice(2);
fs.mkdirSync(OUT, { recursive: true });

const LOOK = JSON.parse(fs.readFileSync(path.join(__dirname, 'shots-look.json'), 'utf8'));
const BACKGROUND = path.join(__dirname, 'shots-background.jpg');

const SONGS = [
  ["Road Trip", "Take On Me", "a-ha", "HzdD8kbDzZA", "c6e1c81758b0abb444888c863f686deb"],
  ["Road Trip", "Dreams", "Fleetwood Mac", "5oWyMakvQew", "9732751ce91d786dcf30069853697078"],
  ["Road Trip", "Uptown Funk", "Mark Ronson", "tYvFa2ARD24", "3734366a73152d0367a83a4b09fd163f"],
  ["Road Trip", "Mr. Brightside", "The Killers", "gGdGFtwCNBE", "38bb1c3329d465a3e6d4ebfe579df121"],
  ["Road Trip", "Viva La Vida", "Coldplay", "HGorCGszxZU", "eede3cd0dc3a5a87c7a5b1085b022e2d"],
  ["Road Trip", "Africa", "Toto", "FTQbiNvZqaY", "153332e88a14255a8c3d5959a5a21882"],
  ["Late Night", "Starboy", "The Weeknd", "3_g2un5M350", "134778e4c4f19ea71c82408300925a9a"],
  ["Late Night", "Numb", "Linkin Park", "Q7cQU86CDB0", "44df4f6fb2534768f4924365c103d0f7"],
  ["Late Night", "Hello", "Adele", "yjo_aXygRDI", "eaeadce7932a97533fe495881d2fcd7a"],
  ["Late Night", "Get Lucky", "Daft Punk", "5NV6Rdv1a3I", "311bba0fc112d15f72c8b5a65f0456c1"],
  ["Classics", "Bohemian Rhapsody", "Queen", "BSTsnWoslP4", "0b56f4eee05fa1ea753c5654b2cdb70c"],
  ["Classics", "Billie Jean", "Michael Jackson", "7CTJcHjkq0E", "92a024220a9532489c75c9d994835697"],
  ["Classics", "Hotel California", "Eagles", "09839DpTctU", "7a6c7b49cfdaf4ee233f66c3070d2f40"],
  ["Classics", "Come Together", "The Beatles", "45cYwDMibGo", "aa94ab293730bb7845d2aa8c672b2c29"],
  ["Gym", "Believer", "Imagine Dragons", "Kx7B-XvmFtE", "247b228179aea3b083eef43522b78b45"],
  ["Gym", "Eye of the Tiger", "Survivor", "btPJPFnesV4", "683e16c5063835a33513e8fa2b82b71d"],
  ["Gym", "Levitating", "Dua Lipa", "TUVcZfQe-Kw", "f8364f090ba04f1b19b381ec0390f3e4"],
  ["", "Amazing Grace", "Elvis Presley", "kNAD7Np2Ltk", "29d33928ee8e87549e4385491386c750"],
  ["", "Rolling in the Deep", "Adele", "rYEDA3JcQqw", "dc1ce848d830ecc93521be5a78350364"],
  ["", "Thunder", "Imagine Dragons", "fKopy74weus", "247b228179aea3b083eef43522b78b45"],
  ["", "Bad Guy", "Billie Eilish", "DyDfgMOUjCI", "6630083f454d48eadb6a9b53f035d734"],
  ["", "As It Was", "Harry Styles", "H5v3kku4y6Q", "7ca460e8c5b01391f1bdb316aff7419f"],
  ["", "Don't Stop Me Now", "Queen", "HgzGwKwLmgM", "4b8ab9c1f112b63c07e3983b98e98006"],
  ["", "Shape of You", "Ed Sheeran", "xTvyyoF_LZY", "000a9228cecfcc7c2093d9cd7bb66447"],
  ["", "Money", "Pink Floyd", "-0kcet4aPpQ", "e635a8510c1a74bc089b3566ebbb9cb8"],
  ["", "Blinding Lights", "The Weeknd", "4NRXx6U8ABQ", "fd00ebd6d30d7253f813dba3bb1c66a9"]
];
const COVERS = Object.fromEntries(SONGS.map(([ , , , id, cover ]) => [ id, `https://cdn-images.dzcdn.net/images/cover/${cover}/500x500-000000-80-0-0.jpg` ]));
const line = ([ , name, artist, id ]) => `${name}, https://www.youtube.com/watch?v=${id}, ${artist}`;
const IMPORT = [ 'Road Trip', 'Late Night', 'Classics', 'Gym' ].map(list => `${list}{\n${SONGS.filter(song => song[0] === list).map(line).join('\n')}\n}`).join('\n');
const EXTRA = SONGS.filter(song => !song[0]).map(line).join('\n');
const HYMN = 'Amazing Grace';

const LYRICS = [
  [ 'Amazing grace, how sweet the sound', '0:08' ],
  [ 'That saved a wretch like me', '0:23' ],
  [ 'I once was lost, but now am found', '0:36' ],
  [ 'Was blind, but now I see', '0:46' ],
  [ 'When we\'ve been there ten thousand years', '0:58' ],
  [ 'Bright shining as the sun', '1:09' ],
  [ 'We\'ve no less days to sing God\'s praise', '1:19' ],
  [ 'Than when we\'d first begun', '1:33' ],
  [ 'Through many dangers, toils and snares', '1:44' ],
  [ 'I have already come', '1:56' ],
  [ '\'Tis grace has brought me safe thus far', '2:07' ],
  [ 'And grace will lead me home', '2:19' ]
].map(([ text, time ]) => `${text} [${time}]`).join('\n');

const sleep = ms => new Promise(r => setTimeout(r, ms));

async function boot(ctx, width = 1280, height = 800, query = '') {
  const page = await ctx.newPage();
  await page.setViewportSize({ width, height });
  page.on('dialog', d => d.accept());
  await page.route('**/api/**', async route => {
    const url = new URL(route.request().url());
    if (url.hostname !== 'localhost') return route.continue();
    if (url.pathname === '/api/count') return route.fulfill({ status: 200, contentType: 'application/json', body: '{"count":13876}' });
    try {
      const res = await route.fetch({ url: 'https://sweetescape.vercel.app' + url.pathname + url.search, headers: { ...route.request().headers(), origin: 'https://sweetescape.vercel.app', referer: 'https://sweetescape.vercel.app/' } });
      await route.fulfill({ response: res });
    } catch {
      await route.fulfill({ status: 404, body: '{}' });
    }
  });
  await page.goto(BASE + '/' + query);
  await sleep(3500);
  await page.evaluate(() => document.querySelectorAll('.welcome-modal').forEach(m => m.remove()));
  return page;
}

async function play(page, name, seconds = 0) {
  await page.evaluate(async ([name, seconds]) => {
    const s = musicPlayer.songLibrary.find(x => x.name === name);
    musicPlayer.playSong(s.id);
    await new Promise(r => setTimeout(r, 2500));
    const playing = () => musicPlayer.ytPlayer?.getPlayerState?.() === 1 && musicPlayer.ytPlayer.getDuration() > 0;
    const until = async (check, tries) => {
      for (let i = 0; i < tries && !check(); i++) {
        await new Promise(r => setTimeout(r, 250));
      }
    };
    await until(playing, 60);
    if (seconds) {
      musicPlayer.ytPlayer.seekTo(seconds, true);
      await until(() => playing() && musicPlayer.ytPlayer.getCurrentTime() >= seconds, 40);
    }
  }, [name, seconds]);
  await sleep(1200);
}

async function pause(page) {
  await page.evaluate(() => { if (musicPlayer.isPlaying) musicPlayer.togglePlayPause(); });
  await sleep(400);
}

async function frost(page) {
  await page.evaluate(() => musicPlayer.updateAppearance({ glassBlur: 16, glassTint: 42, glassSat: 130 }));
  await sleep(300);
}

async function visible(page, selector) {
  const loc = page.locator(selector);
  const n = await loc.count();
  for (let i = 0; i < n; i++) {
    if (await loc.nth(i).isVisible()) return loc.nth(i);
  }
  throw new Error('not visible: ' + selector);
}

async function save(page, name, selector, pad = 0) {
  const file = path.join(OUT, name + '.jpg');
  if (!selector) {
    await page.screenshot({ path: file, type: 'jpeg', quality: 80 });
  } else {
    const loc = await visible(page, selector);
    const box = await loc.boundingBox();
    const vp = page.viewportSize();
    const x = Math.max(0, box.x - pad);
    const y = Math.max(0, box.y - pad);
    let bottom = vp.height;
    if (selector === '.player-area') {
      bottom = await page.evaluate(() => {
        const bar = document.querySelector('.now-playing');
        return bar && bar.offsetParent !== null ? bar.getBoundingClientRect().top - 6 : innerHeight;
      });
    }
    const clip = { x, y, width: Math.min(vp.width - x, box.width + pad * 2), height: Math.min(bottom - y, box.height + pad * 2) };
    await page.screenshot({ path: file, type: 'jpeg', quality: 82, clip });
  }
  console.log('saved', name);
}

async function writeLook(ctx) {
  const page = await ctx.newPage();
  await page.goto(BASE + '/llms.txt');
  await page.evaluate(async ({ look, photo }) => {
    const blob = await new Promise(resolve => {
      const bytes = Uint8Array.from(atob(photo), char => char.charCodeAt(0));
      resolve(new Blob([ bytes ], { type: 'image/jpeg' }));
    });
    const db = await new Promise((resolve, reject) => {
      const request = indexedDB.open('MusicPlayerDB');
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
    const tx = db.transaction([ 'settings' ], 'readwrite');
    const store = tx.objectStore('settings');
    [ 'batterySaver', 'dataSaver' ].forEach(name => store.delete(name));
    Object.entries({ ...look.settings, libraryReverseOrder: false, listeningStatsEnabled: true, backgroundBlob: blob }).forEach(([ name, value ]) => store.put({ name, value }));
    await new Promise((resolve, reject) => {
      tx.oncomplete = resolve;
      tx.onerror = () => reject(tx.error);
    });
    db.close();
    Object.entries(look.local).forEach(([ key, value ]) => localStorage.setItem(key, value));
  }, { look: LOOK, photo: fs.readFileSync(BACKGROUND).toString('base64') });
  await page.close();
}

async function seed(ctx) {
  const page = await ctx.newPage();
  page.on('dialog', d => d.accept());
  await page.goto(BASE + '/');
  await sleep(3500);
  await page.evaluate(() => document.querySelectorAll('.welcome-modal').forEach(m => m.remove()));
  await page.evaluate(text => musicPlayer.importLibrary(text), IMPORT);
  await sleep(4000);
  await page.evaluate(text => musicPlayer.importLibrary(text), EXTRA);
  await sleep(3000);
  const out = await page.evaluate(async ({ lyrics, covers, hymn }) => {
    const p = musicPlayer;
    [ ...p.songLibrary, ...p.playlists.flatMap(playlist => playlist.songs) ].forEach(song => {
      song.thumbnailUrl = covers[song.videoId];
    });
    const favs = ['Starboy', 'Take On Me', 'Dreams', 'Bohemian Rhapsody', 'Billie Jean', 'Get Lucky', 'Come Together', 'Viva La Vida'];
    for (const name of favs) {
      const s = p.songLibrary.find(x => x.name === name);
      if (s && !s.favorite) p.toggleFavorite(s.id);
    }
    const tw = p.songLibrary.find(x => x.name === hymn);
    tw.lyrics = lyrics;
    await p.saveSingleSong?.(tw);
    await p.saveSongLibrary();
    await p.savePlaylists();
    for (const name of [ 'Levitating', 'Hotel California', 'Viva La Vida', 'Come Together', 'Africa', 'Get Lucky' ]) {
      p.saveRecentlyPlayedSong(p.songLibrary.find(x => x.name === name));
      await new Promise(r => setTimeout(r, 150));
    }
    for (const name of [ 'Classics', 'Late Night', 'Road Trip' ]) {
      p.saveRecentlyPlayedPlaylist(p.playlists.find(x => x.name === name));
      await new Promise(r => setTimeout(r, 150));
    }
    const plays = { 'Starboy': 41, 'Take On Me': 33, 'Dreams': 28, 'Bohemian Rhapsody': 24, 'Uptown Funk': 19, 'Numb': 17, 'Believer': 12, 'Hello': 11, 'Viva La Vida': 9, 'Africa': 7, 'Billie Jean': 5, 'Levitating': 4 };
    const tx = p.db.transaction(['listeningStats'], 'readwrite');
    const store = tx.objectStore('listeningStats');
    const now = Date.now();
    const key = d => new Date(d).toISOString().slice(0, 10);
    Object.entries(plays).forEach(([name, total], i) => {
      const s = p.songLibrary.find(x => x.name === name);
      if (!s) return;
      const days = {};
      let recent = Math.round(total * 0.6);
      for (let d = 0; recent > 0; d = (d + 3 + i) % 29) {
        const k = key(now - d * 864e5);
        const n = Math.min(recent, 1 + ((d + i) % 3));
        days[k] = (days[k] || 0) + n;
        recent -= n;
      }
      store.put({ id: s.videoId, lifetime: total, days });
    });
    const gdays = {};
    for (let d = 0; d < 30; d++) gdays[key(now - d * 864e5)] = 600 + ((d * 7919) % 2400);
    store.put({ id: '_global_time', days: gdays });
    await new Promise(r => { tx.oncomplete = r; });
    p.listeningTime = 4 * 3600 + 23 * 60;
    p.saveSetting?.('listeningTime', p.listeningTime);
    p._setLibraryLayout(p.libraryLayout);
    return [p.songLibrary.length, p.songLibrary.filter(s => s.favorite).length, !!tw.lyrics];
  }, { lyrics: LYRICS, covers: COVERS, hymn: HYMN });
  console.log('seeded', out);
  await sleep(1500);
  await page.close();
}

const scenes = {
  async overview(ctx) {
    const page = await boot(ctx);
    await play(page, 'Starboy', 42);
    await page.evaluate(() => musicPlayer.switchTab('library'));
    await sleep(800);
    await save(page, 'overview');
  },
  async light(ctx) {
    const page = await boot(ctx);
    await play(page, 'Take On Me', 40);
    await page.evaluate(async () => {
      for (let i = 0; i < 4 && document.documentElement.getAttribute('data-theme') !== 'light'; i++) {
        musicPlayer.toggleTheme();
        await new Promise(r => setTimeout(r, 300));
      }
      musicPlayer.switchTab('playlists');
    });
    await sleep(1000);
    await save(page, 'light-theme');
    await page.evaluate(async () => {
      for (let i = 0; i < 4 && document.documentElement.getAttribute('data-theme') !== 'dark'; i++) {
        musicPlayer.toggleTheme();
        await new Promise(r => setTimeout(r, 300));
      }
    });
    await sleep(500);
  },
  async search(ctx) {
    const page = await boot(ctx);
    await page.fill('#librarySearch', 'numb');
    await sleep(1500);
    await save(page, 'search-card', '.player-area', 8);
    await page.fill('#librarySearch', 'on');
    await sleep(1500);
    await save(page, 'search-covers', '.player-area', 8);
    await page.fill('#librarySearch', '');
    await sleep(600);
    await frost(page);
    await page.hover('#libFilterBtn');
    await sleep(900);
    await save(page, 'library-filter', '.player-area', 8);
  },
  async ytsearch(ctx) {
    const page = await boot(ctx);
    await frost(page);
    await page.fill('#librarySearch', 'mr blue sky electric light orchestra');
    await page.press('#librarySearch', 'Enter');
    await sleep(6000);
    await save(page, 'youtube-search', '.player-area', 8);
  },
  async addsong(ctx) {
    const page = await boot(ctx);
    await page.click('#modifyLibraryBtn');
    await sleep(600);
    await page.fill('#songUrl', 'https://www.youtube.com/watch?v=1UjLFMg18cY');
    await sleep(2500);
    await save(page, 'add-song', '#libraryModificationModal .ui-modal', 0);
    await page.click('#closeLibraryModal');
    await page.evaluate(() => musicPlayer.openShareLink('songs'));
    await sleep(1200);
    await page.evaluate(() => document.querySelectorAll('.share-pick input').forEach((box, i) => {
      box.checked = i === 0 || i === 3 || i === 5;
    }));
    await page.dispatchEvent('.share-picks', 'change');
    await sleep(400);
    await save(page, 'share-songs', '.ui-overlay:last-of-type .ui-modal', 0);
  },
  async global(ctx) {
    const page = await boot(ctx);
    await frost(page);
    await page.click('#findSongsBtn');
    await sleep(6000);
    await page.fill('#globalLibraryDebouncedSearchBar', 'queen');
    await sleep(4000);
    await save(page, 'global-library-search');
    await page.click('.global-library-suggestion-artist-card');
    await sleep(5000);
    await save(page, 'global-library-artist');
    await page.evaluate(() => musicPlayer.openBillboardHot100Modal());
    await sleep(4000);
    await save(page, 'billboard-chart');
  },
  async mixlab(ctx) {
    const page = await boot(ctx);
    await page.click('#findSongsBtn');
    await sleep(4000);
    await page.evaluate(() => {
      musicPlayer.mixLab.seeds = [ 'Starboy', 'Take On Me' ].map(name => musicPlayer.mixLabSongSeed(musicPlayer.songLibrary.find(s => s.name === name)));
      musicPlayer.toggleMixLabMood('Road trip');
    });
    await page.click('#mixLabMakeBtn');
    await page.waitForSelector('.mix-lab-row[data-mix-key]', { timeout: 30000 });
    await sleep(4000);
    await page.evaluate(() => {
      const main = document.querySelector('.find-songs-main-content');
      main.scrollTop += document.getElementById('mixLab').getBoundingClientRect().top - main.getBoundingClientRect().top - 16;
    });
    await page.mouse.move(0, 0);
    await sleep(600);
    await save(page, 'mix-lab');
  },
  async playlists(ctx) {
    const page = await boot(ctx);
    await page.evaluate(() => musicPlayer.switchTab('playlists'));
    await sleep(1200);
    await page.hover('#playlistContainer .playlist-shelf-tile:nth-child(2)');
    await sleep(500);
    await save(page, 'playlists-tab', '.player-area', 8);
    await page.fill('#playlistSearch', 'queen');
    await page.mouse.move(0, 0);
    await sleep(1200);
    await save(page, 'playlists-search', '#playlists', 8);
    await page.fill('#playlistSearch', '');
    await page.click('#artistPlaylistBtn');
    await sleep(1500);
    await page.hover('.artist-pick-list .artist-row');
    await sleep(500);
    await save(page, 'artist-playlist', '.ui-modal', 0);
    await page.keyboard.press('Escape');
    await page.evaluate(() => musicPlayer.openPlaylistEditModal(musicPlayer.playlists.find(p => p.name === 'Road Trip').id));
    await sleep(1200);
    await page.hover('.ple-list .ple-row:nth-child(2)');
    await sleep(400);
    await save(page, 'playlist-edit', '.ui-modal', 0);
    await page.keyboard.press('Escape');
    await page.evaluate(() => musicPlayer.switchTab('library'));
    await frost(page);
    await page.fill('#librarySearch', 'o');
    await sleep(1200);
    const card = page.locator('#songLibrary .song-item').nth(2);
    await card.hover();
    await card.locator('.playlist-add-btn').click({ force: true });
    await sleep(1000);
    await save(page, 'add-to-playlist');
  },
  async sidebar(ctx) {
    const page = await boot(ctx);
    await page.evaluate(async () => {
      const pl = musicPlayer.playlists.find(p => p.name === 'Road Trip');
      musicPlayer.playPlaylist(pl.id);
      await new Promise(r => setTimeout(r, 2500));
      musicPlayer.ytPlayer.seekTo(50, true);
    });
    await sleep(1000);
    await page.evaluate(() => {
      musicPlayer.showSidebar();
    });
    await sleep(900);
    await frost(page);
    const items = page.locator('#sidebarPlaylistSongs .sidebar-song-item');
    if (await items.count() > 3) {
      const b = await items.nth(3).boundingBox();
      await page.mouse.move(b.x + 30, b.y + b.height / 2);
      await page.mouse.down();
      await sleep(700);
      await page.mouse.up();
    }
    await sleep(600);
    await save(page, 'sidebar');
    await page.evaluate(() => musicPlayer.togglePlaylistSidebarMode());
    await sleep(1200);
    await save(page, 'sidebar-expanded');
    await page.evaluate(() => musicPlayer.togglePlaylistSidebarSide());
    await sleep(1200);
    await save(page, 'sidebar-glass');
  },
  async queue(ctx) {
    const page = await boot(ctx);
    await play(page, 'Dreams', 80);
    await page.evaluate(() => {
      const p = musicPlayer;
      p.clearQueue?.();
      p.songQueue = [];
      const get = n => p.songLibrary.find(s => s.name === n);
      p.addToQueue(get('Bohemian Rhapsody'));
      p.addToQueue(get('Hello'), 2);
      p.addToQueue(get('Numb'));
      p.addLoopBlock();
      p.addToQueue(get('Viva La Vida'));
      p.addStopBlock();
    });
    await sleep(2500);
    await page.keyboard.press('KeyY');
    await sleep(1000);
    await save(page, 'queue', '#qv2-panel', 0);
    await page.keyboard.press('Escape');
    await page.evaluate(() => { document.getElementById('qv2-backdrop')?.remove(); musicPlayer.songQueue = []; musicPlayer.saveQueue(); musicPlayer.updatePlayerUI(); });
    await sleep(300);
  },
  async transport(ctx) {
    const page = await boot(ctx);
    await page.evaluate(async () => {
      const pl = musicPlayer.playlists.find(p => p.name === 'Classics');
      musicPlayer.playPlaylist(pl.id);
      await new Promise(r => setTimeout(r, 2500));
      musicPlayer.ytPlayer.seekTo(30, true);
    });
    await sleep(800);
    await frost(page);
    await page.hover('#nextBtn');
    await sleep(1200);
    const vp = page.viewportSize();
    await page.screenshot({ path: path.join(OUT, 'transport-preview.jpg'), type: 'jpeg', quality: 82, clip: { x: 340, y: vp.height - 360, width: 600, height: 360 } });
    console.log('saved transport-preview');
  },
  async nowplaying(ctx) {
    const page = await boot(ctx);
    await play(page, 'Bohemian Rhapsody', 45);
    await page.evaluate(() => musicPlayer.switchTab('nowplaying'));
    await sleep(1500);
    await save(page, 'now-playing');
  },
  async lyrics(ctx) {
    const page = await boot(ctx);
    await play(page, HYMN, 47);
    await page.evaluate(() => musicPlayer.switchTab('lyrics'));
    await sleep(2200);
    await save(page, 'lyrics-tab', '.player-area', 8);
    await page.evaluate(() => musicPlayer.openLyricsModePicker());
    await sleep(900);
    await save(page, 'lyrics-styles', '.lyrics-mode-modal', 0);
    for (const mode of ['verse', 'cards', 'mirror', 'stanza', 'flow']) {
      await page.evaluate(m => { document.querySelectorAll('.lyrics-mode-modal').forEach(x => x.closest('.ui-overlay')?.remove()); musicPlayer.lyricsModeDialog = null; musicPlayer.openLyricsStage(m); }, mode);
      await sleep(2600);
      await save(page, 'lyrics-stage-' + mode);
      await page.evaluate(() => musicPlayer.closeLyricsStage());
      await sleep(500);
    }
  },
  async lyricsmaker(ctx) {
    const page = await boot(ctx);
    const id = await page.evaluate(name => musicPlayer.songLibrary.find(s => s.name === name).id, HYMN);
    await page.evaluate(songId => musicPlayer.openLyricsEditor(songId, { text: '' }), id);
    await page.waitForSelector('.lyr-overlay .lyr-text');
    await page.fill('.lyr-overlay .lyr-text', LYRICS.split('\n').map(line => line.replace(/\s*\[[^\]]*\]$/, '')).join('\n'));
    await page.evaluate(() => { const box = document.querySelector('.lyr-overlay .lyr-text'); box.setSelectionRange(0, 0); box.scrollTop = 0; box.blur(); });
    await sleep(600);
    await save(page, 'lyrics-editor', '.lyr-overlay .ui-modal', 0);
    await page.evaluate(() => document.querySelector('.lyr-overlay .ui-modal__close').click());
    await page.evaluate(() => document.querySelector('.lyr-overlay .ui-modal__close')?.click());
    await page.evaluate(songId => musicPlayer.openLyricsEditor(songId, { step: 'timing' }), id);
    await page.waitForSelector('.lyr-overlay .lyr-timing:not([hidden])');
    await sleep(5000);
    await page.evaluate(() => document.querySelectorAll('.lyr-overlay .lyr-row')[3]?.click());
    await sleep(1200);
    await save(page, 'lyrics-editor-timing', '.lyr-overlay .ui-modal', 0);
  },
  async songedit(ctx) {
    const page = await boot(ctx);
    await page.evaluate(name => musicPlayer.openSongEditModal(musicPlayer.songLibrary.find(s => s.name === name).id), HYMN);
    await sleep(1200);
    await save(page, 'song-edit', '.ui-overlay:last-of-type .ui-modal', 0);
  },
  async settings(ctx) {
    const page = await boot(ctx);
    await page.click('#settingsButton');
    await sleep(1500);
    await save(page, 'settings-home', '#settingsModal .ui-modal', 0);
    const open = async tab => {
      await page.evaluate(name => musicPlayer.showSettingsSection(name), tab);
      await sleep(900);
    };
    const back = async () => {
      await page.click('#settingsBackBtn');
      await sleep(400);
    };
    await open('theme');
    await page.click('#themeEditBtn');
    await sleep(800);
    await frost(page);
    await page.selectOption('#themeMode', 'custom');
    await sleep(800);
    await save(page, 'theme-panel');
    await page.click('.theme-panel .float-panel__foot .ui-btn');
    await sleep(400);
    await page.click('#settingsButton');
    await sleep(1000);
    for (const tab of ['visualizer', 'offline', 'recommendation', 'keybinds', 'data']) {
      await open(tab);
      await save(page, 'settings-' + tab, '#settingsModal .ui-modal', 0);
      await back();
    }
    await open('battery');
    await page.evaluate(() => {
      musicPlayer.batterySaver = { on: true, level: 2, features: musicPlayer.getBatteryLevelFeatures(2) };
      musicPlayer.renderBatterySaverControls();
    });
    await sleep(400);
    await save(page, 'settings-battery', '#settingsModal .ui-modal', 0);
  },
  async glass(ctx) {
    const page = await boot(ctx);
    await play(page, 'Take On Me', 41);
    await page.evaluate(async tint => {
      await musicPlayer.updateAppearance({ surfaceStyle: 'glass', glassTint: tint, glassBlur: 12, glassSat: 170, backgroundAlbumArt: false, backgroundDim: 30, backgroundBlur: 0, backgroundFit: 'cover' });
      musicPlayer.switchTab('library');
    }, Number(process.env.GLASS_TINT || 12));
    await sleep(3000);
    await save(page, 'glass-mode');
  },
  async modals(ctx) {
    const page = await boot(ctx);
    await play(page, 'Uptown Funk', 45);
    await pause(page);
    await page.evaluate(() => musicPlayer.setAppTimer(30));
    await sleep(600);
    await page.click('#timerButton');
    await sleep(800);
    await save(page, 'timer', '#timerModal .ui-modal', 0);
    await page.click('#closeTimerModal');
    await page.evaluate(() => musicPlayer.clearAppTimer());
    await sleep(400);
    await page.evaluate(() => musicPlayer.openDisguiseModal());
    await sleep(900);
    await save(page, 'disguise', '.ui-overlay .ui-modal:visible', 0).catch(async () => save(page, 'disguise'));
    await page.keyboard.press('Escape');
    await page.evaluate(() => musicPlayer.disguiseDialog?.close?.());
    await sleep(500);
    await page.evaluate(async () => { musicPlayer.listeningStatsEnabled = true; await musicPlayer.saveListeningStatsSetting(); });
    await page.click('#statsButton');
    await sleep(1500);
    await save(page, 'stats', '#statsModal .ui-modal', 0);
    const row = page.locator('#statsModal [role=button], #statsModal [tabindex]').nth(1);
    if (await row.count()) {
      await row.click();
      await sleep(1500);
      await save(page, 'stats-song', '.ui-overlay:last-of-type .ui-modal', 0).catch(() => {});
    }
  },
  async modals2(ctx) {
    const page = await boot(ctx);
    await play(page, 'Uptown Funk', 45);
    await pause(page);
    await page.click('#discordButton');
    await sleep(1000);
    await save(page, 'discord', '#discordRpcModal .ui-modal', 0);
    await page.evaluate(() => musicPlayer.closeDiscordModal());
    await sleep(300);
    await page.click('#shazamButton');
    await sleep(1000);
    await save(page, 'identify', '#shazamModal .ui-modal', 0);
    await page.keyboard.press('Escape');
    await page.click('#szCloseBtn').catch(() => {});
    await sleep(400);
    await page.click('#downloadButton');
    await sleep(1200);
    await save(page, 'download', '#downloadModal .ui-modal', 0);
    await page.click('#dlCloseBtn').catch(() => {});
    await sleep(400);
    await page.evaluate(() => musicPlayer.showRecentlyPlayedModal());
    await sleep(1000);
    await save(page, 'recently-played', '#recentlyPlayedModal .ui-modal', 0);
  },
  async video(ctx) {
    const page = await boot(ctx);
    await play(page, HYMN, 60);
    await page.keyboard.press('KeyU');
    await sleep(2500);
    await save(page, 'video-mode');
    await page.keyboard.press('KeyU');
    await sleep(500);
  },
  async extras(ctx) {
    const page = await boot(ctx);
    await page.click('[data-library-section="favorites"] .lib-sec__btn:not(.ui-btn--primary)');
    await sleep(1200);
    await save(page, 'favourites-all', '.player-area', 8);
    await page.click('[data-library-section="favorites"] .lib-sec__btn:not(.ui-btn--primary)');
    await sleep(500);
    await page.click('.tab[data-tab="lyrics"]', { button: 'right' });
    await sleep(900);
    await save(page, 'lyrics-library', '.ui-overlay:last-of-type .ui-modal', 0);
    await page.keyboard.press('Escape');
    await page.evaluate(() => document.querySelectorAll('.ui-overlay').forEach(o => { if (getComputedStyle(o).display !== 'none' && !o.id) o.remove(); }));
    await sleep(400);
    await page.evaluate(() => musicPlayer.samplePlayTemporarySong('https://www.youtube.com/watch?v=1UjLFMg18cY'));
    await sleep(4000);
    await save(page, 'preview-player', '#tempSongModal .ui-modal, #tempSongModal > div', 0);
  },
  async visualizer(ctx) {
    const page = await boot(ctx);
    await play(page, 'Uptown Funk', 45);
    await page.evaluate(() => musicPlayer.updateAppearance({ backgroundDim: 45 }));
    for (const style of ['radial', 'ribbon']) {
      await page.evaluate(s => { musicPlayer.setVisualizerStyle(s); musicPlayer.switchTab('nowplaying'); }, style);
      await sleep(2500);
      await save(page, 'visualizer-' + style);
    }
    await page.evaluate(() => musicPlayer.setVisualizerStyle('bars'));
    await sleep(300);
  },
  async lite(ctx) {
    const page = await ctx.newPage();
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.addInitScript(names => {
      const wav = () => {
        const seconds = 200;
        const view = new DataView(new ArrayBuffer(44 + seconds * 8000));
        [ 'RIFF', 'WAVE', 'fmt ', 'data' ].forEach((tag, i) => [ ...tag ].forEach((char, k) => view.setUint8([ 0, 8, 12, 36 ][i] + k, char.charCodeAt(0))));
        view.setUint32(4, 36 + seconds * 8000, true);
        view.setUint32(16, 16, true);
        view.setUint16(20, 1, true);
        view.setUint16(22, 1, true);
        view.setUint32(24, 8000, true);
        view.setUint32(28, 8000, true);
        view.setUint16(32, 1, true);
        view.setUint16(34, 8, true);
        view.setUint32(40, seconds * 8000, true);
        new Uint8Array(view.buffer, 44).fill(128);
        return new File([ view.buffer ], 'song.wav', { type: 'audio/wav' });
      };
      const handle = { queryPermission: async () => 'granted', requestPermission: async () => 'granted', getFile: async () => wav() };
      const result = Object.getOwnPropertyDescriptor(IDBRequest.prototype, 'result');
      Object.defineProperty(IDBRequest.prototype, 'result', {
        get() {
          const value = result.get.call(this);
          if (Array.isArray(value)) {
            value.forEach(row => {
              if (names.includes(row?.name) && row.videoId) {
                row.localFileHandle = handle;
              }
            });
          }
          return value;
        }
      });
    }, [ 'Believer', 'Bohemian Rhapsody', 'Dreams', 'Get Lucky', 'Hotel California', 'Starboy', 'Take On Me', 'Viva La Vida' ]);
    await page.goto(BASE + '/lite.html');
    await sleep(1500);
    await page.click('.song-item:has-text("Believer")');
    await sleep(2500);
    await save(page, 'lite');
  },
  async songpage(ctx) {
    const page = await ctx.newPage();
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto('https://sweetescape.vercel.app/song/1UjLFMg18cY');
    await sleep(5000);
    await save(page, 'song-page');
  },
  async karaoke(ctx) {
    const page = await boot(ctx);
    await play(page, HYMN, 5);
    const url = await page.evaluate(async name => {
      await loadKaraokeShareDependencies();
      const s = musicPlayer.songLibrary.find(x => x.name === name); return musicPlayer.generateKaraokeURL(s, s.lyrics);
    }, HYMN);
    await pause(page);
    console.log('karaoke url', url && url.slice(0, 80));
    if (url) {
      const u = new URL(url);
      const kp = await ctx.newPage();
      await kp.setViewportSize({ width: 1280, height: 1000 });
      await kp.route(u => /\/karaoke\/[^.]+$/.test(u.pathname), r => r.fulfill({ path: path.join(root, 'public', 'karaoke.html'), contentType: 'text/html' })); await kp.goto(url);
      await sleep(6000);
      await kp.screenshot({ path: path.join(OUT, 'karaoke-page.jpg'), type: 'jpeg', quality: 80 });
      console.log('saved karaoke-page');
      await kp.click('#playPauseBtn');
      await sleep(14000);
      await kp.click('#fullscreenBtn');
      await sleep(1500);
      await kp.screenshot({ path: path.join(OUT, 'karaoke-fullscreen.jpg'), type: 'jpeg', quality: 80 });
      console.log('saved karaoke-fullscreen');
    }
  }
};

(async () => {
  const ctx = await chromium.launchPersistentContext(PROFILE, {
    viewport: { width: 1280, height: 800 },
    serviceWorkers: 'block',
    args: [ '--autoplay-policy=no-user-gesture-required' ]
  });
  await seed(ctx);
  await writeLook(ctx);
  for (const [name, fn] of Object.entries(scenes)) {
    if (only.length && !only.includes(name)) continue;
    try {
      await fn(ctx);
    } catch (e) {
      console.log('FAILED', name, e.message.split('\n')[0]);
    }
    for (const p of ctx.pages()) await p.close().catch(() => {});
    await writeLook(ctx);
  }
  await ctx.close();
  fs.rmSync(PROFILE, { recursive: true, force: true });
})();
