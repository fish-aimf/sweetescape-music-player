import { rateLimit } from './_lib/rate-limit.js'

export default async function handler(req, res) {
  if (!(await rateLimit(req, res, 'count'))) return
  const url = `${process.env.VISITOR_KV_KV_REST_API_URL}/incr/visitors`

  const r = await fetch(url, {
    headers: {
      Authorization: `Bearer ${process.env.VISITOR_KV_KV_REST_API_TOKEN}`,
    },
  })

  const { result } = await r.json()
  res.status(200).json({ count: result })
}
