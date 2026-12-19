import { createHash } from 'node:crypto';

const MAX_TRACKED = 20000;
const buckets = new Map();
const KV_URL = process.env.VISITOR_KV_KV_REST_API_URL;
const KV_TOKEN = process.env.VISITOR_KV_KV_REST_API_TOKEN;
const KV_TIMEOUT_MS = 400;
const ACCESS_HEADER = 'x-sweetescape-access';
const MIN_CODE_LENGTH = 24;
const hash = text => createHash('sha256').update(text).digest('hex');
const ACCESS_CODES = new Set(String(process.env.RATE_LIMIT_BYPASS_CODES || '').split(',').map(code => code.trim()).filter(code => code.length >= MIN_CODE_LENGTH).map(hash));

const RULES = {
  youtube: { burst: 2000, perMinute: 1000 },
  deezer: { burst: 300, perMinute: 300 },
  lyrics: { burst: 60, perMinute: 30, perHour: 600 },
  lrclib: { burst: 20, perMinute: 10, perHour: 120 },
  shazam: { burst: 20, perMinute: 10, perHour: 200 },
  download: { burst: 120, perMinute: 60, perHour: 1500 },
  count: { burst: 30, perMinute: 6 },
  access: { burst: 10, perMinute: 5 },
  themes: { burst: 30, perMinute: 15 }
};

function clientKey(req) {
  const forwarded = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim();
  const ip = String(req.headers['x-real-ip'] || '').trim() || forwarded || req.socket?.remoteAddress || 'unknown';
  return createHash('sha256').update(ip).digest('base64url').slice(0, 22);
}

function takeLocal(name, key, { burst, perMinute }) {
  const id = `${name}:${key}`;
  const now = Date.now();
  const rate = perMinute / 60000;
  const bucket = buckets.get(id) || { tokens: burst, at: now };
  bucket.tokens = Math.min(burst, bucket.tokens + (now - bucket.at) * rate);
  bucket.at = now;
  buckets.delete(id);
  if (buckets.size >= MAX_TRACKED) {
    buckets.delete(buckets.keys().next().value);
  }
  buckets.set(id, bucket);
  if (bucket.tokens >= 1) {
    bucket.tokens -= 1;
    return 0;
  }
  return Math.ceil((1 - bucket.tokens) / rate / 1000);
}

async function takeShared(name, key, perHour) {
  if (!KV_URL || !KV_TOKEN) {
    return 0;
  }
  const now = Date.now();
  const hour = Math.floor(now / 3600000);
  const id = `rl:${name}:${key}:${hour}`;
  try {
    const response = await fetch(`${KV_URL}/pipeline`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${KV_TOKEN}`, 'Content-Type': 'application/json' },
      body: JSON.stringify([[ 'INCR', id ], [ 'EXPIRE', id, '3700' ]]),
      signal: AbortSignal.timeout(KV_TIMEOUT_MS)
    });
    if (!response.ok) {
      return 0;
    }
    const [ counted ] = await response.json();
    if (Number(counted?.result) <= perHour) {
      return 0;
    }
    return Math.max(1, Math.ceil(((hour + 1) * 3600000 - now) / 1000));
  } catch {
    return 0;
  }
}

export function hasAccessCode(req) {
  const code = String(req.headers[ACCESS_HEADER] || '');
  return code.length >= MIN_CODE_LENGTH && ACCESS_CODES.has(hash(code));
}

export async function rateLimit(req, res, name) {
  if (hasAccessCode(req)) {
    return true;
  }
  const rule = RULES[name];
  const key = clientKey(req);
  let wait = takeLocal(name, key, rule);
  if (!wait && rule.perHour) {
    wait = await takeShared(name, key, rule.perHour);
  }
  if (!wait) {
    return true;
  }
  res.setHeader('Retry-After', String(wait));
  res.setHeader('Cache-Control', 'no-store');
  res.status(429).json({
    error: 'rate_limited',
    status: 429,
    retryAfter: wait,
    message: `Too many requests right now. Try again in ${wait < 120 ? `${wait} second${wait === 1 ? '' : 's'}` : `${Math.ceil(wait / 60)} minutes`}.`
  });
  return false;
}
