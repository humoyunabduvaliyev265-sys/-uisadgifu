import { CheckCircle2, Info, Send } from 'lucide-react';
import { useEffect, useState } from 'react';
import { collection, doc, serverTimestamp, setDoc } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';
import { TRANSLATIONS } from '../i18n';
import type { Language, ServiceItem } from '../types';
import {
  normalizeTelegramUsername,
  type OrderValidationErrors,
  validateOrderInput,
} from '../utils/orderLogic';

interface OrderFormProps {
  lang: Language;
  services: ServiceItem[];
  initialServiceId?: string;
  onSuccessClose?: () => void;
  formIdPrefix?: string;
}

const FIXED_BUDGET_TIERS = [
  '$100 – $300',
  '$300 – $600',
  '$600 – $1 200',
  '$1 200 – $3 000',
  '$3 000+',
];

const NEGOTIABLE_VARIANTS = new Set([
  TRANSLATIONS.uz.orderForm.negotiableOption,
  TRANSLATIONS.ru.orderForm.negotiableOption,
  TRANSLATIONS.en.orderForm.negotiableOption,
]);

export function OrderForm({
  lang,
  services,
  initialServiceId,
  onSuccessClose,
  formIdPrefix = 'inline',
}: OrderFormProps) {
  const t = TRANSLATIONS[lang];
  const budgetOptions = [t.orderForm.negotiableOption, ...FIXED_BUDGET_TIERS];
  const activeServices = services.filter((s) => s.isActive);

  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [telegramUsername, setTelegramUsername] = useState('');
  const [serviceId, setServiceId] = useState(
    initialServiceId || activeServices[0]?.id || 'website-development'
  );
  const [projectDescription, setProjectDescription] = useState('');
  const [budget, setBudget] = useState(t.orderForm.negotiableOption);
  const [additionalInfo, setAdditionalInfo] = useState('');

  const [errors, setErrors] = useState<OrderValidationErrors>({});
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedState, setSubmittedState] = useState<{
    orderId: string;
    telegramSent: boolean;
    needsConfig: boolean;
    telegramError?: string;
  } | null>(null);

  useEffect(() => {
    if (initialServiceId) {
      setServiceId(initialServiceId);
    }
  }, [initialServiceId]);

  useEffect(() => {
    if (NEGOTIABLE_VARIANTS.has(budget)) {
      setBudget(t.orderForm.negotiableOption);
    }
  }, [lang, budget, t.orderForm.negotiableOption]);

  const selectedService =
    activeServices.find((s) => s.id === serviceId) || activeServices[0];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError('');

    const payload = {
      customerName: customerName.trim(),
      phone: phone.trim(),
      telegramUsername: normalizeTelegramUsername(telegramUsername),
      serviceId: selectedService?.id || serviceId,
      serviceTitle: selectedService?.title || serviceId,
      projectDescription: projectDescription.trim(),
      budget: budget.trim(),
      additionalInfo: additionalInfo.trim(),
    };

    const validation = validateOrderInput(payload, lang);
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }

    setErrors({});
    setSubmitting(true);

    try {
      const newOrderRef = doc(collection(db, 'orders'));
      const orderId = newOrderRef.id;

      try {
        await setDoc(newOrderRef, {
          ...payload,
          status: 'new',
          telegramSent: false,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      } catch (fsErr) {
        handleFirestoreError(fsErr, OperationType.CREATE, `orders/${orderId}`);
      }

      let telegramSent = false;
      let needsConfig = false;
      let telegramError: string | undefined;

      try {
        const res = await fetch('/api/orders/notify', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ orderId, ...payload }),
        });
        let data: {
          telegramSent?: boolean;
          needsConfig?: boolean;
          error?: string;
        } | null = null;
        try {
          data = (await res.json()) as {
            telegramSent?: boolean;
            needsConfig?: boolean;
            error?: string;
          };
        } catch {
          data = null;
        }

        if (res.ok && data) {
          telegramSent = Boolean(data.telegramSent);
          needsConfig = Boolean(data.needsConfig);
        } else {
          telegramError = data?.error || `HTTP ${res.status}`;
        }
      } catch {
        telegramError = 'API serveriga ulanib bo‘lmadi.';
      }

      setSubmittedState({ orderId, telegramSent, needsConfig, telegramError });
      setCustomerName('');
      setPhone('');
      setTelegramUsername('');
      setProjectDescription('');
      setAdditionalInfo('');
    } catch (err) {
      console.error(err);
      setSubmitError(t.orderForm.submitError);
    } finally {
      setSubmitting(false);
    }
  };

  if (submittedState) {
    return (
      <div
        data-testid="order-success"
        className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 dark:bg-emerald-950/25 p-6 text-center backdrop-blur-md sm:p-8"
      >
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
          <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
        </div>
        <h3 className="mt-4 font-display text-xl font-bold text-slate-900 dark:text-white">
          {t.orderForm.successTitle}
        </h3>
        <p className="mt-2 text-sm text-slate-700 dark:text-slate-300">
          {t.orderForm.orderIdLabel}{' '}
          <span className="font-mono-nums text-blue-600 dark:text-blue-300">
            {submittedState.orderId}
          </span>
        </p>

        {submittedState.needsConfig && !submittedState.telegramSent && (
          <div className="mt-5 rounded-lg border border-amber-500/40 bg-amber-500/10 dark:bg-amber-950/25 p-4 text-left text-xs text-amber-800 dark:text-amber-200">
            <p className="flex items-center gap-1.5 font-semibold text-amber-700 dark:text-amber-300">
              <Info className="h-4 w-4 shrink-0" aria-hidden="true" />
              {t.orderForm.tgNoteTitle}
            </p>
            <p className="mt-1.5 leading-relaxed text-amber-900/90 dark:text-amber-100/90">
              {t.orderForm.tgNoteBodyPrefix} <code className="font-mono">BOT_TOKEN</code>{' '}
              {t.orderForm.tgNoteBodyMiddle} <code className="font-mono">CHAT_ID</code>{' '}
              {t.orderForm.tgNoteBodySuffix}
            </p>
          </div>
        )}

        {submittedState.telegramError && !submittedState.telegramSent && (
          <div className="mt-5 rounded-lg border border-rose-500/40 bg-rose-500/10 dark:bg-rose-950/25 p-4 text-left text-xs text-rose-800 dark:text-rose-200">
            <p className="flex items-center gap-1.5 font-semibold text-rose-700 dark:text-rose-300">
              <Info className="h-4 w-4 shrink-0" aria-hidden="true" />
              {t.orderForm.tgErrTitle}
            </p>
            <p className="mt-1.5 leading-relaxed">{t.orderForm.tgErrHint}</p>
            <p className="mt-1 font-mono text-[11px] opacity-85">
              {submittedState.telegramError}
            </p>
          </div>
        )}

        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => setSubmittedState(null)}
            className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white/80 dark:bg-slate-900 px-4 py-2 text-sm font-medium text-slate-800 dark:text-slate-200 hover:text-slate-950 dark:hover:text-white cursor-pointer"
          >
            {t.orderForm.orderAnother}
          </button>
          {onSuccessClose && (
            <button
              type="button"
              onClick={onSuccessClose}
              className="rounded-lg bg-blue-600 px-5 py-2 text-sm font-semibold text-white hover:bg-blue-500 cursor-pointer"
            >
              {t.orderForm.closeBtn}
            </button>
          )}
        </div>
      </div>
    );
  }

  const inputClassName =
    'mt-1.5 w-full rounded-xl border border-slate-300/90 dark:border-slate-700/80 bg-white/80 dark:bg-[#05070e]/85 px-3.5 py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 backdrop-blur-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500';
  const labelClassName = 'block text-xs font-medium text-slate-700 dark:text-slate-300';

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={`${formIdPrefix}-order-name`} className={labelClassName}>
            {t.orderForm.nameLabel}
          </label>
          <input
            id={`${formIdPrefix}-order-name`}
            name="customerName"
            type="text"
            required
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            placeholder={t.orderForm.namePlaceholder}
            className={inputClassName}
          />
          {errors.customerName && (
            <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">{errors.customerName}</p>
          )}
        </div>

        <div>
          <label htmlFor={`${formIdPrefix}-order-phone`} className={labelClassName}>
            {t.orderForm.phoneLabel}
          </label>
          <input
            id={`${formIdPrefix}-order-phone`}
            name="phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+998 90 123 45 67"
            className={inputClassName}
          />
          {errors.phone && (
            <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">{errors.phone}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={`${formIdPrefix}-order-telegram`} className={labelClassName}>
            {t.orderForm.telegramLabel}
          </label>
          <input
            id={`${formIdPrefix}-order-telegram`}
            name="telegramUsername"
            type="text"
            value={telegramUsername}
            onChange={(e) => setTelegramUsername(e.target.value)}
            placeholder="@username"
            className={inputClassName}
          />
          {errors.telegramUsername && (
            <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">
              {errors.telegramUsername}
            </p>
          )}
        </div>

        <div>
          <label htmlFor={`${formIdPrefix}-order-budget`} className={labelClassName}>
            {t.orderForm.budgetLabel}
          </label>
          <select
            id={`${formIdPrefix}-order-budget`}
            name="budget"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            className={inputClassName}
          >
            {budgetOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          {errors.budget && (
            <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">{errors.budget}</p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor={`${formIdPrefix}-order-service`} className={labelClassName}>
          {t.orderForm.serviceLabel}
        </label>
        <select
          id={`${formIdPrefix}-order-service`}
          name="serviceId"
          value={serviceId}
          onChange={(e) => setServiceId(e.target.value)}
          className={inputClassName}
        >
          {activeServices.map((srv) => (
            <option key={srv.id} value={srv.id}>
              {srv.title} ({t.servicesSection.negotiablePrice})
            </option>
          ))}
        </select>
        {errors.serviceId && (
          <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">{errors.serviceId}</p>
        )}
      </div>

      <div>
        <label htmlFor={`${formIdPrefix}-order-description`} className={labelClassName}>
          {t.orderForm.descriptionLabel}
        </label>
        <textarea
          id={`${formIdPrefix}-order-description`}
          name="projectDescription"
          rows={3}
          required
          value={projectDescription}
          onChange={(e) => setProjectDescription(e.target.value)}
          placeholder={t.orderForm.descriptionPlaceholder}
          className={inputClassName}
        />
        {errors.projectDescription && (
          <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">
            {errors.projectDescription}
          </p>
        )}
      </div>

      <div>
        <label htmlFor={`${formIdPrefix}-order-extra`} className={labelClassName}>
          {t.orderForm.extraLabel}
        </label>
        <input
          id={`${formIdPrefix}-order-extra`}
          name="additionalInfo"
          type="text"
          value={additionalInfo}
          onChange={(e) => setAdditionalInfo(e.target.value)}
          placeholder={t.orderForm.extraPlaceholder}
          className={inputClassName}
        />
      </div>

      {submitError && (
        <div
          role="alert"
          className="rounded-lg border border-rose-500/40 bg-rose-500/10 p-3 text-xs text-rose-700 dark:text-rose-300"
        >
          {submitError}
        </div>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-3 text-sm font-semibold text-white hover:from-blue-500 hover:to-violet-500 disabled:opacity-60 transition-all cursor-pointer"
      >
        <Send className="h-4 w-4" aria-hidden="true" />
        {submitting ? t.orderForm.submittingBtn : t.orderForm.submitBtn}
      </button>
    </form>
  );
}
