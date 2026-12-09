export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') { res.status(200).end(); return; }
  if (req.method !== 'POST') { res.status(405).json({ error: 'Method not allowed' }); return; }

  const token = process.env.BOT_TOKEN;
  const { userId } = req.body || {};
  if (!token || !userId) { res.status(400).json({ error: 'Missing params' }); return; }

  const r = await fetch(`https://api.telegram.org/bot${token}/createInvoiceLink`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      title: 'Кельтский крест',
      description: 'Полный расклад из 10 карт',
      payload: `celtic_${userId}`,
      currency: 'XTR',
      prices: [{ label: 'Кельтский крест', amount: 5 }],
    }),
  });
  const data = await r.json();
  res.status(r.ok ? 200 : 500).json(data);
}