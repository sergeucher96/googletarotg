export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') { res.status(200).end(); return; }

  const url = process.env.KV_REST_API_URL;
  const token = process.env.KV_REST_API_TOKEN;
  if (!url || !token) { res.status(500).json({ error: 'Redis not configured' }); return; }

  if (req.method === 'GET') {
    const userId = req.query.userId;
    const streak = Number(req.query.streak || 0);
    const headers = { Authorization: `Bearer ${token}` };
    const paidRes = await fetch(`${url}/get/paid:${userId}`, { headers });
    const paidData = await paidRes.json();
    const usedRes = await fetch(`${url}/get/celtic_free_used:${userId}`, { headers });
    const usedData = await usedRes.json();
    const freeUsed = usedData.result === '1';
    res.status(200).json({
      paid: paidData.result === '1',
      freeAvailable: streak >= 7 && !freeUsed,
      freeUsed,
    });
    return;
  }

  if (req.method === 'POST') {
    const { userId, action } = req.body || {};
    const headers = { Authorization: `Bearer ${token}` };
    if (action === 'useFree') {
      await fetch(`${url}/set/celtic_free_used:${userId}/1`, { headers });
    } else {
      await fetch(`${url}/set/paid:${userId}/1`, { headers });
    }
    res.status(200).json({ ok: true });
    return;
  }

  res.status(405).json({ error: 'Method not allowed' });
}