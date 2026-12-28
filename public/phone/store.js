const TYPES = {
  mp3: 'audio/mpeg',
  m4a: 'audio/mp4',
  aac: 'audio/aac',
  wav: 'audio/wav',
  flac: 'audio/flac'
};

const extensionOf = name => (String(name).match(/\.(\w+)$/)?.[1] || '').toLowerCase();

export const isAudioName = name => !String(name).startsWith('.') && extensionOf(name) in TYPES;

const fileKey = name => String(name || '').normalize('NFC').toLowerCase().trim();

export const normal = text => String(text || '').normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase().replace(/[([][^)\]]*(?:official|lyric|audio|video|visuali[sz]er|remaster|explicit)[^)\]]*[)\]]/g, ' ').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();

const videoIdIn = name => name.replace(/\.\w+$/, '').match(/\[([\w-]{11})\](?:\s*\(?\d+\)?)?$/)?.[1] || '';

const bareName = name => name.replace(/\.\w+$/, '').replace(/\s*\[[\w-]{11}\](?:\s*\(?\d+\)?)?$/, '').trim();

const syncsafe = (bytes, at) => bytes[at] << 21 | bytes[at + 1] << 14 | bytes[at + 2] << 7 | bytes[at + 3];

const plainSize = (bytes, at) => (bytes[at] << 24 | bytes[at + 1] << 16 | bytes[at + 2] << 8 | bytes[at + 3]) >>> 0;

function decodeText(bytes, encoding) {
  let label = [ 'windows-1252', 'utf-16le', 'utf-16be', 'utf-8' ][encoding] || 'utf-8';
  if (encoding === 1 && bytes[0] === 254 && bytes[1] === 255) {
    label = 'utf-16be';
  }
  return new TextDecoder(label).decode(bytes).replace(/^\uFEFF/, '').split('\0')[0].trim();
}

function readPicture(bytes, version) {
  const encoding = bytes[0];
  let at = 1;
  let type = 'image/jpeg';
  if (version === 2) {
    type = decodeText(bytes.subarray(1, 4), 0).toUpperCase() === 'PNG' ? 'image/png' : type;
    at = 4;
  } else {
    const end = bytes.indexOf(0, at);
    type = decodeText(bytes.subarray(at, end), 0) || type;
    at = end + 1;
  }
  at++;
  if (encoding === 1 || encoding === 2) {
    while (at < bytes.length && (bytes[at] || bytes[at + 1])) {
      at += 2;
    }
    at += 2;
  } else {
    at = bytes.indexOf(0, at) + 1;
  }
  return new Blob([ bytes.subarray(at) ], {
    type: type.includes('/') ? type : `image/${type.toLowerCase()}`
  });
}

export async function readTags(file) {
  const head = new Uint8Array(await file.slice(0, 10).arrayBuffer());
  if (head.length < 10 || head[0] !== 73 || head[1] !== 68 || head[2] !== 51) {
    return {};
  }
  const version = head[3];
  let bytes = new Uint8Array(await file.slice(10, 10 + Math.min(syncsafe(head, 6), 6 * 1048576)).arrayBuffer());
  if (head[5] & 128 && version < 4) {
    bytes = bytes.filter((byte, i) => byte !== 0 || bytes[i - 1] !== 255);
  }
  let at = 0;
  if (head[5] & 64) {
    at = version === 4 ? syncsafe(bytes, 0) : plainSize(bytes, 0) + 4;
  }
  const idLength = version === 2 ? 3 : 4;
  const headerLength = version === 2 ? 6 : 10;
  const tags = {};
  while (at + headerLength < bytes.length && bytes[at]) {
    const id = String.fromCharCode(...bytes.subarray(at, at + idLength));
    const size = version === 2 ? bytes[at + 3] << 16 | bytes[at + 4] << 8 | bytes[at + 5] : version === 4 ? syncsafe(bytes, at + 4) : plainSize(bytes, at + 4);
    const body = bytes.subarray(at + headerLength, at + headerLength + size);
    if (!size || body.length < size) {
      break;
    }
    if (id === 'TIT2' || id === 'TT2') {
      tags.title = decodeText(body.subarray(1), body[0]);
    } else if (id === 'TPE1' || id === 'TP1') {
      tags.artist = decodeText(body.subarray(1), body[0]);
    } else if ((id === 'APIC' || id === 'PIC') && !tags.picture) {
      tags.picture = readPicture(body, version);
    }
    at += headerLength + size;
  }
  return tags;
}

export const blobToDataUrl = blob => new Promise((resolve, reject) => {
  const reader = new FileReader();
  reader.onload = () => resolve(reader.result);
  reader.onerror = () => reject(reader.error);
  reader.readAsDataURL(blob);
});

async function shrinkPicture(blob) {
  const bitmap = await createImageBitmap(blob);
  const side = Math.min(bitmap.width, bitmap.height);
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = Math.min(480, side);
  canvas.getContext('2d').drawImage(bitmap, (bitmap.width - side) / 2, (bitmap.height - side) / 2, side, side, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  return canvas.toDataURL('image/jpeg', 0.82);
}

export async function decodeBackup(text) {
  const clean = text.trim().replace(/-/g, '+').replace(/_/g, '/');
  const bytes = Uint8Array.from(atob(clean + '='.repeat((4 - clean.length % 4) % 4)), char => char.charCodeAt(0));
  const stream = new Blob([ bytes ]).stream().pipeThrough(new DecompressionStream('deflate'));
  const payload = JSON.parse(await new Response(stream).text());
  if (!payload || payload.v !== 1 && payload.v !== 2 || !Array.isArray(payload.songLibrary)) {
    throw new Error('not a SweetEscape backup');
  }
  return payload;
}

export class Library {
  static STORES = [ 'songs', 'playlists', 'files', 'art', 'meta' ];
  songs = new Map();
  playlists = [];
  async open() {
    this.db = await new Promise((resolve, reject) => {
      const request = indexedDB.open('SweetEscapePhone', 1);
      request.onupgradeneeded = () => Library.STORES.forEach(name => request.result.createObjectStore(name, name === 'songs' || name === 'playlists' ? {
        keyPath: 'id'
      } : undefined));
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
    const [ songs, playlists ] = await Promise.all([ this.run('songs', 'readonly', store => store.getAll()), this.run('playlists', 'readonly', store => store.getAll()) ]);
    this.songs = new Map(songs.map(song => [ song.id, song ]));
    this.playlists = playlists.sort((a, b) => a.name.localeCompare(b.name));
  }
  run(name, mode, action) {
    return new Promise((resolve, reject) => {
      const transaction = this.db.transaction(name, mode);
      const request = action(transaction.objectStore(name));
      transaction.oncomplete = () => resolve(request?.result);
      transaction.onerror = transaction.onabort = () => reject(transaction.error || new Error('the change was not saved'));
    });
  }
  async folder() {
    if (!this.folderPromise) {
      this.folderPromise = navigator.storage.getDirectory().then(root => root.getDirectoryHandle('phone-songs', {
        create: true
      }));
    }
    return this.folderPromise;
  }
  async chooseStorage() {
    if (this.where) {
      return this.where;
    }
    const known = await this.run('meta', 'readonly', store => store.get('where'));
    this.where = known || await this.probeFolder() || 'database';
    if (!known) {
      await this.run('meta', 'readwrite', store => store.put(this.where, 'where'));
    }
    return this.where;
  }
  async probeFolder() {
    try {
      const folder = await this.folder();
      const probe = await folder.getFileHandle('probe', {
        create: true
      });
      const writable = await probe.createWritable();
      await writable.write(new Blob([ 'probe' ]));
      await writable.close();
      const { size } = await probe.getFile();
      await folder.removeEntry('probe');
      return size === 5 ? 'folder' : '';
    } catch (error) {
      return '';
    }
  }
  async readFile(file) {
    const blob = file.where === 'folder' ? await (await (await this.folder()).getFileHandle(file.key)).getFile() : await this.run('files', 'readonly', store => store.get(file.key));
    if (!blob || blob.size !== file.size) {
      throw new Error('the saved file is missing or incomplete');
    }
    return blob.slice(0, blob.size, file.type);
  }
  async dropFile(file) {
    if (!file) {
      return;
    }
    try {
      if (file.where === 'folder') {
        await (await this.folder()).removeEntry(file.key);
      } else {
        await this.run('files', 'readwrite', store => store.delete(file.key));
      }
    } catch (error) {
      console.warn('Could not remove a saved file:', error);
    }
  }
  async saveFile(song, blob, name) {
    const extension = extensionOf(name) || 'mp3';
    const file = {
      key: `${crypto.randomUUID()}.${extension}`,
      where: await this.chooseStorage(),
      size: blob.size,
      type: TYPES[extension] || blob.type || 'audio/mpeg'
    };
    try {
      if (file.where === 'folder') {
        const handle = await (await this.folder()).getFileHandle(file.key, {
          create: true
        });
        const writable = await handle.createWritable();
        await writable.write(blob);
        await writable.close();
      } else {
        await this.run('files', 'readwrite', store => store.put(blob, file.key));
      }
      await this.readFile(file);
    } catch (error) {
      await this.dropFile(file);
      throw error;
    }
    const old = song.file;
    Object.assign(song, {
      file: file,
      fileName: name,
      hidden: false
    });
    await this.putSong(song);
    await this.dropFile(old);
  }
  newSong(details) {
    return {
      id: crypto.randomUUID(),
      name: 'Untitled',
      author: '',
      videoId: '',
      favorite: false,
      lyrics: '',
      fileName: '',
      file: null,
      hidden: false,
      addedAt: Date.now(),
      ...details
    };
  }
  async putSong(song) {
    await this.run('songs', 'readwrite', store => store.put(song));
    this.songs.set(song.id, song);
  }
  async removeSong(song) {
    await this.run('songs', 'readwrite', store => store.delete(song.id));
    this.songs.delete(song.id);
    await this.dropFile(song.file);
    await this.run('art', 'readwrite', store => store.delete(song.id));
    for (const playlist of this.playlists.filter(playlist => playlist.songs.includes(song.id))) {
      playlist.songs = playlist.songs.filter(id => id !== song.id);
      await this.putPlaylist(playlist);
    }
  }
  async removeDownload(song) {
    const file = song.file;
    song.file = null;
    await this.putSong(song);
    await this.dropFile(file);
  }
  async putPlaylist(playlist) {
    await this.run('playlists', 'readwrite', store => store.put(playlist));
    if (!this.playlists.includes(playlist)) {
      this.playlists.push(playlist);
    }
    this.playlists.sort((a, b) => a.name.localeCompare(b.name));
  }
  async removePlaylist(playlist) {
    await this.run('playlists', 'readwrite', store => store.delete(playlist.id));
    this.playlists = this.playlists.filter(other => other !== playlist);
  }
  art(id) {
    return this.run('art', 'readonly', store => store.get(id)).catch(() => '');
  }
  putArt(id, dataUrl) {
    return this.run('art', 'readwrite', store => store.put(dataUrl, id));
  }
  matcher() {
    const songs = [ ...this.songs.values() ];
    const byFile = new Map(songs.filter(song => song.fileName).map(song => [ fileKey(song.fileName), song ]));
    const byVideo = new Map(songs.filter(song => song.videoId).map(song => [ song.videoId, song ]));
    const byFull = new Map();
    const byTitle = new Map();
    const words = [];
    const add = song => {
      const title = normal(song.name);
      const artist = normal(song.author);
      if (!title) {
        return;
      }
      byTitle.set(title, [ ...byTitle.get(title) || [], song ]);
      if (artist) {
        byFull.set(`${title} ${artist}`, song);
        byFull.set(`${artist} ${title}`, song);
      }
      words.push([ song, new Set(`${title} ${artist}`.trim().split(' ')) ]);
    };
    songs.forEach(add);
    return {
      add: song => {
        byFile.set(fileKey(song.fileName), song);
        add(song);
      },
      find: (name, tags) => {
        const exact = byFile.get(fileKey(name)) || byVideo.get(videoIdIn(name));
        if (exact) {
          return {
            song: exact
          };
        }
        const base = normal(bareName(name));
        const title = normal(tags.title);
        const full = `${title} ${normal(tags.artist)}`.trim();
        const sure = byFull.get(base) || title && byFull.get(full);
        if (sure) {
          return {
            song: sure
          };
        }
        const named = byTitle.get(base) || [];
        if (named.length === 1 && (!tags.artist || !named[0].author || normal(tags.artist) === normal(named[0].author))) {
          return {
            song: named[0]
          };
        }
        const own = new Set((title ? full : base).split(' ').filter(Boolean));
        let best = null;
        let bestScore = 0.6;
        for (const [ song, set ] of words) {
          if (song.file) {
            continue;
          }
          const shared = [ ...own ].filter(word => set.has(word)).length;
          const score = shared / (own.size + set.size - shared || 1);
          if (score >= bestScore) {
            best = song;
            bestScore = score;
          }
        }
        return {
          suggestion: best
        };
      }
    };
  }
  async addFile(file, matcher) {
    const tags = await readTags(file).catch(() => ({}));
    const { song: match, suggestion } = matcher.find(file.name, tags);
    if (match?.file) {
      return 'kept';
    }
    const song = match || this.newSong({
      name: tags.title || bareName(file.name) || file.name,
      author: tags.title ? tags.artist || '' : '',
      videoId: videoIdIn(file.name),
      suggestion: suggestion?.id
    });
    await this.saveFile(song, file, file.name);
    matcher.add(song);
    if (tags.picture) {
      await shrinkPicture(tags.picture).then(art => this.putArt(song.id, art)).catch(error => console.warn('Could not read the cover:', error));
    }
    return match ? 'linked' : 'added';
  }
  async acceptSuggestion(song) {
    const target = this.songs.get(song.suggestion);
    if (!target || target.file) {
      return this.dismissSuggestion(song);
    }
    Object.assign(target, {
      file: song.file,
      fileName: song.fileName,
      hidden: false
    });
    const art = await this.art(song.id);
    await this.putSong(target);
    if (art) {
      await this.putArt(target.id, art);
    }
    for (const playlist of this.playlists.filter(playlist => playlist.songs.includes(song.id))) {
      playlist.songs = [ ...new Set(playlist.songs.map(id => id === song.id ? target.id : id)) ];
      await this.putPlaylist(playlist);
    }
    song.file = null;
    await this.removeSong(song);
    return target;
  }
  async dismissSuggestion(song) {
    delete song.suggestion;
    await this.putSong(song);
    return song;
  }
  async importBackup(payload) {
    const text = value => typeof value === 'string' ? value : '';
    const pair = song => `${normal(song.name)}|${normal(song.author)}`;
    const byVideo = new Map();
    const byPair = new Map();
    const index = song => {
      if (song.videoId) {
        byVideo.set(song.videoId, song);
      }
      byPair.set(pair(song), song);
    };
    this.songs.forEach(index);
    const counts = {
      added: 0,
      updated: 0,
      playlists: 0
    };
    const changed = new Set();
    const upsert = (row, hidden) => {
      const details = {
        name: text(row.name) || 'Untitled',
        author: text(row.author),
        videoId: /^[\w-]{11}$/.test(row.videoId) ? row.videoId : ''
      };
      let song = details.videoId && byVideo.get(details.videoId);
      if (!song) {
        const other = byPair.get(pair(details));
        song = other && (!other.videoId || !details.videoId) ? other : null;
      }
      if (song && hidden) {
        return song;
      }
      if (song) {
        counts.updated++;
      } else {
        song = this.newSong({
          addedAt: Number(row.id) > 1e12 ? Math.floor(Number(row.id)) : Date.now(),
          hidden: hidden
        });
        counts.added += hidden ? 0 : 1;
      }
      Object.assign(song, details, {
        videoId: details.videoId || song.videoId,
        favorite: song.favorite || row.favorite === true,
        lyrics: text(row.lyrics) || song.lyrics,
        fileName: song.file ? song.fileName : text(row.localFileName) || song.fileName,
        hidden: hidden
      });
      index(song);
      changed.add(song);
      return song;
    };
    payload.songLibrary.filter(row => row && typeof row === 'object').forEach(row => upsert(row, false));
    const lists = [];
    for (const row of Array.isArray(payload.playlists) ? payload.playlists : []) {
      const ids = (Array.isArray(row?.songs) ? row.songs : []).filter(entry => entry && (entry.videoId || entry.name)).map(entry => upsert(entry, true).id);
      if (/^favou?rites?( songs)?$/i.test(text(row?.name).trim())) {
        ids.forEach(id => {
          const song = [ ...changed ].find(song => song.id === id) || this.songs.get(id);
          song.favorite = true;
          song.hidden = false;
          changed.add(song);
        });
        continue;
      }
      if (!text(row?.name)) {
        continue;
      }
      const existing = this.playlists.find(playlist => playlist.source === String(row.id)) || this.playlists.find(playlist => playlist.name === row.name);
      lists.push(Object.assign(existing || {
        id: crypto.randomUUID(),
        songs: []
      }, {
        name: row.name,
        source: String(row.id),
        songs: [ ...new Set([ ...ids, ...existing?.songs || [] ]) ]
      }));
      counts.playlists++;
    }
    await this.run('songs', 'readwrite', store => {
      changed.forEach(song => store.put(song));
    });
    changed.forEach(song => this.songs.set(song.id, song));
    for (const playlist of lists) {
      await this.putPlaylist(playlist);
    }
    return counts;
  }
}
