export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') { res.status(200).end(); return; }
  if (req.method !== 'GET') { res.status(405).json({ error: 'Method not allowed' }); return; }

  const url = process.env.KV_REST_API_URL;
  const token = process.env.KV_REST_API_TOKEN;
  if (!url || !token) { res.status(500).json({ error: 'Redis not configured' }); return; }

  const r = await fetch(`${url}/keys/horoscope:*`, { headers: { Authorization: `Bearer ${token}` } });
  const data = await r.json();
  const entries = (data.result || []).map((k) => {
    const parts = k.split(':');
    return { date: parts[1], sign: parts[2] };
  });
  res.status(200).json({ entries });
}