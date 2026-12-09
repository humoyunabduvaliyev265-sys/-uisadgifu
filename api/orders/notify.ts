import type { IncomingMessage, ServerResponse } from 'node:http';

type NodeReq = IncomingMessage & { body?: unknown };

// Keep this Vercel Serverless Function self-contained (zero relative imports)
// so Node ESM runtime on Vercel never fails with ERR_MODULE_NOT_FOUND.
function cleanEnvVar(value: string | undefined): string {
  if (!value) return '';
  return value.trim().replace(/^(['"])(.*)\1$/, '$2').trim();
}

function normalizeTelegramUsername(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return '';
  const cleaned = trimmed
    .replace(/^https?:\/\/(t\.me|telegram\.me)\//i, '')
    .replace(/^@+/, '');
  return cleaned ? `@${cleaned}` : '';
}

function escapeTelegramHtml(text: string): string {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function isValidPhone(raw: string): boolean {
  const digits = raw.replace(/\D/g, '');
  return digits.length >= 9 && digits.length <= 15;
}

async function readJsonBody(req: NodeReq): Promise<Record<string, unknown>> {
  if (req.body !== undefined && req.body !== null) {
    if (typeof req.body === 'string') {
      try {
        const parsed = JSON.parse(req.body);
        return parsed && typeof parsed === 'object' ? (parsed as Record<string, unknown>) : {};
      } catch {
        return {};
      }
    }
    if (Buffer.isBuffer(req.body)) {
      try {
        const parsed = JSON.parse(req.body.toString('utf8'));
        return parsed && typeof parsed === 'object' ? (parsed as Record<string, unknown>) : {};
      } catch {
        return {};
      }
    }
    if (typeof req.body === 'object') {
      return req.body as Record<string, unknown>;
    }
  }

  if (req.readableEnded) {
    return {};
  }

  const chunks: Buffer[] = [];
  for await (const chunk of req) {
    chunks.push(typeof chunk === 'string' ? Buffer.from(chunk) : Buffer.from(chunk));
  }
  const raw = Buffer.concat(chunks).toString('utf8').trim();
  if (!raw) return {};
  try {
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? (parsed as Record<string, unknown>) : {};
  } catch {
    return {};
  }
}

export default async function handler(req: NodeReq, res: ServerResponse) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');

  if (req.method !== 'POST') {
    res.statusCode = 405;
    res.end(JSON.stringify({ ok: false, error: 'Method Not Allowed' }));
    return;
  }

  try {
    const body = await readJsonBody(req);
    const orderId = typeof body.orderId === 'string' ? body.orderId.trim() : '';
    const customerName = typeof body.customerName === 'string' ? body.customerName.trim() : '';
    const phone = typeof body.phone === 'string' ? body.phone.trim() : '';
    const telegramUsername =
      typeof body.telegramUsername === 'string' ? body.telegramUsername.trim() : '';
    const serviceId = typeof body.serviceId === 'string' ? body.serviceId.trim() : '';
    const serviceTitle = typeof body.serviceTitle === 'string' ? body.serviceTitle.trim() : '';
    const projectDescription =
      typeof body.projectDescription === 'string' ? body.projectDescription.trim() : '';
    const budget = typeof body.budget === 'string' ? body.budget.trim() : '';
    const additionalInfo =
      typeof body.additionalInfo === 'string' ? body.additionalInfo.trim() : '';

    if (
      !orderId ||
      customerName.length < 2 ||
      !isValidPhone(phone) ||
      !serviceId ||
      !serviceTitle ||
      projectDescription.length < 5 ||
      !budget
    ) {
      res.statusCode = 400;
      res.end(
        JSON.stringify({
          ok: false,
          telegramSent: false,
          needsConfig: false,
          error: 'Buyurtma ma’lumotlari to‘liq yoki to‘g‘ri emas.',
        })
      );
      return;
    }

    const botToken = cleanEnvVar(process.env.BOT_TOKEN);
    const chatId = cleanEnvVar(process.env.CHAT_ID);
    const missing: string[] = [];
    if (!botToken) missing.push('BOT_TOKEN');
    if (!chatId) missing.push('CHAT_ID');

    if (missing.length > 0) {
      res.statusCode = 200;
      res.end(
        JSON.stringify({
          ok: true,
          telegramSent: false,
          needsConfig: true,
          missing,
          setupInstructions:
            "Telegram bot bildirishnomalarini yoqish uchun server muhitida BOT_TOKEN va CHAT_ID o'zgaruvchilarini sozlang.",
        })
      );
      return;
    }

    const tgHandle = normalizeTelegramUsername(telegramUsername) || 'Ko‘rsatilmagan';
    const extraText = additionalInfo || 'Yo‘q';

    const messageText = [
      `<b>YANGI BUYURTMA — HUMOYUN SHOP</b>`,
      ``,
      `<b>Buyurtma ID:</b> <code>${escapeTelegramHtml(orderId)}</code>`,
      `<b>Mijoz:</b> ${escapeTelegramHtml(customerName)}`,
      `<b>Telefon:</b> ${escapeTelegramHtml(phone)}`,
      `<b>Telegram:</b> ${escapeTelegramHtml(tgHandle)}`,
      `<b>Xizmat:</b> ${escapeTelegramHtml(serviceTitle)}`,
      `<b>Byudjet:</b> ${escapeTelegramHtml(budget)}`,
      ``,
      `<b>Loyiha tavsifi:</b>`,
      escapeTelegramHtml(projectDescription),
      ``,
      `<b>Qo‘shimcha ma’lumot:</b>`,
      escapeTelegramHtml(extraText),
    ].join('\n');

    const tgResponse = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text: messageText,
        parse_mode: 'HTML',
        disable_web_page_preview: true,
      }),
    });

    const rawText = await tgResponse.text();
    let parsedTg: { ok?: boolean; error_code?: number; description?: string } | null = null;
    try {
      parsedTg = JSON.parse(rawText) as {
        ok?: boolean;
        error_code?: number;
        description?: string;
      };
    } catch {
      parsedTg = null;
    }

    if (!tgResponse.ok || parsedTg?.ok === false) {
      const description = parsedTg?.description || `Telegram API HTTP ${tgResponse.status}`;
      console.error('Telegram API error:', tgResponse.status, description);
      res.statusCode = 502;
      res.end(
        JSON.stringify({
          ok: false,
          telegramSent: false,
          needsConfig: false,
          errorCode: parsedTg?.error_code ?? tgResponse.status,
          error: description,
        })
      );
      return;
    }

    res.statusCode = 200;
    res.end(
      JSON.stringify({
        ok: true,
        telegramSent: true,
        needsConfig: false,
      })
    );
  } catch (error) {
    const msg = error instanceof Error ? error.message : 'Server xatoligi yuz berdi.';
    console.error('Vercel notify handler error:', msg);
    res.statusCode = 502;
    res.end(
      JSON.stringify({
        ok: false,
        telegramSent: false,
        needsConfig: false,
        error: msg,
      })
    );
  }
}
