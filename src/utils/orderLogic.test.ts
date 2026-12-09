import test from 'node:test';
import assert from 'node:assert/strict';
import {
  escapeTelegramHtml,
  filterServices,
  formatTelegramOrderMessage,
  isSafeAssetOrHttpUrl,
  normalizeTelegramUsername,
  validateOrderInput,
} from './orderLogic';
import {
  cleanEnvVar,
  getTelegramConfigStatus,
  processTelegramOrderNotification,
} from './telegramNotify';
import type { ServiceItem } from '../types';

test('normalizeTelegramUsername handles @, bare handle, and t.me links', () => {
  assert.equal(normalizeTelegramUsername('humoyun_me1'), '@humoyun_me1');
  assert.equal(normalizeTelegramUsername('@@humoyun_me1'), '@humoyun_me1');
  assert.equal(normalizeTelegramUsername('https://t.me/humoyun_me1'), '@humoyun_me1');
  assert.equal(normalizeTelegramUsername('   '), '');
});

test('validateOrderInput catches missing fields and accepts valid Uzbek order', () => {
  const invalid = validateOrderInput({
    customerName: 'A',
    phone: '123',
    telegramUsername: 'ab',
    serviceId: '',
    serviceTitle: '',
    projectDescription: 'hi',
    budget: '',
    additionalInfo: '',
  });

  assert.ok(invalid.customerName);
  assert.ok(invalid.phone);
  assert.ok(invalid.telegramUsername);
  assert.ok(invalid.serviceId);
  assert.ok(invalid.projectDescription);
  assert.ok(invalid.budget);

  const valid = validateOrderInput({
    customerName: 'Sardorbek Karimov',
    phone: '+998 90 123 45 67',
    telegramUsername: '@sardor_dev',
    serviceId: 'telegram-bot',
    serviceTitle: 'Telegram bot yaratish',
    projectDescription: 'Do‘kon uchun to‘lov tizimli Telegram bot kerak.',
    budget: '$500 - $1000',
    additionalInfo: 'Click va Payme ulanishi kerak.',
  });

  assert.deepEqual(valid, {});

  const invalidRu = validateOrderInput(
    {
      customerName: 'A',
      phone: '12',
      telegramUsername: '',
      serviceId: '',
      serviceTitle: '',
      projectDescription: 'hi',
      budget: '',
      additionalInfo: '',
    },
    'ru'
  );
  assert.ok(invalidRu.customerName?.includes('Введите имя'));

  const invalidEn = validateOrderInput(
    {
      customerName: 'A',
      phone: '12',
      telegramUsername: '',
      serviceId: '',
      serviceTitle: '',
      projectDescription: 'hi',
      budget: '',
      additionalInfo: '',
    },
    'en'
  );
  assert.ok(invalidEn.customerName?.includes('Please enter your name'));
});

test('isSafeAssetOrHttpUrl blocks javascript: and data: XSS URLs while allowing safe paths', () => {
  assert.equal(isSafeAssetOrHttpUrl('javascript:alert(1)'), false);
  assert.equal(isSafeAssetOrHttpUrl('data:text/html,<script>alert(1)</script>'), false);
  assert.equal(isSafeAssetOrHttpUrl('/uploads/../secret.txt'), false);
  assert.equal(isSafeAssetOrHttpUrl('/uploads/service-123.png'), true);
  assert.equal(isSafeAssetOrHttpUrl('/src/assets/images/hero.jpg'), true);
  assert.equal(isSafeAssetOrHttpUrl('https://humoyunshop.uz/preview.jpg'), true);
});

test('formatTelegramOrderMessage safely escapes HTML tags from user input', () => {
  const msg = formatTelegramOrderMessage(
    {
      customerName: 'Ali <script>',
      phone: '+998901112233',
      telegramUsername: 'ali_uz',
      serviceId: 'website',
      serviceTitle: 'Veb-sayt yaratish',
      projectDescription: 'Tezkor & zamonaviy sayt > 5 sahifa',
      budget: '$600',
      additionalInfo: '',
    },
    'ord-001'
  );

  assert.ok(msg.includes('Ali &lt;script&gt;'));
  assert.ok(msg.includes('Tezkor &amp; zamonaviy sayt &gt; 5 sahifa'));
  assert.ok(msg.includes('@ali_uz'));
  assert.ok(msg.includes('ord-001'));
  assert.equal(escapeTelegramHtml('<b/>'), '&lt;b/&gt;');
});

test('filterServices filters by active status, category, and search query', () => {
  const sample: ServiceItem[] = [
    {
      id: 's1',
      orderIndex: 2,
      title: 'Telegram bot yaratish',
      category: 'avtomatlashtirish',
      shortDescription: 'Savdo va xizmat botlari',
      fullDescription: 'To‘liq Telegram bot tizimi',
      priceText: '$250 dan',
      priceType: 'fixed',
      estimatedTime: '5 kun',
      benefits: ['Tezlik'],
      included: ['Admin panel'],
      visualKey: 'telegram-bot',
      isActive: true,
    },
    {
      id: 's2',
      orderIndex: 1,
      title: 'Veb-sayt yaratish',
      category: 'dasturlash',
      shortDescription: 'Korporativ saytlar',
      fullDescription: 'Zamonaviy React saytlar',
      priceText: '$400 dan',
      priceType: 'fixed',
      estimatedTime: '10 kun',
      benefits: ['SEO'],
      included: ['Hosting'],
      visualKey: 'website',
      isActive: true,
    },
    {
      id: 's3',
      orderIndex: 3,
      title: 'Yashirin xizmat',
      category: 'dasturlash',
      shortDescription: 'Nofaol',
      fullDescription: 'Nofaol xizmat',
      priceText: 'Kelishilgan holda',
      priceType: 'negotiable',
      estimatedTime: '7 kun',
      benefits: [],
      included: [],
      visualKey: 'website',
      isActive: false,
    },
  ];

  assert.equal(filterServices(sample, 'all', '').length, 2);
  assert.equal(filterServices(sample, 'all', '')[0].id, 's2');
  assert.equal(filterServices(sample, 'avtomatlashtirish', '').length, 1);
  assert.equal(filterServices(sample, 'all', 'telegram')[0].id, 's1');
});

test('cleanEnvVar strips whitespace and wrapping quotes while preserving values', () => {
  assert.equal(cleanEnvVar('  "123456:ABC"  '), '123456:ABC');
  assert.equal(cleanEnvVar("'-100998877'"), '-100998877');
  assert.equal(cleanEnvVar('   '), '');
  assert.equal(cleanEnvVar(undefined), '');
});

test('getTelegramConfigStatus reports configured only when both BOT_TOKEN and CHAT_ID exist', () => {
  assert.deepEqual(getTelegramConfigStatus({}), {
    configured: false,
    missing: ['BOT_TOKEN', 'CHAT_ID'],
  });
  assert.deepEqual(getTelegramConfigStatus({ BOT_TOKEN: '123:abc', CHAT_ID: '999' }), {
    configured: true,
    missing: [],
  });
});

test('processTelegramOrderNotification returns needsConfig when env missing and sends when configured', async () => {
  const validBody = {
    orderId: 'ord-test-1',
    customerName: 'Azizbek',
    phone: '+998 90 123 45 67',
    telegramUsername: '@aziz_dev',
    serviceId: 'website-development',
    serviceTitle: 'Veb-sayt yaratish',
    projectDescription: 'Biznes uchun zamonaviy sayt kerak.',
    budget: 'Kelishilgan holda',
    additionalInfo: '',
  };

  const missingRes = await processTelegramOrderNotification(validBody, {});
  assert.equal(missingRes.status, 200);
  assert.equal(missingRes.payload.needsConfig, true);
  assert.equal(missingRes.payload.telegramSent, false);

  let calledUrl = '';
  const okFetch = (async (url: string | URL | Request) => {
    calledUrl = String(url);
    return new Response(JSON.stringify({ ok: true, result: { message_id: 42 } }), {
      status: 200,
    });
  }) as typeof fetch;

  const okRes = await processTelegramOrderNotification(
    validBody,
    { BOT_TOKEN: '"123:TOKEN"', CHAT_ID: '123456789' },
    okFetch
  );
  assert.equal(okRes.status, 200);
  assert.equal(okRes.payload.telegramSent, true);
  assert.equal(okRes.payload.needsConfig, false);
  assert.equal(calledUrl, 'https://api.telegram.org/bot123:TOKEN/sendMessage');

  const failFetch = (async () =>
    new Response(
      JSON.stringify({ ok: false, error_code: 400, description: 'Bad Request: chat not found' }),
      { status: 400 }
    )) as typeof fetch;

  const failRes = await processTelegramOrderNotification(
    validBody,
    { BOT_TOKEN: '123:TOKEN', CHAT_ID: '000' },
    failFetch
  );
  assert.equal(failRes.status, 502);
  assert.equal(failRes.payload.telegramSent, false);
  assert.equal(failRes.payload.needsConfig, false);
  assert.equal(failRes.payload.error, 'Bad Request: chat not found');
});

