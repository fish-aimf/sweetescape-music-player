const CHART_URL = 'https://raw.githubusercontent.com/mhollingshead/billboard-hot-100/main/recent.json';
const LINKS_URL = 'https://cwhxanbpymkngzpbsshh.supabase.co/rest/v1/billboard_hot_100?select=song,artist,youtube_url';
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImN3aHhhbmJweW1rbmd6cGJzc2hoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTM4NTQzMTksImV4cCI6MjA2OTQzMDMxOX0.6K3eM1XoWaPmyMHsLYgw0mAnSxYjME4clflL4PxQalQ';
const TIMEOUT_MS = 7000;

const songKey = (title, artist) => `${title}|||${artist}`.toLowerCase();
const text = value => String(value ?? '').trim().slice(0, 300);
const count = value => (Number.isInteger(value) && value > 0 ? value : null);

async function getJson(url, headers) {
  const response = await fetch(url, { headers, signal: AbortSignal.timeout(TIMEOUT_MS) });
  if (!response.ok) {
    throw new Error(`${new URL(url).hostname} answered ${response.status}`);
  }
  return response.json();
}

export async function fetchHot100() {
  const [chart, links] = await Promise.all([
    getJson(CHART_URL),
    getJson(LINKS_URL, { apikey: SUPABASE_KEY }).catch(error => {
      console.warn('Hot 100 links are unavailable:', error.message);
      return null;
    })
  ]);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(chart?.date) || !Array.isArray(chart.data) || !chart.data.length) {
    throw new Error('The chart came back in an unexpected form');
  }
  const ids = new Map((links || []).map(row => [
    songKey(row.song, row.artist),
    /[?&]v=([\w-]{11})(?:&|$)/.exec(row.youtube_url || '')?.[1] || null
  ]));
  const songs = chart.data.slice(0, 100).map((song, index) => ({
    rank: count(song.this_week) || index + 1,
    last: count(song.last_week),
    peak: count(song.peak_position),
    weeks: count(song.weeks_on_chart),
    title: text(song.song),
    artist: text(song.artist),
    videoId: ids.get(songKey(song.song, song.artist)) || null
  })).filter(song => song.title && song.artist);
  return { chart: { date: chart.date, songs }, complete: songs.every(song => song.videoId) };
}
