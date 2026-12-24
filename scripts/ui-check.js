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

(async () => {
  const browser = await chromium.launch();
  for (const theme of ['dark', 'light']) {
    const { page, errors } = await openApp(browser, theme);
    await toolbarIcons(page);
    await iconsRender(page, `the main page (${theme})`);
    await pairedSpeedControls(page);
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
