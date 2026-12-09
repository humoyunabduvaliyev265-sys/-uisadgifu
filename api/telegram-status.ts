import type { IncomingMessage, ServerResponse } from 'node:http';

function cleanEnvVar(value: string | undefined): string {
  if (!value) return '';
  return value.trim().replace(/^(['"])(.*)\1$/, '$2').trim();
}

export default function handler(req: IncomingMessage, res: ServerResponse) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');

  if (req.method !== 'GET') {
    res.statusCode = 405;
    res.end(JSON.stringify({ ok: false, error: 'Method Not Allowed' }));
    return;
  }

  const missing: string[] = [];
  if (!cleanEnvVar(process.env.BOT_TOKEN)) missing.push('BOT_TOKEN');
  if (!cleanEnvVar(process.env.CHAT_ID)) missing.push('CHAT_ID');

  res.statusCode = 200;
  res.end(
    JSON.stringify({
      configured: missing.length === 0,
      missing,
    })
  );
}
