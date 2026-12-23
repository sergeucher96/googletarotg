export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') { res.status(200).end(); return; }

  const url = process.env.KV_REST_API_URL;
  const token = process.env.KV_REST_API_TOKEN;
  if (!url || !token) { res.status(500).json({ error: 'Redis not configured' }); return; }

  // Retrieve stored card image
  if (req.method === 'GET') {
    const { id } = req.query;
    if (!id) { res.status(400).json({ error: 'Missing id' }); return; }
    const r = await fetch(`${url}/get/cardimg:${id}`, { headers: { Authorization: `Bearer ${token}` } });
    const data = await r.json();
    if (!data.result) { res.status(404).json({ error: 'Not found' }); return; }
    const img = decodeURIComponent(data.result);
    const match = img.match(/^data:image\/(\w+);base64,(.+)$/);
    if (!match) { res.status(400).json({ error: 'Invalid image' }); return; }
    const buf = Buffer.from(match[2], 'base64');
    res.setHeader('Content-Type', `image/${match[1]}`);
    res.setHeader('Cache-Control', 'public, max-age=3600');
    res.status(200).send(buf);
    return;
  }

  if (req.method !== 'POST') { res.status(405).json({ error: 'Method not allowed' }); return; }

  const { image, chatId, text, imageUrl } = req.body || {};

  // Store card image
  if (image) {
    const botToken = process.env.BOT_TOKEN;
    const id = 'img_' + Date.now() + '_' + Math.random().toString(36).slice(2, 10);
    await fetch(`${url}/set/cardimg:${id}/${encodeURIComponent(image)}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    const origin = req.headers.origin || 'https://tgtaro-roan.vercel.app';
    res.status(200).json({ url: `${origin}/api/share?id=${id}` });
    return;
  }

  // Send photo via Telegram Bot API
  if (chatId && imageUrl) {
    const botToken = process.env.BOT_TOKEN;
    if (!botToken) { res.status(500).json({ error: 'BOT_TOKEN missing' }); return; }
    const tgRes = await fetch('https://api.telegram.org/bot' + botToken + '/sendPhoto', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: chatId, photo: imageUrl, caption: text }),
    });
    const data = await tgRes.json();
    res.status(tgRes.ok ? 200 : 500).json(data);
    return;
  }

  res.status(400).json({ error: 'Missing params' });
}