export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') { res.status(200).end(); return; }
  if (req.method !== 'POST') { res.status(405).json({ error: 'Method not allowed' }); return; }

  const url = process.env.KV_REST_API_URL;
  const token = process.env.KV_REST_API_TOKEN;
  if (!url || !token) { res.status(500).json({ error: 'Redis not configured' }); return; }

  const { type } = req.body || {};
  if (!type || typeof type !== 'string') { res.status(400).json({ error: 'Missing type' }); return; }

  const key = encodeURIComponent(`events:${type}`);
  await fetch(`${url}/incr/${key}`, { headers: { Authorization: `Bearer ${token}` } });
  res.status(200).json({ ok: true });
}
