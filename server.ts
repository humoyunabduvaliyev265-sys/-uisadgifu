import path from 'node:path';
import dotenv from 'dotenv';
import express from 'express';
import { createServer as createViteServer } from 'vite';
import {
  getTelegramConfigStatus,
  processTelegramOrderNotification,
} from './src/utils/telegramNotify';

dotenv.config();

const PORT = 3000;

async function startServer() {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/telegram-status', (_req, res) => {
    res.json(getTelegramConfigStatus(process.env));
  });

  app.post('/api/orders/notify', async (req, res) => {
    const result = await processTelegramOrderNotification(req.body, process.env);
    res.status(result.status).json(result.payload);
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
