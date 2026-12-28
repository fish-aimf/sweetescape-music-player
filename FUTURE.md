# Future work

Ideas that are worth doing but not started. Remove an entry when it ships.

## Phone app (iPhone Home Screen web app)

A small, mostly functional phone version at its own path. Personal use, no paid Apple account and no sideloading, so it
stays a web app added to the Home Screen. The target phone runs iOS 26.6.2.

**Waiting on:** the results of `/phone-test/` on the iPhone, above all whether the next song starts while the phone is locked.

**Keep:** library, search, favourites, playlists (play, create, edit), queue, shuffle, repeat, synced lyrics, adding MP3s from the
Files app, YouTube search and download, and the Offline, Download and Theme buttons.

**Leave out:** visualizer, glass mode, backgrounds, animations, YouTube streaming, Discord, Shazam, karaoke, guide, listening stats,
charts, the lyrics editor and most settings.

**How**

- iOS has no file handles to a user's files, so the app copies each picked file into its own storage. The user already has
  a folder of audio on the phone; link by `localFileName` from the backup, then by title and artist tags, then ask.
- Check every saved file's size. Playwright's WebKit on Windows reports success for `createWritable()` in the origin private
  file system but leaves an empty file, while IndexedDB keeps the data. `SongFiles` in the phone test falls back by itself.
- Read the desktop backup file (`_buildBackupCode`, `decodeTransferPayload`). Importing adds and updates songs; it never
  wipes the phone's library or its audio.
- Offline on means no requests at all. Search and download only show when it is off.
- Battery: a plain `<audio>` element, no Web Audio, no drawing while hidden, lyrics redrawn only when the line changes, only
  visible rows in long lists, true black in dark.
- Its own service worker, manifest and cache, so the phone never downloads `script.js`. Aim for under 100 KB.

**Parts that can be built at the same time**, once storage and the song format are agreed: (1) import and file linking,
(2) player, queue and lyrics, (3) library and playlists, (4) search and download.

**Done when**, on the iPhone in airplane mode: the app opens, an imported playlist plays through while locked, and lyrics follow.
