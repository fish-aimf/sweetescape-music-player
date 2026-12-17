import { createHash } from 'node:crypto';
import { rateLimit } from './_lib/rate-limit.js';

const SUPABASE_URL = 'https://cwhxanbpymkngzpbsshh.supabase.co';
const BUCKET = 'theme-presets';
const SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || '';
const hash = text => createHash('sha256').update(text).digest('hex');
const ADMIN_CODES = new Set(String(process.env.THEME_ADMIN_CODES || '').split(',').map(code => code.trim()).filter(code => code.length >= 24).map(hash));
const HEX = /^#[0-9a-f]{6}$/i;
const COLOR_KEYS = [ 'primary', 'background', 'secondary', 'textPrimary', 'textSecondary', 'hover', 'border', 'accent', 'buttonText', 'shadowHex', 'error', 'errorHover', 'youtubeRed' ];
const RANGES = {
  glassTint: [ 0, 100 ],
  glassBlur: [ 0, 40 ],
  glassSat: [ 50, 300 ],
  backgroundDim: [ 0, 90 ],
  backgroundBlur: [ 0, 40 ],
  albumArtBlur: [ 0, 120 ],
  albumArtSat: [ 50, 250 ]
};
const CHOICES = {
  surfaceStyle: [ 'solid', 'glass' ],
  backgroundKind: [ 'none', 'image', 'gradient' ],
  backgroundFit: [ 'cover', 'contain', 'tile' ],
  visualizerColorMode: [ 'primary', 'custom', 'auto' ]
};
const LIMITS = {
  background: 2800000,
  thumb: 400000
};

function isAdmin(req) {
  const code = String(req.headers['x-sweetescape-access'] || '');
  return code.length >= 24 && ADMIN_CODES.has(hash(code));
}

function supabase(path, init = {}) {
  const auth = SERVICE_KEY.startsWith('sb_') ? { apikey: SERVICE_KEY } : { apikey: SERVICE_KEY, Authorization: `Bearer ${SERVICE_KEY}` };
  return fetch(`${SUPABASE_URL}${path}`, { ...init, headers: { ...auth, ...init.headers } });
}

function cleanColors(raw) {
  if (!raw || typeof raw !== 'object') {
    return null;
  }
  const colors = {};
  for (const key of COLOR_KEYS) {
    if (!HEX.test(raw[key])) {
      return null;
    }
    colors[key] = raw[key].toLowerCase();
  }
  const opacity = Number(raw.shadowOpacity);
  colors.shadowOpacity = String(Number.isFinite(opacity) ? Math.min(1, Math.max(0, opacity)) : 0.1);
  return colors;
}

function cleanAppearance(raw, hasImage) {
  const source = raw && typeof raw === 'object' ? raw : {};
  const appearance = {};
  Object.entries(RANGES).forEach(([key, [min, max]]) => {
    const value = Number(source[key]);
    if (Number.isFinite(value)) {
      appearance[key] = Math.round(Math.min(max, Math.max(min, value)));
    }
  });
  Object.entries(CHOICES).forEach(([key, allowed]) => {
    if (allowed.includes(source[key])) {
      appearance[key] = source[key];
    }
  });
  appearance.backgroundAlbumArt = source.backgroundAlbumArt === true;
  if (HEX.test(source.visualizerColor)) {
    appearance.visualizerColor = source.visualizerColor.toLowerCase();
  }
  const gradient = String(source.backgroundGradient || '');
  appearance.backgroundGradient = gradient.length <= 300 && /^(linear|radial|conic)-gradient\([#\w\s%,.()-]+\)$/.test(gradient) && !/url|image|var|expression/i.test(gradient) ? gradient : '';
  if (appearance.backgroundKind === 'image' && !hasImage || appearance.backgroundKind === 'gradient' && !appearance.backgroundGradient) {
    appearance.backgroundKind = 'none';
  }
  return appearance;
}

function webp(base64, limit) {
  if (typeof base64 !== 'string' || base64.length > limit * 1.4) {
    return null;
  }
  const bytes = Buffer.from(base64, 'base64');
  const valid = bytes.length > 12 && bytes.length <= limit && bytes.toString('latin1', 0, 4) === 'RIFF' && bytes.toString('latin1', 8, 12) === 'WEBP';
  return valid ? bytes : null;
}

function upload(path, bytes) {
  return supabase(`/storage/v1/object/${BUCKET}/${path}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'image/webp',
      'Cache-Control': 'max-age=31536000',
      'x-upsert': 'false'
    },
    body: bytes
  });
}

function removeFiles(paths) {
  const list = paths.filter(Boolean);
  if (!list.length) {
    return Promise.resolve();
  }
  return supabase(`/storage/v1/object/${BUCKET}`, {
    method: 'DELETE',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ prefixes: list })
  }).catch(() => {});
}

async function publish(req, res) {
  const body = req.body && typeof req.body === 'object' ? req.body : {};
  const name = String(body.name || '').replace(/\s+/g, ' ').trim().slice(0, 60);
  const colors = cleanColors(body.colors);
  const background = body.background ? webp(body.background, LIMITS.background) : null;
  const thumb = body.thumb ? webp(body.thumb, LIMITS.thumb) : null;
  if (!name || !colors || Boolean(body.background) !== Boolean(background) || Boolean(background) !== Boolean(thumb)) {
    return res.status(400).json({ error: 'invalid_theme' });
  }
  const appearance = cleanAppearance(body.appearance, Boolean(background));
  const stem = `${name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40) || 'theme'}-${Date.now().toString(36)}`;
  const paths = background ? [ `${stem}-background.webp`, `${stem}-thumb.webp` ] : [];
  if (background) {
    const stored = await Promise.all([ upload(paths[0], background), upload(paths[1], thumb) ]);
    if (stored.some(reply => !reply.ok)) {
      await removeFiles(paths);
      return res.status(502).json({ error: 'upload_failed' });
    }
  }
  const insert = await supabase('/rest/v1/theme_presets', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Prefer: 'return=representation' },
    body: JSON.stringify({ name, colors, appearance, background_path: paths[0] || null, thumb_path: paths[1] || null })
  });
  if (!insert.ok) {
    await removeFiles(paths);
    return res.status(502).json({ error: 'insert_failed' });
  }
  const [row] = await insert.json();
  return res.status(201).json({ preset: row });
}

async function remove(req, res) {
  const id = Number(req.query.id);
  if (!Number.isSafeInteger(id) || id < 1) {
    return res.status(400).json({ error: 'invalid_id' });
  }
  const reply = await supabase(`/rest/v1/theme_presets?id=eq.${id}`, {
    method: 'DELETE',
    headers: { Prefer: 'return=representation' }
  });
  if (!reply.ok) {
    return res.status(502).json({ error: 'delete_failed' });
  }
  const rows = await reply.json();
  await removeFiles(rows.flatMap(row => [ row.background_path, row.thumb_path ]));
  return res.status(rows.length ? 200 : 404).json({ deleted: rows.length });
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (![ 'GET', 'POST', 'DELETE' ].includes(req.method)) {
    return res.status(405).json({ error: 'Method not allowed' });
  }
  if (!(await rateLimit(req, res, 'themes'))) {
    return;
  }
  const admin = isAdmin(req);
  if (req.method === 'GET') {
    return res.status(200).json({ admin: admin && Boolean(SERVICE_KEY) });
  }
  if (!admin) {
    return res.status(403).json({ error: 'forbidden' });
  }
  if (!SERVICE_KEY) {
    return res.status(503).json({ error: 'not_configured' });
  }
  try {
    return await (req.method === 'POST' ? publish(req, res) : remove(req, res));
  } catch (error) {
    console.error('Theme preset request failed:', error);
    return res.status(502).json({ error: 'upstream_failed' });
  }
}
