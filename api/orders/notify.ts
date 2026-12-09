import type { IncomingMessage, ServerResponse } from 'node:http';
import { processTelegramOrderNotification } from '../../src/utils/telegramNotify';

type NodeReq = IncomingMessage & { body?: unknown };

async function readJsonBody(req: NodeReq): Promise<unknown> {
  if (req.body !== undefined) {
    if (typeof req.body === 'string') {
      try {
        return JSON.parse(req.body);
      } catch {
        return {};
      }
    }
    return req.body;
  }

  const chunks: Buffer[] = [];
  for await (const chunk of req) {
    chunks.push(typeof chunk === 'string' ? Buffer.from(chunk) : chunk);
  }
  const raw = Buffer.concat(chunks).toString('utf8').trim();
  if (!raw) return {};
  try {
    return JSON.parse(raw);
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

  const body = await readJsonBody(req);
  const result = await processTelegramOrderNotification(body, process.env);

  res.statusCode = result.status;
  res.end(JSON.stringify(result.payload));
}
