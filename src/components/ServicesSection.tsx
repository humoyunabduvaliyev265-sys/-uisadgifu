import { ArrowUpRight, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { TRANSLATIONS } from '../i18n';
import type { Language, ServiceCategory, ServiceItem } from '../types';
import { filterServices } from '../utils/orderLogic';
import { ServiceVisual } from './ServiceVisual';

interface ServicesSectionProps {
  lang: Language;
  services: ServiceItem[];
  loading: boolean;
  onSelectService: (service: ServiceItem) => void;
  onOrderService: (service: ServiceItem) => void;
}

const CATEGORIES: Array<ServiceCategory | 'all'> = [
  'all',
  'dasturlash',
  'dizayn',
  'avtomatlashtirish',
  'marketing',
  'media',
];

export function ServicesSection({
  lang,
  services,
  loading,
  onSelectService,
  onOrderService,
}: ServicesSectionProps) {
  const t = TRANSLATIONS[lang];
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategory | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = useMemo(
    () => filterServices(services, selectedCategory, searchQuery),
    [services, selectedCategory, searchQuery]
  );

  return (
    <section
      id="xizmatlar"
      className="relative overflow-hidden py-16 sm:py-24 border-b border-slate-200/80 dark:border-slate-800/70"
    >
      {/* Subtle ambient depth glows for glass card refraction */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 -left-24 h-96 w-96 rounded-full bg-blue-500/12 dark:bg-blue-600/12 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-20 -right-24 h-96 w-96 rounded-full bg-violet-500/12 dark:bg-violet-600/12 blur-[120px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-blue-600 dark:text-blue-400">
              {t.servicesSection.eyebrow}
            </p>
            <h2
              className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              {t.servicesSection.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base">
              {t.servicesSection.subtitle}
            </p>
          </div>

          {/* Search input with glass surface */}
          <div className="relative w-full lg:w-80">
            <label htmlFor="service-search" className="sr-only">
              {t.servicesSection.searchLabel}
            </label>
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 dark:text-slate-400 z-10"
              aria-hidden="true"
            />
            <input
              id="service-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.servicesSection.searchPlaceholder}
              className="glass-surface w-full rounded-xl py-2.5 pl-10 pr-4 text-sm text-slate-900 dark:text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>
        </div>

        {/* Category Filter Segmented Controls */}
        <div
          role="tablist"
          aria-label={t.servicesSection.eyebrow}
          className="mt-8 flex flex-wrap items-center gap-2 border-b border-slate-200/80 dark:border-slate-800/80 pb-5"
        >
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-xl px-4 py-2 text-xs font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                  active
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20'
                    : 'glass-surface text-slate-700 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white hover:border-blue-500/40'
                }`}
              >
                {t.categories[cat]}
              </button>
            );
          })}
        </div>

        {/* Loading skeleton or Catalog Grid */}
        {loading ? (
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div
                key={idx}
                className="glass-surface h-96 animate-pulse rounded-2xl"
              />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="glass-surface mt-12 rounded-2xl p-12 text-center">
            <p className="text-base font-medium text-slate-800 dark:text-slate-200">
              {t.servicesSection.emptyTitle}
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('all');
                setSearchQuery('');
              }}
              className="mt-4 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-500 cursor-pointer"
            >
              {t.servicesSection.resetBtn}
            </button>
          </div>
        ) : (
          <div
            data-testid="services-grid"
            className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {filtered.map((service) => (
              <article
                key={service.id}
                className="glass-surface group flex flex-col overflow-hidden rounded-2xl transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-500/50"
              >
                {/* Media slot */}
                <button
                  type="button"
                  onClick={() => onSelectService(service)}
                  aria-label={`${service.title} — ${t.servicesSection.detailBtn}`}
                  className="relative aspect-[16/10] w-full overflow-hidden border-b border-slate-200/70 dark:border-slate-800/80 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500"
                >
                  <ServiceVisual
                    visualKey={service.visualKey}
                    title={service.title}
                    customImageUrl={service.customImageUrl}
                  />
                </button>

                {/* Content */}
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-medium text-blue-600 dark:text-blue-400">
                      {t.categories[service.category]}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono-nums">{service.estimatedTime}</span>
                  </div>

                  <h3 className="mt-2 font-display text-lg font-semibold text-slate-900 dark:text-white">
                    <button
                      type="button"
                      onClick={() => onSelectService(service)}
                      className="text-left hover:text-blue-600 dark:hover:text-blue-400 transition-colors cursor-pointer focus-visible:outline-none focus-visible:underline"
                    >
                      {service.title}
                    </button>
                  </h3>

                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {service.shortDescription}
                  </p>

                  <div className="mt-auto pt-5 flex items-center justify-between gap-3 border-t border-slate-200/70 dark:border-slate-800/70">
                    <div>
                      <span className="block text-[11px] text-slate-500 dark:text-slate-500">
                        {t.servicesSection.priceLabel}
                      </span>
                      <span className="text-sm font-semibold text-slate-900 dark:text-white">
                        {t.servicesSection.negotiablePrice}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => onSelectService(service)}
                        aria-label={`${service.title} — ${t.servicesSection.detailBtn}`}
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-300/90 dark:border-slate-700 bg-white/70 dark:bg-slate-900/70 px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 hover:border-blue-500/60 hover:text-slate-950 dark:hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        {t.servicesSection.detailBtn}
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onOrderService(service)}
                        aria-label={`${service.title} — ${t.servicesSection.orderBtn}`}
                        className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-blue-500 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        {t.servicesSection.orderBtn}
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
