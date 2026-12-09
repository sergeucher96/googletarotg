export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  const url = process.env.KV_REST_API_URL;
  const token = process.env.KV_REST_API_TOKEN;
  if (!url || !token) { res.status(500).json({ error: 'Redis not configured' }); return; }

  const userId = req.query.userid || req.query.userId;
  if (!userId) { res.status(400).json({ error: 'Missing userId' }); return; }

  await fetch(`${url}/set/rewarded_love:${userId}/1`, { headers: { Authorization: `Bearer ${token}` } });
  res.status(200).json({ ok: true });
}