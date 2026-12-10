export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') { res.status(200).end(); return; }

  const url = process.env.KV_REST_API_URL;
  const token = process.env.KV_REST_API_TOKEN;
  if (!url || !token) { res.status(500).json({ error: 'Redis not configured' }); return; }

  if (req.method === 'GET') {
    const { date, sign } = req.query;
    const r = await fetch(`${url}/get/horoscope:${date}:${sign}`, { headers: { Authorization: `Bearer ${token}` } });
    const data = await r.json();
    res.status(200).json({ text: data.result });
    return;
  }

  if (req.method === 'POST') {
    const { date, sign, text } = req.body || {};
    await fetch(`${url}/set/horoscope:${date}:${sign}/${encodeURIComponent(text)}`, { headers: { Authorization: `Bearer ${token}` } });
    res.status(200).json({ ok: true });
    return;
  }

  res.status(405).json({ error: 'Method not allowed' });
}