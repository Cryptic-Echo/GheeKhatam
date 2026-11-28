export interface AlertForWhatsApp {
  id: string;
  priority: string;
  issue: string;
  impact: string;
  owner: string;
  recommendedAction: string;
  relatedModule: string;
  timestamp: string;
}

function formatMessage(alert: AlertForWhatsApp): string {
  return [
    `🚨 NOVA COMMAND ALERT ${alert.id}`,
    `Priority: ${alert.priority.toUpperCase()}`,
    `Module: ${alert.relatedModule}`,
    `Issue: ${alert.issue}`,
    `Impact: ${alert.impact}`,
    `Owner: ${alert.owner}`,
    `Action: ${alert.recommendedAction}`,
    `Time: ${alert.timestamp}`,
  ].join('\n');
}

// Sends one alert to WhatsApp via Twilio. It never throws, so it can't break the app.
export async function sendWhatsAppAlert(alert: AlertForWhatsApp): Promise<void> {
  if (process.env.WHATSAPP_ALERTS_ENABLED !== 'true') return;

  const sid = process.env.TWILIO_ACCOUNT_SID;
  const token = process.env.TWILIO_AUTH_TOKEN;
  const from = process.env.TWILIO_WHATSAPP_FROM;
  const to = process.env.WHATSAPP_TO;

  if (!sid || !token || !from || !to) {
    console.warn('[WhatsApp] Missing TWILIO_* or WHATSAPP_TO in .env. Alert not sent.');
    return;
  }

  try {
    const res = await fetch(
      `https://api.twilio.com/2010-04-01/Accounts/${sid}/Messages.json`,
      {
        method: 'POST',
        headers: {
          Authorization: 'Basic ' + Buffer.from(`${sid}:${token}`).toString('base64'),
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: new URLSearchParams({ From: from, To: to, Body: formatMessage(alert) }),
      }
    );

    if (!res.ok) {
      console.error(`[WhatsApp] Send failed (${res.status}): ${await res.text()}`);
    } else {
      console.log(`[WhatsApp] Sent alert ${alert.id}`);
    }
  } catch (err) {
    console.error('[WhatsApp] Network error:', err);
  }
}