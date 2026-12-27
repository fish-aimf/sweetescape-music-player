import { rateLimit } from './_lib/rate-limit.js';
import { fetchHot100 } from './_lib/hot-100.js';

export default async function handler(req, res) {
    res.setHeader('Access-Control-Allow-Origin', 'https://sweetescape.vercel.app');
    res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') return res.status(200).end();
    if (req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed' });

    const { type = 'search', query, artistId, playlistId } = req.query;
    const limit = Math.min(Math.max(parseInt(req.query.limit, 10) || 8, 1), 100);
    const index = Math.max(parseInt(req.query.index, 10) || 0, 0);

    if (!query && ['search', 'search_artist', 'search_playlist'].includes(type)) {
        return res.status(400).json({ error: 'Missing query parameter' });
    }

    if (!(await rateLimit(req, res, 'deezer'))) return;

    if (type === 'hot100') {
        try {
            const { chart, complete } = await fetchHot100();
            res.setHeader('Cache-Control', `public, s-maxage=${complete ? 10800 : 900}, stale-while-revalidate=86400`);
            return res.status(200).json({ data: chart, status: 200 });
        } catch (error) {
            console.error('Hot 100 failed:', error.message);
            return res.status(502).json({ error: 'The chart is not available right now', status: 502 });
        }
    }

    try {
        let url;

        if (type === 'search') {
            url = `https://api.deezer.com/search?q=${encodeURIComponent(query)}&limit=${limit}`;
        } else if (type === 'search_artist') {
            url = `https://api.deezer.com/search/artist?q=${encodeURIComponent(query)}&limit=${limit}`;
        } else if (type === 'artist_top') {
            if (!artistId) return res.status(400).json({ error: 'Missing artistId parameter' });
            url = `https://api.deezer.com/artist/${encodeURIComponent(artistId)}/top?limit=${limit}&index=${index}`;
        } else if (type === 'artist_radio') {
            if (!artistId) return res.status(400).json({ error: 'Missing artistId parameter' });
            url = `https://api.deezer.com/artist/${encodeURIComponent(artistId)}/radio?limit=${limit}`;
        } else if (type === 'search_playlist') {
            url = `https://api.deezer.com/search/playlist?q=${encodeURIComponent(query)}&limit=${limit}`;
        } else if (type === 'playlist_tracks') {
            if (!playlistId) return res.status(400).json({ error: 'Missing playlistId parameter' });
            url = `https://api.deezer.com/playlist/${encodeURIComponent(playlistId)}/tracks?limit=${limit}&index=${index}`;
        } else {
            return res.status(400).json({ error: 'Invalid type parameter' });
        }

        const response = await fetch(url);
        const data = await response.json();

        if (data && data.error) {
            return res.status(429).json({ data, status: 429 });
        }

        if (response.ok && type !== 'artist_radio') {
            res.setHeader('Cache-Control', 'public, s-maxage=43200, stale-while-revalidate=86400');
        }

        return res.status(response.status).json({ data, status: response.status });
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
}
