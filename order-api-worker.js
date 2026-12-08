/**
 * Cloudflare Worker for LCS Hotel E-Menu orders.
 * Configure secrets: RESTAURANT_BOT_TOKEN, RESTAURANT_CHAT_ID,
 * CAFE_BOT_TOKEN, CAFE_CHAT_ID. Deploy this Worker and set API_BASE in script.js.
 * Never put bot tokens in the public GitHub Pages files.
 */
const cors = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
};
const json = (data, status = 200) => new Response(JSON.stringify(data), {
  status, headers: { ...cors, 'Content-Type': 'application/json' }
});
export default {
  async fetch(request, env) {
    if (request.method === 'OPTIONS') return new Response(null, { headers: cors });
    if (request.method !== 'POST') return json({ error: 'POST only' }, 405);
    let order;
    try { order = await request.json(); } catch { return json({ error: 'Invalid JSON' }, 400); }
    const dept = order.department;
    const restaurant = dept === 'restaurant';
    if (!restaurant && dept !== 'cafe') return json({ error: 'Invalid department' }, 400);
    const token = restaurant ? env.RESTAURANT_BOT_TOKEN : env.CAFE_BOT_TOKEN;
    const chatId = restaurant ? env.RESTAURANT_CHAT_ID : env.CAFE_CHAT_ID;
    if (!token || !chatId) return json({ error: 'Department Telegram is not configured yet' }, 503);
    if (!order.guestName || !order.roomNumber || !order.serveAt || !Array.isArray(order.items) || !order.items.length) {
      return json({ error: 'Please provide guest name, room number, serving time and items' }, 400);
    }
    const title = restaurant ? 'LCS RESTAURANT — NEW ORDER' : 'LCS LOBBY CAFÉ — NEW ORDER';
    const lines = order.items.map((item, i) => `${i + 1}. ${item.name} × ${item.quantity}${Number.isFinite(Number(item.price)) ? ` — $${(Number(item.price) * Number(item.quantity)).toFixed(2)}` : ''}${item.note ? `\n   Note: ${item.note}` : ''}`);
    const message = [
    `🧾 Order: ${String(order.orderId || 'New').slice(0, 40)}`,
    '============================',
    `👤 Guest: ${String(order.guestName).slice(0, 100)}`,
    `🏨 Room: ${String(order.roomNumber).slice(0, 30)}`,
    `🕒 Serve at: ${String(order.serveAt).slice(0, 80)}`,
    ' ',
    '🍽️ ITEMS',
    ' ',
    ...lines,
    '============================',
    Number.isFinite(Number(order.subtotal))
      ? `💰 Subtotal: $${Number(order.subtotal).toFixed(2)} (excludes VAT/service charge)`
      : '',
    order.specialRequest
      ? `📝 Special request: ${String(order.specialRequest).slice(0, 500)}`
      : '',
    '',
    '💳 Payment: Pay at hotel (no online payment)',
  ].filter(Boolean).join('\n');
    const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: chatId, text: message })
    });
    const result = await response.json();
    if (!response.ok || !result.ok) return json({ error: 'Telegram delivery failed' }, 502);
    return json({ ok: true, orderId: order.orderId });
  }
};
