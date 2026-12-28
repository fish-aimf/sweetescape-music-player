import { blobToDataUrl } from './store.js';

const KEY_COUNT = 5;

const wait = ms => new Promise(resolve => setTimeout(resolve, ms));

const decodeEntities = text => String(text || '').includes('&') ? new DOMParser().parseFromString(String(text).replace(/</g, '&lt;'), 'text/html').documentElement.textContent : String(text || '');

const channelName = name => decodeEntities(name).replace(/\s*-\s*Topic\s*$/i, '').trim();

export function videoIdFrom(text) {
  const match = String(text).match(/(?:youtube\.com\/(?:watch\?(?:[^#\s]*&)?v=|shorts\/|live\/|embed\/|v\/)|youtu\.be\/)([\w-]{11})/i);
  return match ? match[1] : '';
}

export class Online {
  stopper = new AbortController();
  constructor(blocked) {
    this.blocked = blocked;
  }
  stop() {
    this.stopper.abort();
    this.stopper = new AbortController();
  }
  check() {
    const reason = this.blocked();
    if (reason) {
      throw new Error(reason);
    }
  }
  async json(url) {
    this.check();
    const response = await fetch(url, {
      signal: AbortSignal.any([ this.stopper.signal, AbortSignal.timeout(25e3) ])
    });
    return {
      status: response.status,
      data: await response.json().catch(() => ({}))
    };
  }
  async search(term, pageToken) {
    const start = [ ...term ].reduce((sum, char) => sum + char.codePointAt(0), 0) % KEY_COUNT;
    for (let attempt = 0; attempt < KEY_COUNT; attempt++) {
      const params = new URLSearchParams({
        query: term,
        maxResults: '15',
        type: 'combined',
        keyIndex: String((start + attempt) % KEY_COUNT)
      });
      if (pageToken) {
        params.set('pageToken', pageToken);
      }
      const { status, data } = await this.json(`/api/youtube?${params}`);
      if (status === 200 && data.data?.items) {
        return {
          next: data.data.nextPageToken || '',
          items: data.data.items.filter(item => /^[\w-]{11}$/.test(item.id?.videoId)).map(item => ({
            videoId: item.id.videoId,
            name: decodeEntities(item.snippet?.title),
            author: channelName(item.snippet?.channelTitle)
          }))
        };
      }
      if (status !== 403) {
        throw new Error(status === 429 ? 'Too many searches at once. Try again in a minute.' : 'Search is not answering. Try again.');
      }
    }
    throw new Error('The daily search limit is used up. You can still paste a YouTube link.');
  }
  async details(videoId) {
    this.check();
    const response = await fetch(`https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=${videoId}&format=json`, {
      signal: AbortSignal.any([ this.stopper.signal, AbortSignal.timeout(15e3) ])
    });
    if (!response.ok) {
      throw new Error('That video could not be found');
    }
    const data = await response.json();
    return {
      videoId: videoId,
      name: decodeEntities(data.title),
      author: channelName(data.author_name)
    };
  }
  async convert(videoId, onProgress, wanted) {
    for (let attempt = 0; attempt < 8; attempt++) {
      if (!wanted()) {
        throw new Error('Cancelled');
      }
      const { status, data } = await this.json(`/api/download?videoId=${videoId}`);
      if (data.status === 'ok' && String(data.link || '').startsWith('https://')) {
        return data.link;
      }
      if (status === 429 && data.error === 'rate_limited') {
        await wait(Math.min(Math.max(Number(data.retryAfter) || 10, 1), 120) * 1e3);
      } else if (data.error === 'quota_exceeded') {
        throw new Error('The monthly download limit is used up');
      } else if (data.progress !== undefined && Number(data.progress) < 100) {
        onProgress(Number(data.progress) || 0);
        await wait(8e3);
      } else {
        throw new Error('This video could not be converted');
      }
    }
    throw new Error('Converting took too long');
  }
  async file(link, onProgress) {
    this.check();
    const stall = new AbortController();
    let timer = setTimeout(() => stall.abort(), 45e3);
    try {
      const response = await fetch(link, {
        signal: AbortSignal.any([ this.stopper.signal, stall.signal ])
      });
      if (!response.ok || /text|json/.test(response.headers.get('content-type') || '')) {
        throw new Error('The file server did not send the song');
      }
      const total = Number(response.headers.get('content-length')) || 0;
      const reader = response.body.getReader();
      const chunks = [];
      let received = 0;
      for (;;) {
        const { done, value } = await reader.read();
        if (done) {
          break;
        }
        clearTimeout(timer);
        timer = setTimeout(() => stall.abort(), 45e3);
        chunks.push(value);
        received += value.length;
        onProgress(received, total);
      }
      if (received < 2e4 || total && received < total) {
        throw new Error('The download was cut short');
      }
      return new Blob(chunks, {
        type: 'audio/mpeg'
      });
    } finally {
      clearTimeout(timer);
    }
  }
  async lyrics(song, duration) {
    const params = new URLSearchParams({
      song: song.name
    });
    if (song.author) {
      params.set('artist', song.author);
    }
    if (duration > 0) {
      params.set('duration', String(Math.round(duration)));
    }
    params.set('v', '2');
    const { status, data } = await this.json(`/api/lyrics?${params}`);
    if (status === 200 && data.lyrics) {
      return decodeEntities(data.synced || data.lyrics);
    }
    if (status === 404) {
      return '';
    }
    throw new Error(status === 429 ? 'Too many lyric searches at once. Try again in a minute.' : 'The lyrics service is not answering');
  }
  async art(videoId) {
    this.check();
    const response = await fetch(`https://i.ytimg.com/vi/${videoId}/mqdefault.jpg`, {
      signal: AbortSignal.any([ this.stopper.signal, AbortSignal.timeout(15e3) ])
    });
    if (!response.ok) {
      throw new Error('no cover');
    }
    return blobToDataUrl(await response.blob());
  }
}
