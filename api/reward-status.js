export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') { res.status(200).end(); return; }

  const url = process.env.KV_REST_API_URL;
  const token = process.env.KV_REST_API_TOKEN;
  if (!url || !token) { res.status(500).json({ error: 'Redis not configured' }); return; }

  const userId = req.query.userId;
  const r = await fetch(`${url}/get/rewarded_love:${userId}`, { headers: { Authorization: `Bearer ${token}` } });
  const data = await r.json();
  res.status(200).json({ rewarded: data.result === '1' });
}