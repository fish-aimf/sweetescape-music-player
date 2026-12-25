# SweetEscape RPC

A small tray app that puts the song you're playing on SweetEscape into your Discord status, and
keeps compressed backups of your SweetEscape library on your PC.

Browsers aren't allowed to talk to Discord, so the website sends the song to this app over a
local WebSocket and the app passes it on to the Discord client running on the same PC.

The whole program is [`sweetescape_rpc.pyw`](sweetescape_rpc.pyw), about 1,170 lines of Python.
If you're deciding whether to trust it, that file is the thing to read. This page tells you
where to look.

## Install

**Windows:** download `SweetEscape-RPC.exe` from the
[latest release](https://github.com/fish-aimf/sweetescape-music-player/releases/latest) and run it.
It shows up in the system tray. There is no installer: the exe is the whole app, so put it
wherever you like first (Documents, a Programs folder, etc.).

The exe is not code-signed, so Windows SmartScreen will say "Windows protected your PC" the first
time. Click *More info*, then *Run anyway*. Some antivirus programs also flag PyInstaller apps
in general. If you'd rather not click through that, run it from source instead.

**From source (any OS with Python 3.11+):**

```
pip install --require-hashes --no-deps -r requirements.txt
pythonw sweetescape_rpc.pyw
```

`requirements.txt` already lists everything, so `--no-deps` skips nothing you need. Without it, pip on
Windows stops because pystray asks for Pillow, which the app doesn't use there.

On macOS and Linux use `python3`. The tray icon and Discord status work there too. The
`sweetescape-rpc://` link and *Start with Windows* are Windows-only.

## What it touches

| | |
|---|---|
| Network | Listens on `localhost:9112` only. Nothing outside your PC can reach it. |
| Resources | About 25 MB of memory. No CPU while idle: it only looks for Discord while a SweetEscape tab is open. |
| Internet | None. It makes no web requests, has no telemetry, and never updates itself. |
| Discord | Talks to the Discord app through Discord's local IPC pipe, the same way games do. |
| Files | `%LOCALAPPDATA%\SweetEscape RPC\rpc.log` (connection events and errors, no song titles, capped at 400 KB), `settings.json`, and library backups in the `backups` folder there. |
| Registry | `HKCU\Software\Classes\sweetescape-rpc` (the browser link) and, only if you tick *Start with Windows*, one value under `HKCU\...\CurrentVersion\Run`. Both are per-user; it never asks for admin. |

## Who can talk to it

Only pages served from `https://sweetescape.vercel.app`. Every browser sends an `Origin` header
with a WebSocket connection, and a page cannot fake it. The app refuses any other origin with
HTTP 403 before reading a single message. So a random site you have open can't connect to it
and change your status. See `ORIGINS` and the `origins=` argument passed to `serve()`.

Running with `--dev` also allows `http://localhost:4173`, the local dev server.

What it does *not* protect against: other programs already running on your PC. They can send
any `Origin` they like. But a program like that could just talk to Discord directly, so the
app adds nothing it couldn't already do.

## What a message can do

A connected page can do two things: set your Discord status, and hand over a library backup when
the app asks for one (see below). `build_activity()` is the only place a message turns into
something Discord sees, and it is strict about it:

- Title and artist are cut to Discord's 128-character limit, with control characters removed.
- The YouTube button and link are rebuilt from an 11-character video id. A page cannot put an
  arbitrary link in your profile. The only other button is a fixed link to the SweetEscape site.
- The cover image must be an `https://` URL (Discord fetches it, not your PC). Anything else
  falls back to the video thumbnail.
- Times must be real numbers between 0 and 24 hours.
- Status messages over 4 KB are ignored, and anything over 16 MB closes the connection.

Untick *Show SweetEscape on my status* in the tray menu and the SweetEscape icon and the
*Open SweetEscape* button are left off (`without_branding()`). The heading above your status
still reads "Listening to SweetEscape", because that is the name of the Discord application the
app reports through.

Updates are coalesced to at most one every 4 seconds, which keeps inside Discord's rate limit.
If two tabs are open, the last one to send a song owns the status, and closing the other tab
doesn't clear it.

## Library backups

Browser storage can be lost: a bug, a browser reset, or clearing site data wipes it. So the app
keeps its own copies on your PC.

- **What is in one:** everything SweetEscape stores in the browser. Your library, playlists,
  themes and settings, listening stats, recently played, and player preferences like volume and
  layout. Not thumbnails (they come from YouTube) and not audio files.
- **Offline songs:** browsers never tell a site where a file is on disk, so a backup keeps each
  linked file's name. After a restore the site asks you to pick your music folder and relinks
  every file it finds by name, in subfolders too.
- **When:** on the schedule under *Library backups → Back up automatically* (weekly by default),
  checked when a tab connects and once an hour after that, or straight away with *Back up now*.
  The app asks the open tab for a backup; a tab can't push one on its own.
- **Where:** `%LOCALAPPDATA%\SweetEscape RPC\backups`, as `.json.xz` files named with the date and
  the song and playlist counts. They are plain JSON compressed with xz at its strongest setting,
  so any xz tool can open them. A 2,000-song library takes about 40 KB.
- **How many:** the newest 5, 10 or 30 (your choice, 10 by default). The backup with the most songs
  is never deleted, so a wiped library backing itself up can't push your good copies out. The
  site also refuses to send a backup of an empty library.
- **Restoring:** *Library backups → Restore* lists every backup. Pick one and the app hands it to
  an open SweetEscape tab, opening the site first if needed. The site shows what it is about to
  restore and replaces nothing until you confirm.

`decode_backup()` checks a backup before it is written: valid base64, a complete zlib stream no
bigger than 256 MB unpacked, and JSON with the shape SweetEscape exports. Files are written to a
temporary name and renamed, so a crash never leaves a half-written backup.

## The "Open app?" link

So that the website can start the app for you, it registers a `sweetescape-rpc://` link handler
when it starts. The registry command is just the path to the app plus `--from-browser`:

```
"C:\...\SweetEscape-RPC.exe" --from-browser
```

There's no `%1` in that command, so whatever comes after `sweetescape-rpc://` in a link is never
passed to the program. A link can start the app and that's all. If the app is already running, the
second copy sees the port is taken and exits.

The browser asks before following the link, and offers to always allow it for SweetEscape. You
can turn the link off from the tray menu (*Let the website open this app*).

The site only follows the link when you click *Open app* in its Discord dialog. It never opens
the app by itself.

## Checking a download

Each release is built by [`.github/workflows/rpc-release.yml`](../.github/workflows/rpc-release.yml)
on GitHub's own Windows runners, from the tagged commit, with every dependency pinned by hash in
[`requirements-build.txt`](requirements-build.txt). Nothing is built on anyone's personal machine.

1. Compare the hash with the one on the release page:

   ```
   Get-FileHash .\SweetEscape-RPC.exe -Algorithm SHA256
   ```

2. Check GitHub's signed build record. It proves the file came out of that workflow and names the
   exact commit:

   ```
   gh attestation verify .\SweetEscape-RPC.exe --repo fish-aimf/sweetescape-music-player
   ```

   It's also listed under the repository's *Attestations* tab.

3. Or skip the exe and run the source file, or build it yourself with the same commands the
   workflow runs.

## Reading the code

In order, top to bottom:

- **Settings and logging:** `data_dir`, `setup_logging`, `Settings`.
- **Input checking:** `clean_text`, `https_url`, `seconds`, `video_id`, `build_activity`.
  This is the part to read closely.
- **Discord:** `DiscordLink`. One thread owns the Discord connection, and while a SweetEscape tab is
  open, retries every 10 s if Discord isn't running. With no tab open it sleeps. It pushes the latest
  wanted status.
- **Backups:** `decode_backup`, `pack`, `Backups`. Reading, checking, compressing and pruning.
- **WebSocket:** `Bridge`. Accepts tabs, replies with status messages, hands songs to `DiscordLink`,
  asks for backups and offers restores.
- **Windows registry:** `register_protocol`, `set_start_with_windows`, `remove_everything`.
  Only these functions write to the registry. `forget_this_pc` deletes the app's own folder.
- **Tray:** `Tray` and `main`.

Third-party code: [pypresence](https://github.com/qwertyquerty/pypresence) (Discord IPC),
[websockets](https://github.com/python-websockets/websockets) and [pystray](https://github.com/moses-palmer/pystray)
(tray icon). macOS and Linux also use [Pillow](https://github.com/python-pillow/Pillow) to size the icon. On
Windows the icon is a ready-made `icon.ico`, so Pillow is not in the exe. The build also leaves out the
parts of websockets and Python that the app never uses, such as the WebSocket client and Python's web,
FTP and mail clients.

## Removing it

Tray menu → *Remove from this PC and quit*. Or run `SweetEscape-RPC.exe --uninstall`. Either
deletes the registry entries above and the app's settings and log, then opens Explorer with the
exe selected. Your library backups are kept; delete `%LOCALAPPDATA%\SweetEscape RPC` yourself if
you don't want them. The app doesn't delete itself; delete the exe and you're done.
Running it again later sets it up from scratch.

## Message format

The page sends JSON:

```json
{"song": "Title", "artist": "Artist", "videoId": "dQw4w9WgXcQ",
 "image": "https://i.ytimg.com/vi/dQw4w9WgXcQ/hqdefault.jpg",
 "position": 42.5, "duration": 213, "rate": 1, "paused": false}
```

Only `song` is required. `{"action": "clear"}` removes the status. The older
`{"song", "artist", "url"}` shape from version 1 still works.

The app replies with `{"status": ...}`: `app_ready` (includes `version`), `discord_ready`,
`success`, `ignored`, or `error` with `"stage": "discord"` when Discord isn't running.
`discord_ready` is sent again by itself when Discord comes back.

Backups: the app sends `{"status": "backup_request"}` and the tab answers
`{"action": "backup", "code": "..."}` with the same code the site's own *Export backup* makes, or
`{"action": "backup", "empty": true}`. The app replies `backup_saved` or `backup_failed`. To
restore it sends `{"status": "restore", "code": "...", "created": "...", "songs": n, "playlists": n}`.

## Releasing

1. Bump `VERSION` in `sweetescape_rpc.pyw`, and `DISCORD_APP_VERSION` in `public/script.js` so
   the site tells older copies to update.
2. Commit, then `git tag rpc-vX.Y.Z && git push origin rpc-vX.Y.Z` with the new version. The workflow refuses to run if the
   tag and `VERSION` disagree, if a pinned package has a known vulnerability, or if the finished exe
   doesn't start.
3. Deploy the `DISCORD_APP_VERSION` change only once the release is up, or the site sends people to a
   download that isn't there yet.

To refresh the dependency pins, change the versions and rerun this in a scratch folder. To keep the
other pins where they are, copy the two current `requirements` files there first:

```
printf "pypresence==4.6.2\nwebsockets==17.2\npystray==0.19.5\n" > app.in
printf "pillow==13.0.0 ; sys_platform != 'win32'\n" > override.in
uv pip compile app.in --override override.in --universal --python-version 3.11 --generate-hashes --no-header --no-annotate -o requirements.txt
printf -- "-r app.in\npyinstaller==6.22.3\n" > build.in
uv pip compile build.in --override override.in --generate-hashes --python-platform windows --python-version 3.12 --no-header --no-annotate -o requirements-build.txt
```

The override is what keeps Pillow out of the Windows exe. Don't commit the `.in` files: with them there,
Dependabot recompiles with its own tool and settings and can lose the per-platform pins.

Dependabot opens one grouped pull request a week for these files. It updates each pin and its hashes but
does not work out new or dropped dependencies, so if a package changes what it needs, run the commands above.

[`rpc-audit.yml`](../.github/workflows/rpc-audit.yml) checks both files against the OSV vulnerability
database twice a week, on every change here, and before a release is built. An advisory with no fix yet
that doesn't affect the app can go in [`audit-ignore.toml`](audit-ignore.toml) with an end date. That
file is never used for the exe's packages.
