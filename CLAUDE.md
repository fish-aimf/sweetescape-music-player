# SweetEscape Music Player — working notes

Static site, no build step. Everything ships from `public/` and is deployed by Vercel.
There is no bundler, no package.json, no test suite. Edit the file, reload the page.

## Layout

| Path | What it is |
|---|---|
| `public/index.html` | The whole app's markup, including every modal (~1.4k lines) |
| `public/script.js` | One class, `AdvancedMusicPlayer`, plus a module-level `UI` factory (~24k lines, 1 MB) |
| `public/style.css` | Feature styles. Machine-formatted: selectors are merged into shared groups, so one class's rules are scattered across many blocks |
| `public/ui-system.css` | Design system. Loads **after** style.css and is authoritative for shared chrome |
| `public/karaoke.html` + `karaoke-styles.css` + `karaoke-player.js` + `karaoke-encoder.js` | Standalone karaoke share page |
| `public/lite.html` + `lite.js` + `lite.css` | SweetEscape Lite at `/lite`: offline songs, playlists and lyrics only. Reads `MusicPlayerDB` and never writes to it; keep it free of anything that needs the network |
| `public/manifest.webmanifest` + `public/icons/` | Makes the app installable (Chrome/Edge); Lite is a shortcut on the icon. Icons are PNGs rendered from `favicon.svg` |
| `public/sw.js` | Service worker. `STATIC_ASSETS` must list any new top-level asset; `NETWORK_ONLY_PREFIXES` lists paths it must never cache |
| `public/introduction.html`, `public/tutorial.html` | Static SEO pages served at `/introduction` and `/tutorial`, styled by `public/learn/learn.css`, screenshots in `public/learn/shots/` |
| `public/lyrics-editor/` | The lyrics editor (`editor.js` module, `editor.css`), loaded with `import()` by `openLyricsEditor()` the first time someone adds or edits lyrics. Precached by `sw.js` so it works offline. Timed lyrics are stored as standard LRC, `[mm:ss.cc]text` per line. The old `text [m:ss.cc]` form is still read everywhere (old backups, Lite before the app has run) and `normalizeLyricsText()` converts it on load and on every save; every reader goes through `parseTimedLyrics()` (`lite.js`, `lyric-player.html` and `editor.js` carry their own copy of the same regexes) |
| `public/lrclib/` | Share to LRCLIB (`publish.js`, `publish.css`, `pow-worker.js`), loaded with `import()` from the lyrics editor's Share button. Never cached (`/lrclib/` is network-only in `sw.js` and `no-store` in `vercel.json`). The browser looks LRCLIB up directly and solves the proof of work in Web Workers; `api/lrclib.js` relays the challenge and the publish, because LRCLIB's CORS does not allow the `X-Publish-Token` header. The relay re-validates the LRC and refuses a track LRCLIB already has timings for. The public LRCLIB app id lives in `api/_lib/lrclib.js` and `publish.js` |
| `public/guide/` | Guide mode (`guide.js` module, `guide.json` content, `guide.css`). Fetched only on Alt+Shift+G or `/?guide`, never cached |
| `public/share/` | Share links, loaded with `import()` from `openShareLink()` only when someone shares or opens one. `settings.js` handles `/settings/…` and `/theme/…`, `lists.js` handles `/queue/…` and `/mix/…`, `songs.js` handles `/playlist/…` (picked songs and playlists; zlib `deflate` so `api/playlist-card` can read it) and its picker in Settings, Share, `common.js` holds the codec and dialogs, `share.css` the styles. `checkIncomingLink()` routes those paths plus `/add?url=`, `/search?q=` and bare `/settings`; each path needs a rewrite in `vercel.json` and an entry in `APP_ROUTES` in `sw.js`, which serves the cached app shell for them without caching the link. `vercel.json` sends `/share/*` `no-store` and the service worker skips it. A new setting in the `settings` store is shared automatically if it is a boolean, number or short word; objects, arrays, colours and anything device-specific need an entry in `KIND`, a cleaner, or `DEVICE_KEYS` |
| `api/` | Vercel serverless functions (`youtube`, `deezer`, `lyrics`, `lrclib`, `shazam`, `download`, `count`, `access`, `song/[videoId]`, `youtube-iframe-api`, `playlist-card`). `playlist-card` answers `/playlist/…` only for link-preview crawlers (a user-agent rewrite in `vercel.json`); people still get `index.html` |
| `rpc/` | SweetEscape RPC, the Discord tray app (`sweetescape_rpc.pyw`) with hash-pinned requirements. Released as an exe by `.github/workflows/rpc-release.yml` on an `rpc-vX.Y.Z` tag; bump `VERSION` there and `DISCORD_APP_VERSION` in `script.js` together, but deploy the `script.js` change only after the release is published. The Windows exe ships without Pillow (`icon.ico` through `IconFile`; macOS and Linux still need Pillow), so install with `--no-deps`. `rpc-audit.yml` checks the pins against OSV. Read `rpc/README.md` before changing what it accepts |
| `public/llms.txt` | Plain-text summary of the site for AI assistants; keep it in step with `introduction.html` |
| `vercel.json` | Rewrites + `Cache-Control`. `script.js`, the CSS and the favicon keep fixed names, so they are sent `max-age=0, must-revalidate`; never mark them `immutable` or clients stay stale. New versions reach open tabs through `SW_UPDATED` and the Refresh prompt (`showUpdatePrompt`) |
| `CODEMAP.md` | **Generated** index of every method, element alias and dialog — read this before searching `script.js` |
| `ARCHITECTURE.md` | Class overview and the full UI design system reference |
| `FUTURE.md` | Planned work that has not started, with reasons, pointers and done-when checks. Read the matching entry before starting one, remove it when it ships, and add worthwhile ideas you decide not to build now |
| `scripts/` | Dev tooling (below) + `update-billboard.js`, run by a GitHub Action |
| `archive/` | Outdated reference copies, not deployed. `scriptforcoding.js` is an old commented `script.js` — don't edit it or treat it as current |

## Working in parallel

The user wants independent features built at the same time by separate agents and shipped as each one is ready. This
is a standing request to delegate; do not wait to be asked again.

**When:** two or more features or fixes that can be built independently, including ones that arrive while others are
running. Do a single small change yourself: starting an agent costs more than the edit. Agents you start do their own
task and do not start more agents.

**The main session coordinates**

1. Look at the code briefly first, so each brief names the files, methods and cause instead of making the agent search.
2. Give each agent its own worktree and branch, made with plain git in the scratchpad:
   `git worktree add -b <branch> "$SCRATCHPAD/wt-<name>" main`. The Agent tool's `isolation: "worktree"` has failed here
   with "Could not read the repository git config".
3. Group by the code touched, not by request: two icon fixes in one CSS block are one agent. If one feature builds on
   another, tell both agents, name the shared methods, and have the second merge the first's branch.
4. Choose the model and effort by risk: Sonnet at medium for small visual fixes, Opus at medium for features, Opus at high
   for security, releases and measurements.

**Each brief says:** the user's own words, where the code is, the wanted behaviour, what is out of scope and who has
it, its worktree path, its own dev server port (`node scripts/dev-server.js 4181`), the checks to run, and what to report.
Agents commit to their branch and never push. They leave `public/changelog.md`, `current-version.txt` and `CODEMAP.md`
alone, because every branch would conflict there.

**Merging, one feature at a time as it finishes**

1. Read the diff and look at the screenshots; do not rely on the report alone.
2. `git merge --squash <branch>`, add the changelog line, run `node scripts/codemap.js`, then the checks in "Verifying a
   change" on the merged code. After combining branches that touch the same code, rerun those features' own tests too.
3. Commit as `vX.Y.Z`, `git pull --rebase` (the version workflow pushes a commit after each release), and push.
4. Remove the worktree and branch once pushed, after checking that nothing in it is uncommitted.

A desktop app release (an `rpc-v*` tag) is public and always needs the user's go-ahead.

## Saving tokens

Everything an agent reads stays in its context and is paid for again on later turns, so read less and return less.
Parallel agents save time, not tokens: each starts from nothing and used 60k to 200k tokens in past sessions.

- **Never open `public/script.js` whole.** It is 1 MB, and about 95 of its lines are longer than 300 characters (up to
  6.6 KB), so one careless `grep -n` can dump tens of kilobytes. Use `grep -o` or pipe through `cut -c1-200`, then read a
  range: `sed -n '1200,1260p'`. The same goes for `style.css` (240 KB).
- **Search `CODEMAP.md`, don't read it all** (29 KB): `grep -i -o '.\{0,60\}download.\{0,60\}' CODEMAP.md`. It indexes every method by
  topic, the `this.elements` keys whose names differ from their DOM id, and every dialog id with its line in
  `index.html`. Regenerate it with `node scripts/codemap.js` (<1s) if it looks stale.
- **Read only the section you need** of `ARCHITECTURE.md` and `rpc/README.md`: list the headings with `grep -n '^##'` first.
- **Batch and trim:** put related lookups in one command, run independent calls together, and end noisy commands with
  `| tail -5`, `--stat` or a count. Print failures, not every pass.
- **Keep images few.** Join screenshots into one contact sheet, and open a full-size one only when a detail matters.
- **Put facts in the brief.** A cause and line numbers found once by the coordinator save every agent the same search. Tell an
  agent which part of a doc to read, and ask for a short report.
- **Continue an agent** with `SendMessage` for follow-ups on its own work instead of starting a new one.
- **Don't poll.** Background commands and agents announce when they finish.
- **Keep this file short.** It is loaded in every session: put detail in `ARCHITECTURE.md` and leave a pointer here.

## House rules

- **No comments** in source files — none of the CSS, JS or HTML carries them. Do not add any.
- **No unused CSS.** Every selector must resolve to something in the HTML or JS.
- Every change gets a version bump: append one line to `public/changelog.md` ending in
  `vX.Y.Z`, and commit with `vX.Y.Z: <summary>`. `current-version.txt` is regenerated by
  the `Update Version File` workflow from the last version in the changelog — matching it
  by hand is fine but not required.
- Commit on `main`. Attribution trailer per the session reminder.
- Regenerate `CODEMAP.md` when you add, remove or rename a method.
- **No `console.log`** in shipped code. Use `console.warn` / `console.error` only for a real
  problem the user or a developer should see.

## API caching and quota

The YouTube key rotation pool is large and in practice never runs dry, so be generous with YouTube
usage (its rate limit only stops runaway scripts). Repeats are still served from Vercel's edge:

- `api/youtube.js`, `api/deezer.js` and `api/lyrics.js` set `s-maxage` on successful
  responses only. Errors, quota failures and Deezer's `artist_radio` (random on purpose, it
  powers Mix Lab's New picks) are never cached. Keep that split when adding a type.
- `api/lyrics.js` tries LRCLIB (free, often timed; first by the full title with only noise like "(Official Video)" removed, then by exact duration, and a words-only match is swapped for a timed record of the same song within 3 s and with no extra Remix/Live-style words; sends the `Lrclib-App-Id` header from `api/_lib/lrclib.js`; the client adds `v=2` so answers cached before that logic are skipped), then the RapidAPI services in quota order (Musixmatch scraper,
  Genius22, Genius Song Lyrics, lyrics.ovh, Musixmatch Song Lyrics), all inside an 8.5 s budget. One
  `RAPIDAPI_KEY_n` works for every RapidAPI service; a key that answers 401/403/429 is benched per host for an
  hour, a provider that errors or times out is benched for five minutes. A 404 is edge-cached only when every
  provider answered "not found". `cleanLyrics()` drops Genius section tags like `[Chorus]`.
- Every lyrics lookup goes through `fetchLyrics()`, which checks `lyricsNetworkBlock()` first: with Offline songs
  only on (or the browser offline) it sends nothing and says why.
- The edge cache keys on the full URL, so a cacheable request must be deterministic.
  YouTube calls take their first key from `youtubeKeyIndexFor(query, attempt)` (a hash of
  the query) and only randomise retries. Never put `Math.random()` or a timestamp in a
  cacheable API URL.
- A key that answers 403 goes into `exhaustedYouTubeKeys` and is skipped for the session.
- Third-party scripts are pinned to exact versions and an exact file (`@supabase/supabase-js@2.118.0/dist/umd/supabase.js`,
  `pako@2.1.0/dist/pako.min.js`) with a Subresource Integrity hash. `loadScriptOnce()` refuses a remote
  URL that has no entry in `SCRIPT_INTEGRITY`; static `<script>`/`<link>` tags to a CDN carry
  `integrity` + `crossorigin="anonymous"`. Hash with
  `curl -sL URL | openssl dgst -sha384 -binary | openssl base64 -A`. GitHub Actions are pinned to a
  commit SHA, never a tag.
- `api/youtube`, `deezer`, `lyrics`, `lrclib`, `shazam`, `download` and `count` call `rateLimit(req, res, name)`
  from `api/_lib/rate-limit.js` before going upstream. Limits per IP live in `RULES`: an in-memory
  token bucket per instance (zero latency) plus, for the RapidAPI-backed ones, an hourly counter in the
  `VISITOR_KV` Upstash store that fails open after 400 ms. Edge-cached hits never reach the function, so
  only misses count. Limits are set well above what a person can click, including bulk downloads; a
  limited reply is `429 { error: 'rate_limited', retryAfter }` with `Retry-After`, and the download queue
  waits and retries on it instead of failing. Keep new limits that generous.
- Access codes lift every limit. They live only in the `RATE_LIMIT_BYPASS_CODES` env var (comma-separated,
  24+ characters, compared as SHA-256; remove one to revoke it). The client keeps the code in localStorage
  `accessCode` (deliberately not in `BACKUP_LOCAL_KEYS` or the `settings` store, so backups and share
  links never carry it) and sends it as `X-SweetEscape-Access`. Call rate-limited endpoints through
  `this.apiFetch()`, not `fetch()`. `/api/access` checks a code and is itself limited.

## Content Security Policy

- `vercel.json` sends a site-wide CSP: scripts only from self, jsDelivr, cdnjs and YouTube, no `eval`,
  no plugins, no foreign `<base>`. `ai-transcriber` keeps the old open policy because it loads
  Puter's unpinned SDK. A new script origin must be added there.
- `index.html` adds a stricter `<meta>` CSP with **no `'unsafe-inline'` for scripts**. Do not add inline
  `<script>` blocks or `on*=` attributes to it or to markup built in `script.js`: they will not run. Use
  `data-call="method"` (+ `data-args="${this.callArgs(a, b)}"`) and list the method in `INLINE_ACTIONS`
  at the bottom of `script.js`, or `data-fallback="url"` on an `<img>`/`<script>` for an error fallback.
- `api/song/[videoId].js` validates the id (`/^[w-]{11}$/`) and allows only its own inline script by
  hash. Keep that script free of interpolated values; pass data through `data-` attributes.
- Values headed for an `href`/`src` from an API go through `safeUrl()` (blocks `javascript:`/`data:`).
  Every interpolation in an HTML template goes through `escapeHtml()`, ids and URLs included.

## Editing: the files are CRLF

Every tracked text file uses CRLF. A patch script that searches for a multi-line string
built with `\n` will silently match nothing — convert the needle and the replacement to
`\r\n` first:

```js
const cr = t => t.split('\r\n').join('\n').split('\n').join('\r\n');
```

The same applies to heredocs and `printf` when appending to `changelog.md`.
Do not add line endings back with `sed -i 's/$/\r/'` on a file without a final newline, such as `script.js`: the stray `\r` at
the end makes git show every line as changed. Check with `git diff --stat` and `git ls-files --eol`.
Note that a `\n` inside a template literal in `script.js` is a **literal two-character
`\n`** in the file, not a newline — those single-line `innerHTML` strings are full of
`\n\t` sequences that must be matched verbatim.

## UI work

Read the "UI Design System" section of `ARCHITECTURE.md` first. Short version:

- Build dialogs from `.ui-overlay` / `.ui-modal` / `.ui-modal__header|__title|__close|__body|__footer`,
  `.ui-btn` (+`--primary|ghost|danger|sm|block`), `.ui-input`, `.ui-card`, `.ui-tab`, `.ui-chip`.
- In JS use the `UI` factory at the top of `script.js`:
  `UI.modal({title, icon, size, className, bodyClassName, dismissible, onClose})` →
  `{overlay, shell, header, heading, body, footer, close, addFooter, open}`,
  and `UI.button(label, {variant, size, icon, block, onClick})`.
- Esc is the rebindable `closeDialog` keybind, handled once in `_onShortcutKey` (see Keyboard shortcuts in
  `ARCHITECTURE.md`). It clears notifications and closes
  the topmost visible `.ui-overlay` by clicking its own `.ui-modal__close`, so every dialog needs
  one. Other layers (menus, the queue, fullscreen views) register with `addDismissLayer(el, close)`
  and drop out when removed from the DOM. Never add a per-dialog Escape listener: one press would
  close two stacked dialogs. A field that uses Esc itself (clear a search) calls `stopPropagation()`.
- **Size in `rem`, never px** (borders, outlines, shadows and blurs excepted). The root font size is fluid, so px
  sizes stop scaling on big screens. Heights come from the flex shell, never `100vh - N`. See "Sizing and the app
  shell" in `ARCHITECTURE.md`, including how JS must read lengths.
- Avoid `:has()` on a container with a big subtree (the library view, `body`, `.main-container`): Chromium then
  restyles it on every DOM change inside, and the progress clock changes text four times a second. Set a class from
  JS instead (`.compact-library-view.has-expanded`, `body.video-fullscreen`).
- Controls that set the same value must agree in direction: a list of values next to a vertical slider puts the
  slider's top value at the top. Value lists in menus read highest first (2x down to 0.25x).
- A shared rule that gives `mask` or `background-color: currentColor` to a class must not sit in a comma group with
  `i` selectors for Font Awesome icons: they render as solid squares or as the wrong glyph.
- Overlays open with `display: flex` (inline style or an existing `.active` class). Never `display: block`.
- Icons are Font Awesome 6.0 **local** (`public/all.min.css`) with an explicit prefix:
  `fas` / `far` / `fab`. FA4/FA5 names like `fa-star-o`, `fa-magic`, `fa-refresh` are gone —
  don't reintroduce them. Karaoke page loads FA from cdnjs instead.

### Cascade gotchas

`style.css` is full of `.someclass button` (0,1,1) rules that outrank a bare `.ui-btn`
(0,1,0). That is why the primitives are written as `.ui-btn, button.ui-btn, a.ui-btn`,
the header parts are scoped `.ui-modal__header .ui-modal__title`, and the legacy alias
uses `.modal button:where(:not(.ui-modal__close)):where(:not(.ui-btn))` — `:where()`
keeps that selector at (0,1,1) so modifiers still win. If a new style "doesn't apply",
check specificity against `style.css` before adding `!important` (there are almost none
in the codebase; keep it that way).

### Glass mode (`data-surface="glass"` on `<html>`)

An element with `backdrop-filter` (or `filter`, `opacity < 1`, `mask`) becomes a *backdrop root*:
a glass popover nested inside it can only blur what is inside that ancestor, so page content
behind the popover shows through sharp. If a glass wrapper contains a dropdown, put the
wrapper's blur on a `::before` (`position: absolute; inset: 0; z-index: -1`) instead, as
`.library-search-wrap` does in `ui-system.css`. Beware that this changes how glass children
look: a child with its own `backdrop-filter` used to sample only the wrapper's tint and now
samples the whole page, so the search input needed an explicit background and no blur to keep
its old colour. Pixel-diff the before/after (serve the old CSS with `page.route`) instead of
eyeballing it. Test glass by setting
`musicPlayer.appearance.surfaceStyle = 'glass'` then `musicPlayer.applyAppearance()`, and walk the
popover's ancestors for those properties rather than trusting a screenshot.

### Text from external APIs

The YouTube Data API returns `snippet.title` / `channelTitle` HTML-escaped. Anything from
an API goes through `decodeHtmlEntities()` **at the ingest point**, then `escapeHtml()`
on the way into markup — never hand-rolled quote replacement, and never `escapeHtml` on
text headed for `textContent` or an input `value`.

## Verifying a change

No test suite. Do this instead:

```bash
node --check public/script.js public/lite.js public/sw.js public/karaoke-player.js public/karaoke-encoder.js
node scripts/audit-css.js      # dead rules, dead selectors inside live groups, orphan @keyframes; clean baseline is 0/0/0
node scripts/codemap.js        # refresh CODEMAP.md
node scripts/dev-server.js     # serves public/ on http://localhost:4173 with the site-wide headers from vercel.json (CSP included)
PLAYWRIGHT_PATH="$SCRATCHPAD/node_modules/playwright" node scripts/ui-check.js   # with the dev server running; must print "UI checks passed"
```

`scripts/ui-check.js` asserts UI rules that broke before without anyone noticing: paired controls for one
value run the same way (the speed list reads 2x at the top, like the slider beside it), no Font Awesome icon is
painted as a box (a mask or a background the colour of the icon), every visible toolbar button shows an icon,
notifications stack without covering the toolbar, and the page loads without errors, in dark and light. When a bug like these is fixed, add a check for it there. Pass a
URL to check another server, e.g. a worktree of an older commit, to confirm a new check fails before the fix.

Then drive the page with Playwright — the only way to catch cascade regressions.
Install it **into the scratchpad**, not the repo (the repo has no package.json):

```bash
npm install --prefix "$SCRATCHPAD" playwright@1.63.0
node "$SCRATCHPAD/node_modules/playwright-core/cli.js" install chromium
```

Write the driver script inside the scratchpad and run it from there — `node -e` from the
repo root cannot resolve `playwright`, and `cd`-ing into the scratchpad in a Bash call
gets reset.

Notes when driving the page:

- Wait ~3s after `load`, then remove the welcome modal: it auto-opens on an empty library.
  `document.querySelectorAll('.welcome-modal').forEach(m => m.remove())`
- `musicPlayer` and `UI` are top-level `const`s, so `typeof window.musicPlayer` is
  `undefined` but `page.evaluate(() => musicPlayer.foo())` works.
- A "Target crashed" or "Page crashed" error from a run that `timeout` cut off means the limit was too short. Rerun it with a
  longer one, or split the script, before suspecting the page.
- A `/api/count` 404 and its `"not found" is not valid JSON` page error are expected
  locally — the serverless functions in `api/` do not run under the static dev server.
- Check both `data-theme="dark"` (default) and `"light"`, and 400px width for overflow.
- `page.route('**/oembed**', …)` stubs the metadata fetches, so the add-song
  and autofill paths can be tested without network or API keys.

## Privacy: no YouTube cookies

The intro and tutorial promise that listening sets no advertising or tracking cookies. Keep it true:

- Every `new YT.Player` passes `host: AdvancedMusicPlayer.YOUTUBE_HOST` (`youtube-nocookie.com`), and plain
  embeds use `youtube-nocookie.com/embed/`. The karaoke page and `api/song/[videoId].js` do the same.
- Pages load the IFrame API from `/api/youtube-iframe-api`, which re-serves YouTube's loader without its
  `Set-Cookie` headers. The `data-fallback` to `www.youtube.com/iframe_api` (handled by the capturing
  `error` listener in `script.js`) only runs if that function fails. Never point a script tag at `www.youtube.com` directly.
- Verify with a fresh Playwright context: play a song, then `context.cookies()` should hold nothing for
  `youtube.com` or `doubleclick.net`. The function does not run under the dev server, so stub
  `/api/youtube-iframe-api` with `route.fulfill` using the upstream body.

## Guide mode and the docs pages

- `script.js` only carries `setupGuideHotkey()` and `openGuide()`. Everything else lives in `public/guide/`
  and is pulled in with `import()` on demand. Keep it that way: nothing guide-related belongs in the
  always-loaded bundle.
- Guide text is data. To explain a new control, add a spot to `guide.json` (`target` selector, `title`,
  `body`, optional `keys`, `tips`, `prepare`, `fallback`). Put its id in `tour` only if the step-by-step
  tour should stop there; every spot with a `target` is used by Point and ask. `prepare` understands
  `tab`, `queue` and `sidebar` only; add new actions in `GuideSession.prepare`/`restorePrepared`.
- `vercel.json` sends `/guide/*` with `Cache-Control: no-store` and the service worker skips it, so a
  content change is live on the next press.
- `introduction.html` shows the live visit count: `/learn/visits.js` reads `/api/count?peek`, which returns the
  count without adding a visit and is edge-cached for five minutes. Keep it when editing the page.
- When a feature changes, update `tutorial.html` (and `introduction.html` if it is a headline
  feature). Regenerate screenshots with the dev server running:
  `PLAYWRIGHT_PATH="$SCRATCHPAD/node_modules/playwright" node scripts/tutorial-shots.js [scene ...]`.
  The theme, layout and background photo come from `scripts/shots-look.json` and `scripts/shots-background.jpg`
  (no personal keys in there: keybinds, search history and the disguise URL stay out); songs and covers are the
  `SONGS` table. Only put public-domain lyrics in it. `frost()` raises the blur where a popover sits over text.
  It seeds a throwaway profile and proxies `/api/*` to production, so YouTube search uses real quota.

## Auditing CSS

`node scripts/audit-css.js` reports only; it never edits. It collects identifier tokens
from the HTML/JS (**not** from any `.css` file, or CSS-only classes look "used"), treats
a comma-group as live if any part is live, and honours *dynamic prefixes* — string
literals ending in `-`, so `'discord-badge state-' + state` keeps `.state-connected`
alive. `@keyframes` are checked against `animation-name` separately. Verify every hit by
hand before deleting.

## Markup balance

`public/index.html` is tag-balanced: every element is opened and closed, `<body>` included.
A tag-balance check should report 0 mismatches. When you restructure markup, compare the parsed
DOM before and after (`DOMParser` in Playwright) rather than trusting indentation.
