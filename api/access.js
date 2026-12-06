import { hasAccessCode, rateLimit } from './_lib/rate-limit.js';

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed' });
  if (!(await rateLimit(req, res, 'access'))) return;
  return res.status(200).json({ valid: hasAccessCode(req) });
}
