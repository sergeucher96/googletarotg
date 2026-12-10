export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') { res.status(200).end(); return; }
  if (req.method !== 'POST') { res.status(405).json({ error: 'Method not allowed' }); return; }

  const url = process.env.KV_REST_API_URL;
  const token = process.env.KV_REST_API_TOKEN;
  const { userId } = req.body || {};
  if (!url || !token || !userId) { res.status(400).json({ error: 'Missing' }); return; }

  await fetch(`${url}/sadd/users:${userId}`, { headers: { Authorization: `Bearer ${token}` } });
  // store in a set of all users
  await fetch(`${url}/sadd/all_users/${userId}`, { headers: { Authorization: `Bearer ${token}` } });
  res.status(200).json({ ok: true });
}