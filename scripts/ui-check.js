const { chromium } = require(process.env.PLAYWRIGHT_PATH || 'playwright');

const BASE = process.argv[2] || 'http://localhost:4173/';
const failures = [];
const fail = (check, detail) => failures.push(`${check}: ${detail}`);

async function openApp(browser, theme) {
  const page = await browser.newPage({ viewport: { width: 1400, height: 900 }, serviceWorkers: 'block' });
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.goto(BASE);
  await page.waitForTimeout(3000);
  await page.evaluate(t => {
    document.querySelectorAll('.welcome-modal').forEach(m => m.remove());
    document.documentElement.setAttribute('data-theme', t);
  }, theme);
  return { page, errors };
}

async function pairedSpeedControls(page) {
  await page.click('#speedBtn');
  await page.waitForTimeout(300);
  const slider = page.locator('#speedOptions .speed-fine__slider');
  const box = await slider.boundingBox();
  await page.mouse.click(box.x + box.width / 2, box.y + 2);
  const topOfSlider = Number(await slider.inputValue());
  const { min, max, listTop, listBottom } = await page.evaluate(() => {
    const input = document.querySelector('#speedOptions .speed-fine__slider');
    const rows = [...document.querySelectorAll('#speedOptions .speed-option')].sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top);
    return { min: Number(input.min), max: Number(input.max), listTop: Number(rows[0].dataset.speed), listBottom: Number(rows.at(-1).dataset.speed) };
  });
  const sliderTopIsMax = Math.abs(topOfSlider - max) < Math.abs(topOfSlider - min);
  const listTopIsMax = listTop > listBottom;
  if (sliderTopIsMax !== listTopIsMax) {
    fail('speed menu', `the slider has ${sliderTopIsMax ? max : min}x at the top but the list has ${listTop}x at the top`);
  }
  if (!listTopIsMax) {
    fail('speed menu', `the list should read ${max}x at the top, it reads ${listTop}x`);
  }
  await page.keyboard.press('Escape');
}

async function iconsRender(page, where) {
  const bad = await page.evaluate(() => [...document.querySelectorAll('i.fas, i.far, i.fab')].filter(i => i.getClientRects().length).map(i => {
    const s = getComputedStyle(i);
    const mask = s.maskImage || s.webkitMaskImage || 'none';
    const filled = s.backgroundColor === s.color;
    const glyph = getComputedStyle(i, '::before').content;
    if (mask !== 'none' || filled) return `${i.className} is painted as a box (mask ${mask.slice(0, 30)}, background ${s.backgroundColor})`;
    if (!glyph || glyph === 'none' || glyph === 'normal') return `${i.className} has no glyph`;
    return null;
  }).filter(Boolean));
  [...new Set(bad)].forEach(b => fail(`icons in ${where}`, b));
}

async function toolbarIcons(page) {
  const bad = await page.evaluate(() => [...document.querySelectorAll('.theme-toggle > button')].filter(b => getComputedStyle(b).display !== 'none').filter(b => {
    const icon = b.querySelector('i');
    const r = icon?.getBoundingClientRect();
    return !r || r.width < 4 || r.height < 4;
  }).map(b => b.id));
  bad.forEach(id => fail('toolbar', `#${id} shows no icon`));
}

async function playlistsTab(page, theme) {
  const where = `playlists tab (${theme})`;
  const shown = selector => page.locator(selector).first().isVisible();
  await page.evaluate(() => musicPlayer.switchTab('playlists'));
  await page.click('#newPlaylistBtn');
  await page.click('[data-new="mix"]');
  await page.waitForTimeout(400);
  if (!await shown('#mixLab')) fail(where, 'the mix maker did not open');
  for (const selector of [ '#playlistSearch', '#newPlaylistBtn', '#playlistContainer' ]) {
    if (await shown(selector)) fail(where, `${selector} still shows while the mix maker is open`);
  }
  await iconsRender(page, where);
  await page.keyboard.press('Escape');
  if (await shown('#mixView') || !await shown('#playlistContainer')) fail(where, 'Esc did not go back to the playlists');
  const painted = await page.evaluate(async () => {
    const entry = { name: 'Kept', author: 'Someone', videoId: 'aaaaaaaaaaa', entryId: 1 };
    await musicPlayer.addImportedSongsOneByOne([ { id: 1, name: 'Kept', author: 'Someone', videoId: 'aaaaaaaaaaa' } ]);
    const playlist = await musicPlayer.createPlaylist('UI check', [ entry ]);
    musicPlayer.openPlaylistEditModal(playlist.id);
    const button = document.querySelector('.ple-list .ple-keep');
    const visible = button.getClientRects().length > 0;
    musicPlayer.closePlaylistModal();
    return visible;
  });
  if (painted) fail(where, 'a song already in the library still offers to be added to it');
  await page.evaluate(() => musicPlayer.switchTab('library'));
}

async function visualizerCanvas(page, theme) {
  const { desynchronized, willReadFrequently } = await page.evaluate(() => musicPlayer.visualizer.ctx.getContextAttributes());
  if (desynchronized && willReadFrequently) fail(`visualizer (${theme})`, 'Chrome 159 never shows a canvas that is both desynchronized and willReadFrequently');
}

async function restsInBackground(page, theme) {
  const { away, back } = await page.evaluate(async () => {
    const wait = ms => new Promise(done => setTimeout(done, ms));
    const wasPlaying = musicPlayer.isPlaying;
    musicPlayer.isPlaying = true;
    musicPlayer.startVisualizer();
    document.hasFocus = () => false;
    window.dispatchEvent(new Event('blur'));
    await wait(1200);
    const away = musicPlayer.isVisualizerQueued();
    delete document.hasFocus;
    window.dispatchEvent(new Event('focus'));
    await wait(200);
    const back = musicPlayer.isVisualizerQueued();
    musicPlayer.isPlaying = wasPlaying;
    return { away, back };
  });
  if (away) fail(`background (${theme})`, 'the visualizer keeps running while another window is in front');
  if (!back) fail(`background (${theme})`, 'the visualizer does not start again when the window is back in front');
}

async function waitsWhileHidden(page, theme) {
  const seen = await page.evaluate(() => {
    const m = musicPlayer;
    const name = document.getElementById('currentSongName');
    const { currentSong, isPlaying } = m;
    const before = name.textContent;
    const show = hidden => {
      Object.defineProperty(document, 'hidden', { value: hidden, configurable: true });
      document.dispatchEvent(new Event('visibilitychange'));
    };
    show(true);
    m.currentSong = { id: 'check', queueId: 'check', name: 'Hidden change', author: 'Someone', videoId: 'hiddenCheck' };
    m.isPlaying = true;
    m.updatePlayerUI();
    const hidden = { name: name.textContent === before, title: document.title, canvas: m.visualizer.canvas.width };
    show(false);
    const back = { name: m.elements.currentSongName.textContent, canvas: m.visualizer.canvas.width };
    delete document.hidden;
    m.currentSong = currentSong;
    m.isPlaying = isPlaying;
    m.updatePlayerUI();
    return { hidden, back };
  });
  if (!seen.hidden.name || seen.hidden.canvas) fail(`hidden tab (${theme})`, 'the page is still redrawn while nobody can see it');
  if (!seen.hidden.title.includes('Hidden change')) fail(`hidden tab (${theme})`, 'the tab title does not follow the song');
  if (seen.back.name !== 'Hidden change' || !seen.back.canvas) fail(`hidden tab (${theme})`, 'the page does not catch up when the tab is seen again');
}

async function explorerOffline(page, theme) {
  const titles = await page.evaluate(() => {
    const { hot100, dataSaver } = musicPlayer;
    const saver = { on: dataSaver.on, offline: dataSaver.features.offline };
    const names = () => [ ...document.querySelectorAll('#additionalDetails .additional-details-section') ].map(el => el.dataset.sectionTitle);
    hot100.chart = { date: '2026-01-03', songs: [ { rank: 1, last: 1, peak: 1, weeks: 2, title: 'Song', artist: 'Someone', videoId: 'aaaaaaaaaaa' } ] };
    musicPlayer.renderAdditionalDetails();
    const online = names();
    dataSaver.on = dataSaver.features.offline = true;
    musicPlayer.syncHot100Offline();
    const offline = names();
    dataSaver.on = saver.on;
    dataSaver.features.offline = saver.offline;
    musicPlayer.syncHot100Offline();
    return { online, offline, back: names() };
  });
  const has = (list, name) => list.includes(name);
  if (!has(titles.online, 'Billboard Hot 100') || !has(titles.back, 'Billboard Hot 100')) fail(`explorer (${theme})`, 'the chart is missing while online');
  if (has(titles.offline, 'Billboard Hot 100') || !has(titles.offline, 'Recently Added')) fail(`explorer (${theme})`, 'Recently Added does not replace the chart offline');
}

async function librarySearch(page, theme) {
  const where = `library search (${theme})`;
  const asked = [];
  const track = (title, artist) => ({ title, artist: { id: 1, name: artist }, album: {} });
  await page.route('**/api/deezer**', route => {
    const artist = route.request().url().includes('artist_top');
    route.fulfill({ json: { status: 200, data: { data: artist ? [ track('Deep Cut', 'Zed') ] : [ track('Found Song', 'Zed'), track('Other', 'Zed') ] } } });
  });
  await page.route('**/api/youtube**', route => {
    asked.push(new URL(route.request().url()).searchParams.get('query'));
    route.fulfill({ json: { status: 200, data: { items: [] } } });
  });
  const search = async text => {
    await page.fill('#librarySearch', text);
    await page.waitForTimeout(700);
  };
  const first = () => page.locator('.search-hint__title').first().textContent();
  await page.evaluate(() => {
    musicPlayer.switchTab('library');
    musicPlayer.songLibrary.push(...Array.from({ length: 30 }, (_, i) => ({ id: 100 + i, name: `Zebra ${i}`, author: 'Zed', videoId: `zebra${String(i).padStart(6, '0')}` })));
  });
  await search('zebra');
  const overlap = await page.evaluate(() => {
    const list = document.getElementById('songLibrary');
    list.scrollTop = list.scrollHeight;
    return new Promise(done => requestAnimationFrame(() => requestAnimationFrame(() => done([ ...document.querySelectorAll('.song-item') ].at(-1).getBoundingClientRect().bottom - document.querySelector('.search-hints').getBoundingClientRect().top))));
  });
  if (overlap > 1) fail(where, `suggestions overlap the library matches by ${Math.round(overlap)}px`);
  await search('found song');
  if (await first() !== 'Found Song') fail(where, 'the matching song is not the first suggestion');
  const steady = await page.evaluate(async () => {
    const list = document.getElementById('songLibrary');
    const seen = [];
    const input = document.getElementById('librarySearch');
    input.value = 'found songs';
    input.dispatchEvent(new Event('input'));
    const until = performance.now() + 500;
    while (performance.now() < until) {
      await new Promise(requestAnimationFrame);
      const row = list.querySelector('.search-hint');
      seen.push(row?.querySelector('.search-hint__title').textContent === 'Found Song' && [ row, row.parentElement, row.closest('.search-hints') ].every(el => getComputedStyle(el).opacity === '1'));
    }
    return seen.every(Boolean);
  });
  if (!steady) fail(where, 'suggestions fade or disappear while the next ones load');
  await iconsRender(page, where);
  await page.press('#librarySearch', 'Enter');
  await page.waitForTimeout(500);
  if (asked[0] !== 'Found Song Zed "topic"') fail(where, `a suggested song searched YouTube for: ${asked[0]}`);
  asked.length = 0;
  await search('found song x');
  await page.click('#libYoutubeBtn');
  await page.waitForTimeout(400);
  if (asked.join() !== 'found song x') fail(where, `the YouTube button searched for: ${asked.join()}`);
  await page.fill('#librarySearch', 'quick click');
  await page.click('#libYoutubeBtn');
  await page.waitForTimeout(500);
  if (await page.locator('.search-hint').count()) fail(where, 'suggestions replaced the YouTube results after a quick click');
  await search('zed art');
  await page.locator('.search-hint', { hasText: 'Artist' }).first().click();
  await page.waitForTimeout(400);
  if (await first() !== 'Deep Cut') fail(where, 'an artist did not open their songs');
  await page.evaluate(() => {
    musicPlayer.searchHintsEnabled = false;
  });
  await search('found song');
  if (await page.locator('.search-hint').count()) fail(where, 'suggestions show while they are turned off');
  await search('');
}

async function notificationsStack(page, theme) {
  const messages = [ 'First', 'Second is a longer message that has to wrap when the window is narrow, and it keeps going', 'Same', 'Same' ];
  for (const width of [ 1920, 1280, 400 ]) {
    const where = `notifications (${theme}, ${width}px)`;
    await page.setViewportSize({ width, height: 900 });
    await page.waitForTimeout(300);
    for (const message of messages) {
      await page.evaluate(text => musicPlayer.showNotification(text, 'success'), message);
      await page.waitForTimeout(60);
    }
    await page.waitForTimeout(700);
    const { boxes, buttons, viewport } = await page.evaluate(() => {
      const box = el => {
        const { left, top, right, bottom } = el.getBoundingClientRect();
        return { left, top, right, bottom, name: el.id || el.textContent.slice(0, 20), text: el.textContent };
      };
      const toasts = [...document.querySelectorAll('.notification')].map(el => el.querySelector('.notification__text') || el);
      const visible = [...document.querySelectorAll('.theme-toggle > button')].filter(b => b.getClientRects().length);
      return { boxes: toasts.map(box), buttons: visible.map(box), viewport: innerWidth };
    });
    const overlap = (a, b) => a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom;
    if (boxes.length !== messages.length) fail(where, `${messages.length} were sent but ${boxes.length} are showing`);
    boxes.forEach((toast, i) => {
      buttons.filter(b => overlap(toast, b)).forEach(b => fail(where, `one covers #${b.name} in the toolbar`));
      if (boxes.slice(i + 1).some(other => overlap(toast, other))) fail(where, 'two cover each other');
      if (toast.left < 0 || toast.right > viewport) fail(where, 'one runs off the screen');
    });
    const order = boxes.sort((a, b) => a.top - b.top).map(b => b.text);
    if (order.join('|') !== [...messages].reverse().join('|')) fail(where, 'the newest should be at the top');
    await page.evaluate(() => musicPlayer.dismissNotifications());
    if (await page.locator('.notification').count()) fail(where, 'dismissing leaves some behind');
  }
  await page.setViewportSize({ width: 1400, height: 900 });
}

(async () => {
  const browser = await chromium.launch();
  for (const theme of ['dark', 'light']) {
    const { page, errors } = await openApp(browser, theme);
    await toolbarIcons(page);
    await iconsRender(page, `the main page (${theme})`);
    await pairedSpeedControls(page);
    await playlistsTab(page, theme);
    await visualizerCanvas(page, theme);
    await restsInBackground(page, theme);
    await waitsWhileHidden(page, theme);
    await explorerOffline(page, theme);
    await librarySearch(page, theme);
    await notificationsStack(page, theme);
    await page.evaluate(() => musicPlayer.handleOpenSettings());
    await page.waitForTimeout(300);
    await iconsRender(page, `Settings (${theme})`);
    errors.filter(e => !/not valid JSON/.test(e)).forEach(e => fail(`page error (${theme})`, e));
    await page.close();
  }
  await browser.close();
  const unique = [...new Set(failures)];
  if (unique.length) {
    console.error(`${unique.length} UI check(s) failed:\n` + unique.map(f => `  - ${f}`).join('\n'));
    process.exit(1);
  }
  process.stdout.write('UI checks passed\n');
})();
