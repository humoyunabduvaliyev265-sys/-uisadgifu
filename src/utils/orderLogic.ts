import type { Language, OrderInput, ServiceCategory, ServiceItem } from '../types';

export interface OrderValidationErrors {
  customerName?: string;
  phone?: string;
  telegramUsername?: string;
  serviceId?: string;
  projectDescription?: string;
  budget?: string;
}

export function normalizeTelegramUsername(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return '';
  const cleaned = trimmed.replace(/^https?:\/\/(t\.me|telegram\.me)\//i, '').replace(/^@+/, '');
  return cleaned ? `@${cleaned}` : '';
}

export function isValidUzbekOrIntlPhone(raw: string): boolean {
  const digits = raw.replace(/\D/g, '');
  return digits.length >= 9 && digits.length <= 15;
}

const VALIDATION_MESSAGES: Record<
  Language,
  {
    nameMin: string;
    nameMax: string;
    phone: string;
    telegram: string;
    service: string;
    descMin: string;
    descMax: string;
    budget: string;
  }
> = {
  uz: {
    nameMin: 'Ismingizni kamida 2 ta harf bilan kiriting.',
    nameMax: 'Ism 100 ta belgidan oshmasligi kerak.',
    phone: 'Telefon raqamingizni to‘g‘ri kiriting (masalan: +998 90 123 45 67).',
    telegram: 'Telegram username kamida 4 ta harf/raqamdan iborat bo‘lishi kerak.',
    service: 'Iltimos, xizmat turini tanlang.',
    descMin: 'Loyiha tavsifini kamida 5 ta belgi bilan yozing.',
    descMax: 'Loyiha tavsifi 2000 ta belgidan oshmasligi kerak.',
    budget: 'Taxminiy byudjetni tanlang yoki kiriting.',
  },
  ru: {
    nameMin: 'Введите имя (минимум 2 символа).',
    nameMax: 'Имя не должно превышать 100 символов.',
    phone: 'Введите корректный номер телефона (например: +998 90 123 45 67).',
    telegram: 'Имя пользователя Telegram должно содержать не менее 4 символов.',
    service: 'Пожалуйста, выберите тип услуги.',
    descMin: 'Опишите проект минимум в 5 символах.',
    descMax: 'Описание проекта не должно превышать 2000 символов.',
    budget: 'Выберите или укажите ориентировочный бюджет.',
  },
  en: {
    nameMin: 'Please enter your name (at least 2 characters).',
    nameMax: 'Name must not exceed 100 characters.',
    phone: 'Please enter a valid phone number (e.g., +998 90 123 45 67).',
    telegram: 'Telegram username must contain at least 4 letters or numbers.',
    service: 'Please select a service.',
    descMin: 'Please describe your project (at least 5 characters).',
    descMax: 'Project description must not exceed 2000 characters.',
    budget: 'Please select an estimated budget.',
  },
};

export function validateOrderInput(
  input: OrderInput,
  lang: Language = 'uz'
): OrderValidationErrors {
  const errors: OrderValidationErrors = {};
  const msg = VALIDATION_MESSAGES[lang] ?? VALIDATION_MESSAGES.uz;

  const name = input.customerName.trim();
  if (name.length < 2) {
    errors.customerName = msg.nameMin;
  } else if (name.length > 100) {
    errors.customerName = msg.nameMax;
  }

  if (!isValidUzbekOrIntlPhone(input.phone)) {
    errors.phone = msg.phone;
  }

  const tg = input.telegramUsername.trim();
  if (tg) {
    const bare = tg.replace(/^@+/, '');
    if (!/^[a-zA-Z0-9_]{4,32}$/.test(bare)) {
      errors.telegramUsername = msg.telegram;
    }
  }

  if (!input.serviceId.trim() || !input.serviceTitle.trim()) {
    errors.serviceId = msg.service;
  }

  const desc = input.projectDescription.trim();
  if (desc.length < 5) {
    errors.projectDescription = msg.descMin;
  } else if (desc.length > 2000) {
    errors.projectDescription = msg.descMax;
  }

  if (!input.budget.trim()) {
    errors.budget = msg.budget;
  }

  return errors;
}

export function isSafeAssetOrHttpUrl(url: string | undefined): boolean {
  if (!url) return false;
  const trimmed = url.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith('/src/assets/') || trimmed.startsWith('/uploads/')) {
    return !trimmed.includes('..');
  }
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function escapeTelegramHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export function formatTelegramOrderMessage(input: OrderInput, orderId: string): string {
  const tg = normalizeTelegramUsername(input.telegramUsername) || 'Ko‘rsatilmagan';
  const extra = input.additionalInfo.trim() || 'Yo‘q';

  return [
    `<b>YANGI BUYURTMA — HUMOYUN SHOP</b>`,
    ``,
    `<b>Buyurtma ID:</b> <code>${escapeTelegramHtml(orderId)}</code>`,
    `<b>Mijoz:</b> ${escapeTelegramHtml(input.customerName.trim())}`,
    `<b>Telefon:</b> ${escapeTelegramHtml(input.phone.trim())}`,
    `<b>Telegram:</b> ${escapeTelegramHtml(tg)}`,
    `<b>Xizmat:</b> ${escapeTelegramHtml(input.serviceTitle.trim())}`,
    `<b>Byudjet:</b> ${escapeTelegramHtml(input.budget.trim())}`,
    ``,
    `<b>Loyiha tavsifi:</b>`,
    escapeTelegramHtml(input.projectDescription.trim()),
    ``,
    `<b>Qo‘shimcha ma’lumot:</b>`,
    escapeTelegramHtml(extra),
  ].join('\n');
}

export function filterServices(
  services: ServiceItem[],
  category: ServiceCategory | 'all',
  searchQuery: string
): ServiceItem[] {
  const q = searchQuery.trim().toLowerCase();
  return services
    .filter((s) => s.isActive)
    .filter((s) => category === 'all' || s.category === category)
    .filter((s) => {
      if (!q) return true;
      return (
        s.title.toLowerCase().includes(q) ||
        s.shortDescription.toLowerCase().includes(q) ||
        s.fullDescription.toLowerCase().includes(q)
      );
    })
    .sort((a, b) => a.orderIndex - b.orderIndex);
}
