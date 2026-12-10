export default async function handler(req, res) {
  const url = process.env.KV_REST_API_URL;
  const token = process.env.KV_REST_API_TOKEN;
  const botToken = process.env.BOT_TOKEN;
  if (!url || !token || !botToken) { res.status(500).json({ error: 'Not configured' }); return; }

  const r = await fetch(`${url}/smembers/all_users`, { headers: { Authorization: `Bearer ${token}` } });
  const data = await r.json();
  const users = data.result || [];

  let sent = 0;
  for (const userId of users) {
    await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: userId,
        text: 'Открой карту дня, узнай что ждёт тебя сегодня 🔮',
        reply_markup: {
          inline_keyboard: [[{ text: 'Открыть', web_app: { url: 'https://tgtaro-roan.vercel.app/' } }]],
        },
      }),
    });
    sent++;
  }

  res.status(200).json({ sent });
}