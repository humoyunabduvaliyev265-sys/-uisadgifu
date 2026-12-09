export type Language = 'uz' | 'ru' | 'en';
export type ThemeMode = 'dark' | 'light';

export type ServiceCategory =
  | 'dasturlash'
  | 'dizayn'
  | 'marketing'
  | 'media'
  | 'avtomatlashtirish';

export type OrderStatus = 'new' | 'in_progress' | 'completed' | 'cancelled';

export interface ServiceItem {
  id: string;
  orderIndex: number;
  title: string;
  category: ServiceCategory;
  shortDescription: string;
  fullDescription: string;
  priceText: string;
  priceType: 'fixed' | 'negotiable';
  estimatedTime: string;
  benefits: string[];
  included: string[];
  visualKey: string;
  customImageUrl?: string;
  isActive: boolean;
}

export interface OrderRecord {
  id: string;
  customerName: string;
  phone: string;
  telegramUsername: string;
  serviceId: string;
  serviceTitle: string;
  projectDescription: string;
  budget: string;
  additionalInfo: string;
  status: OrderStatus;
  telegramSent: boolean;
  createdAt?: string;
}

export interface OrderInput {
  customerName: string;
  phone: string;
  telegramUsername: string;
  serviceId: string;
  serviceTitle: string;
  projectDescription: string;
  budget: string;
  additionalInfo: string;
}

export interface PortfolioItem {
  id: string;
  orderIndex: number;
  title: string;
  category: string;
  shortDescription: string;
  clientOrImpact: string;
  imageUrl: string;
  tags: string[];
}

export interface ReviewItem {
  id: string;
  orderIndex: number;
  authorName: string;
  authorRole: string;
  company: string;
  rating: number;
  quote: string;
  outcomeMetric: string;
}

export interface TelegramStatus {
  configured: boolean;
  missing: string[];
}
