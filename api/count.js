import { rateLimit } from './_lib/rate-limit.js'

export default async function handler(req, res) {
  if (!(await rateLimit(req, res, 'count'))) return
  const peek = req.query?.peek !== undefined
  const url = `${process.env.VISITOR_KV_KV_REST_API_URL}/${peek ? 'get' : 'incr'}/visitors`

  const r = await fetch(url, {
    headers: {
      Authorization: `Bearer ${process.env.VISITOR_KV_KV_REST_API_TOKEN}`,
    },
  })

  const { result } = await r.json()
  if (peek && r.ok && result != null) {
    res.setHeader('Cache-Control', 'public, s-maxage=300, stale-while-revalidate=3600')
  }
  res.status(200).json({ count: result })
}
