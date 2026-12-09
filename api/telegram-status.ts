import type { IncomingMessage, ServerResponse } from 'node:http';
import { getTelegramConfigStatus } from '../src/utils/telegramNotify';

export default function handler(req: IncomingMessage, res: ServerResponse) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');

  if (req.method !== 'GET') {
    res.statusCode = 405;
    res.end(JSON.stringify({ ok: false, error: 'Method Not Allowed' }));
    return;
  }

  res.statusCode = 200;
  res.end(JSON.stringify(getTelegramConfigStatus(process.env)));
}
