const STAR_PRICE_RUB = 1.4;
const ALLOWED_AMOUNTS = new Set([50, 100, 250, 500, 1000, 2500]);

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => {
    const entities = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    };
    return entities[character];
  });
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ success: false, error: 'Method not allowed' });
  }

  const { BOT_TOKEN, CHAT_ID } = process.env;
  if (!BOT_TOKEN || !CHAT_ID) {
    console.error('Telegram bot environment variables are not configured.');
    return res.status(500).json({ success: false, error: 'Сервис временно недоступен.' });
  }

  const { name, telegram, amount } = req.body ?? {};
  const parsedAmount = Number(amount);
  if (
    typeof name !== 'string' || name.trim().length < 1 || name.trim().length > 100 ||
    typeof telegram !== 'string' || telegram.trim().length < 1 || telegram.trim().length > 100 ||
    !ALLOWED_AMOUNTS.has(parsedAmount)
  ) {
    return res.status(400).json({ success: false, error: 'Проверьте данные заявки.' });
  }

  const price = (parsedAmount * STAR_PRICE_RUB).toLocaleString('ru-RU');
  const message = [
    '<b>Новая заявка Stars FPS</b>',
    '',
    `<b>Имя:</b> ${escapeHtml(name.trim())}`,
    `<b>Telegram:</b> ${escapeHtml(telegram.trim())}`,
    `<b>Количество звёзд:</b> ${parsedAmount.toLocaleString('ru-RU')}`,
    `<b>Сумма:</b> ${price} ₽`,
  ].join('\n');

  try {
    const telegramResponse = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: CHAT_ID,
        text: message,
        parse_mode: 'HTML',
        disable_web_page_preview: true,
      }),
    });

    if (!telegramResponse.ok) {
      console.error('Telegram sendMessage request failed:', telegramResponse.status);
      return res.status(502).json({ success: false, error: 'Не удалось отправить заявку. Попробуйте позже.' });
    }

    return res.status(200).json({ success: true });
  } catch (error) {
    console.error('Telegram request error:', error);
    return res.status(502).json({ success: false, error: 'Не удалось отправить заявку. Попробуйте позже.' });
  }
}
