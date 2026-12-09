import { Check, Clock, X } from 'lucide-react';
import { useEffect } from 'react';
import { TRANSLATIONS } from '../i18n';
import type { Language, ServiceItem } from '../types';
import { ServiceVisual } from './ServiceVisual';

interface ServiceDetailModalProps {
  lang: Language;
  service: ServiceItem | null;
  onClose: () => void;
  onOrder: (service: ServiceItem) => void;
}

export function ServiceDetailModal({ lang, service, onClose, onOrder }: ServiceDetailModalProps) {
  const t = TRANSLATIONS[lang];

  useEffect(() => {
    if (!service) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [service, onClose]);

  if (!service) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-detail-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 dark:bg-black/80 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="glass-modal relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={t.detailModal.closeAria}
          className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-300/80 dark:border-slate-700/80 bg-white/85 dark:bg-[#05070e]/90 text-slate-800 dark:text-slate-200 hover:text-slate-950 dark:hover:text-white backdrop-blur-md cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Visual header */}
        <div className="h-48 sm:h-56 w-full overflow-hidden border-b border-slate-200/80 dark:border-slate-800">
          <ServiceVisual
            visualKey={service.visualKey}
            title={service.title}
            customImageUrl={service.customImageUrl}
          />
        </div>

        <div className="p-5 sm:p-7">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <span className="font-medium text-blue-600 dark:text-blue-400">
              {t.categories[service.category]}
            </span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1 font-mono-nums text-blue-600 dark:text-blue-300">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              {service.estimatedTime}
            </span>
          </div>

          <h2
            id="service-detail-title"
            className="mt-1.5 font-display text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl"
          >
            {service.title}
          </h2>

          <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
            {service.fullDescription}
          </p>

          <div className="mt-6 grid grid-cols-1 gap-6 border-t border-slate-200/80 dark:border-slate-800 pt-5 sm:grid-cols-2">
            <div>
              <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                {t.detailModal.benefitsTitle}
              </h3>
              <ul className="mt-2.5 space-y-2 text-sm text-slate-700 dark:text-slate-300">
                {service.benefits.map((item, index) => (
                  <li key={index} className="flex items-start gap-2.5">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-blue-600 dark:text-blue-400"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                {t.detailModal.includedTitle}
              </h3>
              <ul className="mt-2.5 space-y-2 text-sm text-slate-700 dark:text-slate-300">
                {service.included.map((item, index) => (
                  <li key={index} className="flex items-start gap-2.5">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-violet-600 dark:text-violet-400"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Purchase footer inside detail modal */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200/80 dark:border-slate-800 pt-5">
            <div>
              <span className="block text-xs text-slate-500 dark:text-slate-400">
                {t.detailModal.priceTimeLabel}
              </span>
              <div className="mt-0.5 flex items-baseline gap-3">
                <span className="text-xl font-bold text-slate-900 dark:text-white">
                  {t.servicesSection.negotiablePrice}
                </span>
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  · {service.estimatedTime}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onOrder(service)}
              className="rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-3 text-sm font-semibold text-white hover:from-blue-500 hover:to-violet-500 transition-all whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t.detailModal.orderBtn}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
