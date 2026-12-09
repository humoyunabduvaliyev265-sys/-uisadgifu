import { formatTelegramOrderMessage, validateOrderInput } from './orderLogic';

export interface TelegramConfigStatus {
  configured: boolean;
  missing: string[];
}

export interface TelegramNotifyResult {
  status: number;
  payload: {
    ok: boolean;
    telegramSent?: boolean;
    needsConfig?: boolean;
    missing?: string[];
    errorCode?: number;
    error?: string;
    fieldErrors?: Record<string, string>;
    setupInstructions?: string;
  };
}

export function cleanEnvVar(value: string | undefined): string {
  if (!value) return '';
  return value.trim().replace(/^(['"])(.*)\1$/, '$2').trim();
}

export function getTelegramConfigStatus(
  env: Record<string, string | undefined>
): TelegramConfigStatus {
  const missing: string[] = [];
  if (!cleanEnvVar(env.BOT_TOKEN)) missing.push('BOT_TOKEN');
  if (!cleanEnvVar(env.CHAT_ID)) missing.push('CHAT_ID');

  return {
    configured: missing.length === 0,
    missing,
  };
}

export async function processTelegramOrderNotification(
  rawBody: unknown,
  env: Record<string, string | undefined>,
  fetchFn: typeof fetch = fetch
): Promise<TelegramNotifyResult> {
  const body = (rawBody && typeof rawBody === 'object' ? rawBody : {}) as Record<string, unknown>;
  const orderId = typeof body.orderId === 'string' ? body.orderId.trim() : '';
  const orderInput = {
    customerName: typeof body.customerName === 'string' ? body.customerName : '',
    phone: typeof body.phone === 'string' ? body.phone : '',
    telegramUsername: typeof body.telegramUsername === 'string' ? body.telegramUsername : '',
    serviceId: typeof body.serviceId === 'string' ? body.serviceId : '',
    serviceTitle: typeof body.serviceTitle === 'string' ? body.serviceTitle : '',
    projectDescription:
      typeof body.projectDescription === 'string' ? body.projectDescription : '',
    budget: typeof body.budget === 'string' ? body.budget : '',
    additionalInfo: typeof body.additionalInfo === 'string' ? body.additionalInfo : '',
  };

  const errors = validateOrderInput(orderInput);
  if (!orderId || Object.keys(errors).length > 0) {
    return {
      status: 400,
      payload: {
        ok: false,
        telegramSent: false,
        needsConfig: false,
        error: 'Buyurtma ma’lumotlari to‘liq yoki to‘g‘ri emas.',
        fieldErrors: errors as Record<string, string>,
      },
    };
  }

  const botToken = cleanEnvVar(env.BOT_TOKEN);
  const chatId = cleanEnvVar(env.CHAT_ID);
  const statusInfo = getTelegramConfigStatus(env);

  if (!botToken || !chatId) {
    return {
      status: 200,
      payload: {
        ok: true,
        telegramSent: false,
        needsConfig: true,
        missing: statusInfo.missing,
        setupInstructions:
          "Telegram bot bildirishnomalarini yoqish uchun server muhitida BOT_TOKEN va CHAT_ID o'zgaruvchilarini sozlang.",
      },
    };
  }

  try {
    const text = formatTelegramOrderMessage(orderInput, orderId);
    const tgResponse = await fetchFn(`https://api.telegram.org/bot${botToken}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text,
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
      const description =
        parsedTg?.description || `Telegram API HTTP ${tgResponse.status}`;
      console.error('Telegram API error:', tgResponse.status, description);
      return {
        status: 502,
        payload: {
          ok: false,
          telegramSent: false,
          needsConfig: false,
          errorCode: parsedTg?.error_code ?? tgResponse.status,
          error: description,
        },
      };
    }

    return {
      status: 200,
      payload: {
        ok: true,
        telegramSent: true,
        needsConfig: false,
      },
    };
  } catch (error) {
    console.error('Telegram forward error:', error instanceof Error ? error.message : 'Network error');
    return {
      status: 502,
      payload: {
        ok: false,
        telegramSent: false,
        needsConfig: false,
        error: 'Telegram serveriga ulanishda tarmoq xatoligi yuz berdi.',
      },
    };
  }
}
