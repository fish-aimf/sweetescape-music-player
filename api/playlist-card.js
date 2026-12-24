import { inflateSync } from 'node:zlib';

const SITE = 'https://sweetescape.vercel.app';
const MAX_CODE = 32768;
const MAX_JSON = 1 << 20;
const VIDEO_ID = /^[\w-]{11}$/;
const ENTITIES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

const escapeHtml = value => String(value).replace(/[&<>"']/g, ch => ENTITIES[ch]);

const decodePlaylist = code => {
  if (!code || code.length > MAX_CODE || !/^[\w-]+$/.test(code)) return null;
  try {
    const data = JSON.parse(inflateSync(Buffer.from(code, 'base64url'), { maxOutputLength: MAX_JSON }).toString('utf8'));
    if (!data || data.v !== 1 || !Array.isArray(data.s)) return null;
    return {
      name: typeof data.n === 'string' ? data.n.trim().slice(0, 120) || 'Shared playlist' : 'Shared songs',
      songs: data.s.filter(row => Array.isArray(row) && VIDEO_ID.test(row[0]))
    };
  } catch {
    return null;
  }
};

const summarize = songs => {
  const count = `${songs.length} song${songs.length === 1 ? '' : 's'}`;
  const artists = [...new Set(songs.map(row => String(row[2] || '').trim()).filter(Boolean))];
  if (!artists.length) return count;
  const rest = artists.length - 3;
  return `${count} · ${artists.slice(0, 3).join(', ')}${rest > 0 ? ` and ${rest} more` : ''}`;
};

export default function handler(req, res) {
  const code = String(req.query.code || '');
  const playlist = decodePlaylist(code);
  const title = escapeHtml(playlist ? playlist.name : 'SweetEscape playlist');
  const summary = playlist ? summarize(playlist.songs) : 'A playlist shared from SweetEscape';
  const description = escapeHtml(`${summary}. Open the link to add it to your SweetEscape library.`);
  const cover = playlist?.songs.length ? playlist.songs[0][0] : null;
  const image = cover ? `https://i.ytimg.com/vi/${cover}/hqdefault.jpg` : `${SITE}/websitecover.png`;
  const url = playlist ? `${SITE}/playlist/${code}` : SITE;
  const size = cover ? '\n<meta property="og:image:width" content="480">\n<meta property="og:image:height" content="360">' : '';

  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Cache-Control', playlist ? 'public, max-age=3600, s-maxage=31536000, immutable' : 'no-store');
  res.status(playlist ? 200 : 404).send(`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>${title} · SweetEscape</title>
<meta name="description" content="${description}">
<meta name="robots" content="noindex">
<link rel="canonical" href="${url}">
<meta name="theme-color" content="#3A6B35">
<meta property="og:type" content="music.playlist">
<meta property="og:site_name" content="SweetEscape">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${image}">${size}
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${title}">
<meta name="twitter:description" content="${description}">
<meta name="twitter:image" content="${image}">
</head>
<body>
<p><a href="${url}">${title}</a>: ${escapeHtml(summary)}</p>
</body>
</html>
`);
}
