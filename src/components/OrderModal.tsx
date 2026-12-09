import { X } from 'lucide-react';
import { useEffect } from 'react';
import { TRANSLATIONS } from '../i18n';
import type { Language, ServiceItem } from '../types';
import { OrderForm } from './OrderForm';

interface OrderModalProps {
  lang: Language;
  open: boolean;
  services: ServiceItem[];
  selectedServiceId?: string;
  onClose: () => void;
}

export function OrderModal({
  lang,
  open,
  services,
  selectedServiceId,
  onClose,
}: OrderModalProps) {
  const t = TRANSLATIONS[lang];

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="order-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 dark:bg-black/80 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="glass-modal relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-200/80 dark:border-slate-800 pb-4">
          <div>
            <p className="text-xs font-semibold text-blue-600 dark:text-blue-400">HUMOYUN SHOP</p>
            <h2
              id="order-modal-title"
              className="mt-1 font-display text-2xl font-bold text-slate-900 dark:text-white"
            >
              {t.orderModal.title}
            </h2>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
              {t.orderModal.subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.orderModal.closeAria}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-300/80 dark:border-slate-700/80 bg-white/80 dark:bg-[#05070e] text-slate-700 dark:text-slate-200 hover:text-slate-950 dark:hover:text-white cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-6">
          <OrderForm
            lang={lang}
            formIdPrefix="modal"
            services={services}
            initialServiceId={selectedServiceId}
            onSuccessClose={onClose}
          />
        </div>
      </div>
    </div>
  );
}
