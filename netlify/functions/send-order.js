function jsonResponse(statusCode, data) {
  return {
    statusCode,
    headers: {
      "Content-Type": "application/json",
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Headers": "Content-Type",
      "Access-Control-Allow-Methods": "POST, OPTIONS"
    },
    body: JSON.stringify(data)
  };
}

function escapeHtml(value) {
  return String(value || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

exports.handler = async function (event) {
  if (event.httpMethod === "OPTIONS") {
    return jsonResponse(200, { ok: true });
  }

  if (event.httpMethod !== "POST") {
    return jsonResponse(405, {
      ok: false,
      message: "Method not allowed"
    });
  }

  const botToken = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!botToken || !chatId) {
    return jsonResponse(500, {
      ok: false,
      message: "Telegram settings are missing"
    });
  }

  let order;

  try {
    order = JSON.parse(event.body || "{}");
  } catch (error) {
    return jsonResponse(400, {
      ok: false,
      message: "Invalid JSON body"
    });
  }

  const message = [
    "🟣 <b>طلب جديد من الموقع</b>",
    "",
    `🧾 <b>كود الطلب:</b> ${escapeHtml(order.orderCode)}`,
    `📦 <b>الخدمة:</b> ${escapeHtml(order.serviceName)}`,
    `🗂 <b>القسم:</b> ${escapeHtml(order.category)}`,
    `🔢 <b>الكمية:</b> ${escapeHtml(order.qty)}`,
    `💰 <b>الإجمالي:</b> ${escapeHtml(order.total)} ${escapeHtml(order.unit || "EGP")}`,
    `🔗 <b>الرابط / الوصف:</b> ${escapeHtml(order.link)}`,
    `📝 <b>ملاحظات:</b> ${escapeHtml(order.notes || "لا يوجد")}`,
    `⚙️ <b>طريقة الطلب:</b> ${escapeHtml(order.source || "طلب يدوي")}`,
    `⏰ <b>التاريخ:</b> ${escapeHtml(order.createdAt)}`
  ].join("\n");

  const telegramUrl = `https://api.telegram.org/bot${botToken}/sendMessage`;

  const telegramResponse = await fetch(telegramUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      chat_id: chatId,
      text: message,
      parse_mode: "HTML",
      disable_web_page_preview: true
    })
  });

  const telegramData = await telegramResponse.json();

  if (!telegramResponse.ok) {
    return jsonResponse(500, {
      ok: false,
      message: "Telegram notification failed",
      telegram: telegramData
    });
  }

  return jsonResponse(200, {
    ok: true,
    message: "Order notification sent"
  });
};