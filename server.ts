import path from 'node:path';
import dotenv from 'dotenv';
import express from 'express';
import { createServer as createViteServer } from 'vite';
import { formatTelegramOrderMessage, validateOrderInput } from './src/utils/orderLogic';

dotenv.config();

const PORT = 3000;

async function startServer() {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/telegram-status', (_req, res) => {
    const missing: string[] = [];
    if (!process.env.BOT_TOKEN?.trim()) missing.push('BOT_TOKEN');
    if (!process.env.CHAT_ID?.trim()) missing.push('CHAT_ID');

    res.json({
      configured: missing.length === 0,
      missing,
    });
  });

  app.post('/api/orders/notify', async (req, res) => {
    const body = req.body ?? {};
    const orderId = typeof body.orderId === 'string' ? body.orderId.trim() : '';
    const orderInput = {
      customerName: typeof body.customerName === 'string' ? body.customerName : '',
      phone: typeof body.phone === 'string' ? body.phone : '',
      telegramUsername: typeof body.telegramUsername === 'string' ? body.telegramUsername : '',
      serviceId: typeof body.serviceId === 'string' ? body.serviceId : '',
      serviceTitle: typeof body.serviceTitle === 'string' ? body.serviceTitle : '',
      projectDescription: typeof body.projectDescription === 'string' ? body.projectDescription : '',
      budget: typeof body.budget === 'string' ? body.budget : '',
      additionalInfo: typeof body.additionalInfo === 'string' ? body.additionalInfo : '',
    };

    const errors = validateOrderInput(orderInput);
    if (!orderId || Object.keys(errors).length > 0) {
      res.status(400).json({
        ok: false,
        error: 'Buyurtma ma’lumotlari to‘liq yoki to‘g‘ri emas.',
        fieldErrors: errors,
      });
      return;
    }

    const botToken = process.env.BOT_TOKEN?.trim();
    const chatId = process.env.CHAT_ID?.trim();

    if (!botToken || !chatId) {
      res.json({
        ok: true,
        telegramSent: false,
        needsConfig: true,
        setupInstructions:
          "Telegram bot bildirishnomalarini yoqish uchun server muhitida BOT_TOKEN va CHAT_ID o'zgaruvchilarini sozlang.",
      });
      return;
    }

    try {
      const text = formatTelegramOrderMessage(orderInput, orderId);
      const tgResponse = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: chatId,
          text,
          parse_mode: 'HTML',
          disable_web_page_preview: true,
        }),
      });

      if (!tgResponse.ok) {
        const errBody = await tgResponse.text();
        console.error('Telegram API error:', tgResponse.status, errBody);
        res.status(502).json({
          ok: false,
          telegramSent: false,
          error: 'Telegram API bilan bog‘lanishda xatolik yuz berdi.',
        });
        return;
      }

      res.json({
        ok: true,
        telegramSent: true,
        needsConfig: false,
      });
    } catch (error) {
      console.error('Telegram forward error:', error);
      res.status(502).json({
        ok: false,
        telegramSent: false,
        error: 'Telegram xabarnomasini yuborib bo‘lmadi.',
      });
    }
  });

  const isProd = process.env.NODE_ENV === 'production';
  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`HUMOYUN SHOP server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
