export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') { res.status(200).end(); return; }
  if (req.method !== 'POST') { res.status(405).json({ error: 'Method not allowed' }); return; }

  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) { res.status(500).json({ error: 'Redis not configured' }); return; }

  const { referrer, referee } = req.body || {};
  if (!referrer || !referee || referrer === referee) {
    res.status(400).json({ error: 'Invalid params' });
    return;
  }

  await fetch(`${url}/sadd/referrals:${referrer}/${referee}`, {
    headers: { Authorization: `Bearer ${token}` },
  });

  res.status(200).json({ ok: true });
}