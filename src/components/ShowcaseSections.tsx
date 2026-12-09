import { ChevronDown, ExternalLink, Phone, Send, Star, X } from 'lucide-react';
import { useState } from 'react';
import { ABOUT_IMAGE } from '../data/catalog';
import { TRANSLATIONS } from '../i18n';
import type { Language, PortfolioItem, ReviewItem, ServiceItem } from '../types';
import { isSafeAssetOrHttpUrl } from '../utils/orderLogic';
import { OrderForm } from './OrderForm';

interface ShowcaseSectionsProps {
  lang: Language;
  portfolio: PortfolioItem[];
  reviews: ReviewItem[];
  services: ServiceItem[];
  onOpenOrder: () => void;
}

export function ShowcaseSections({
  lang,
  portfolio,
  reviews,
  services,
  onOpenOrder,
}: ShowcaseSectionsProps) {
  const t = TRANSLATIONS[lang];
  const [selectedProject, setSelectedProject] = useState<PortfolioItem | null>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <>
      {/* 1. BIZ HAQIMIZDA */}
      <section
        id="biz-haqimizda"
        className="py-16 sm:py-24 border-b border-slate-200/80 dark:border-slate-800/70"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <div className="glass-surface h-72 sm:h-96 lg:h-full overflow-hidden rounded-2xl">
                <img
                  src={ABOUT_IMAGE}
                  alt={t.about.imgAlt}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-xs font-semibold tracking-wider text-blue-600 dark:text-blue-400">
                {t.about.eyebrow}
              </p>
              <h2
                className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl"
                style={{ textWrap: 'balance' }}
              >
                {t.about.title}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-700 dark:text-slate-300 sm:text-base">
                {t.about.p1}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base">
                {t.about.p2}
              </p>

              <div className="mt-8 grid grid-cols-3 gap-4 border-t border-slate-200/80 dark:border-slate-800 pt-6">
                {t.about.stats.map((stat) => (
                  <div key={stat.label} className="glass-surface rounded-xl p-3.5 sm:p-4">
                    <div className="font-mono-nums text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                      {stat.value}
                    </div>
                    <div className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. NEGA AYNAN BIZ? */}
      <section
        id="nega-biz"
        className="relative overflow-hidden py-16 sm:py-24 border-b border-slate-200/80 dark:border-slate-800/70 bg-slate-100/70 dark:bg-[#070b15]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 right-1/4 h-80 w-80 rounded-full bg-blue-500/12 dark:bg-blue-600/12 blur-[110px]"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-blue-600 dark:text-blue-400">
              {t.whyUs.eyebrow}
            </p>
            <h2
              className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              {t.whyUs.title}
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {t.whyUs.items.map((item) => (
              <div
                key={item.num}
                className="glass-surface rounded-2xl p-6 transition-colors hover:border-blue-500/40"
              >
                <span className="font-mono-nums text-xs font-semibold text-blue-600 dark:text-blue-400">
                  {item.num}.
                </span>
                <h3 className="mt-3 font-display text-lg font-semibold text-slate-900 dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. ISHLARIMIZ PORTFOLIO */}
      <section
        id="portfolio"
        className="py-16 sm:py-24 border-b border-slate-200/80 dark:border-slate-800/70"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wider text-blue-600 dark:text-blue-400">
                {t.portfolioSection.eyebrow}
              </p>
              <h2
                className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl"
                style={{ textWrap: 'balance' }}
              >
                {t.portfolioSection.title}
              </h2>
            </div>
            <button
              type="button"
              onClick={onOpenOrder}
              className="glass-surface inline-flex items-center gap-2 self-start rounded-xl px-4 py-2.5 text-xs font-semibold text-slate-900 dark:text-white hover:border-blue-500 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t.portfolioSection.cta}
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {portfolio.map((project) => (
              <article
                key={project.id}
                className="glass-surface group overflow-hidden rounded-2xl transition-all hover:border-blue-500/50"
              >
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  aria-label={`${project.title} — ${t.portfolioSection.viewLabel}`}
                  className="relative aspect-[4/3] w-full overflow-hidden border-b border-slate-200/70 dark:border-slate-800 text-left cursor-pointer"
                >
                  <img
                    src={
                      isSafeAssetOrHttpUrl(project.imageUrl)
                        ? project.imageUrl
                        : '/src/assets/images/portfolio_fintech_platform_1796813425094.jpg'
                    }
                    alt={project.title}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05070e]/75 via-transparent to-transparent" />
                  <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-lg bg-[#05070e]/75 backdrop-blur-md px-2.5 py-1 text-xs font-medium text-slate-100 border border-white/15">
                    {t.portfolioSection.viewLabel}{' '}
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </span>
                </button>

                <div className="p-6">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span className="text-blue-600 dark:text-blue-400 font-medium">
                      {project.category}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono-nums text-emerald-600 dark:text-emerald-400">
                      {project.clientOrImpact}
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-xl font-semibold text-slate-900 dark:text-white">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {project.shortDescription}
                  </p>
                  <p className="mt-4 text-xs text-slate-500 dark:text-slate-500">
                    {project.tags.join(' · ')}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. ISH JARAYONI */}
      <section
        id="ish-jarayoni"
        className="py-16 sm:py-24 border-b border-slate-200/80 dark:border-slate-800/70 bg-slate-100/70 dark:bg-[#070b15]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-blue-600 dark:text-blue-400">
              {t.process.eyebrow}
            </p>
            <h2
              className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              {t.process.title}
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {t.process.steps.map((step) => (
              <div key={step.number} className="glass-surface rounded-2xl p-5">
                <span className="font-mono-nums text-sm font-semibold text-blue-600 dark:text-blue-400">
                  {step.number}
                </span>
                <h3 className="mt-2 font-display text-lg font-semibold text-slate-900 dark:text-white">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. MIJOZLAR FIKRLARI */}
      <section
        id="fikrlar"
        className="py-16 sm:py-24 border-b border-slate-200/80 dark:border-slate-800/70"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-blue-600 dark:text-blue-400">
              {t.reviewsSection.eyebrow}
            </p>
            <h2
              className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              {t.reviewsSection.title}
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {reviews.map((rev) => (
              <blockquote
                key={rev.id}
                className="glass-surface flex flex-col justify-between rounded-2xl p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div
                      className="flex items-center gap-1 text-amber-500 dark:text-amber-400"
                      aria-label={`${rev.rating} ${t.reviewsSection.starsSuffix}`}
                    >
                      {Array.from({ length: Math.min(5, Math.max(1, rev.rating)) }).map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-current" aria-hidden="true" />
                      ))}
                    </div>
                    <span className="font-mono-nums text-xs text-blue-600 dark:text-blue-400">
                      {rev.outcomeMetric}
                    </span>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    “{rev.quote}”
                  </p>
                </div>

                <footer className="mt-6 border-t border-slate-200/80 dark:border-slate-800 pt-4">
                  <div className="font-display text-sm font-semibold text-slate-900 dark:text-white">
                    {rev.authorName}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    {rev.authorRole} · {rev.company}
                  </div>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* 6. KO'P SO'RALADIGAN SAVOLLAR */}
      <section
        id="savollar"
        className="py-16 sm:py-24 border-b border-slate-200/80 dark:border-slate-800/70 bg-slate-100/70 dark:bg-[#070b15]"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-semibold tracking-wider text-blue-600 dark:text-blue-400">
              {t.faq.eyebrow}
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              {t.faq.title}
            </h2>
          </div>

          <div className="glass-surface mt-10 divide-y divide-slate-200/80 dark:divide-slate-800 rounded-2xl px-6">
            {t.faq.items.map((faq, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <div key={index}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                  >
                    <span className="font-display text-base font-semibold text-slate-900 dark:text-white sm:text-lg">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-slate-500 dark:text-slate-400 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-blue-600 dark:text-blue-400' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="pb-5 pr-8 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. ALOQA VA BUYURTMA */}
      <section
        id="aloqa"
        className="relative overflow-hidden py-16 sm:py-24 border-b border-slate-200/80 dark:border-slate-800/70"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 left-1/3 h-96 w-96 rounded-full bg-blue-500/12 dark:bg-blue-600/12 blur-[120px]"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <p className="text-xs font-semibold tracking-wider text-blue-600 dark:text-blue-400">
                  {t.contact.eyebrow}
                </p>
                <h2
                  className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl"
                  style={{ textWrap: 'balance' }}
                >
                  {t.contact.title}
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base">
                  {t.contact.subtitle}
                </p>

                <div className="mt-8 space-y-4">
                  <div className="glass-surface rounded-2xl p-4">
                    <div className="text-xs text-slate-500 dark:text-slate-400">
                      {t.contact.telegramLabel}
                    </div>
                    <div className="mt-1 font-mono-nums text-base font-semibold text-slate-900 dark:text-white">
                      @humoyun_me1
                    </div>
                  </div>
                  <div className="glass-surface rounded-2xl p-4">
                    <div className="text-xs text-slate-500 dark:text-slate-400">
                      {t.contact.phoneLabel}
                    </div>
                    <div className="mt-1 font-mono-nums text-base font-semibold text-slate-900 dark:text-white">
                      +998 50 034 09 18
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href="https://t.me/humoyun_me1"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-500 transition-colors whitespace-nowrap shrink-0"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    {t.contact.telegramCta}
                  </a>
                  <a
                    href="tel:+998500340918"
                    className="glass-surface inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-slate-900 dark:text-white hover:border-blue-500 transition-colors whitespace-nowrap shrink-0"
                  >
                    <Phone className="h-4 w-4 text-blue-600 dark:text-blue-400" aria-hidden="true" />
                    {t.contact.callCta}
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="glass-surface rounded-2xl p-6 sm:p-8">
                <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                  {t.contact.formTitle}
                </h3>
                <p className="mt-1 mb-6 text-xs text-slate-600 dark:text-slate-400">
                  {t.contact.formSubtitle}
                </p>
                <OrderForm lang={lang} formIdPrefix="contact" services={services} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. FOOTER */}
      <footer className="bg-white/60 dark:bg-[#04060c] backdrop-blur-md py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
            <div>
              <div className="font-display text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                HUMOYUN SHOP
              </div>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{t.footer.motto}</p>
            </div>

            <div className="flex flex-wrap items-center gap-6 text-sm text-slate-700 dark:text-slate-300">
              <a
                href="https://t.me/humoyun_me1"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
              >
                {t.footer.telegramPrefix}
              </a>
              <a
                href="tel:+998500340918"
                className="font-mono-nums hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
              >
                {t.footer.phonePrefix}
              </a>
            </div>
          </div>

          <div className="mt-8 border-t border-slate-200/80 dark:border-slate-800/80 pt-6 text-xs text-slate-500 flex flex-wrap items-center justify-between gap-4">
            <span>
              © {new Date().getFullYear()} {t.footer.rights}
            </span>
            <span>{t.footer.region}</span>
          </div>
        </div>
      </footer>

      {/* Floating Contact Dock: Landline Bog'lanish + Telegram side-by-side */}
      <div className="fixed bottom-4 right-4 z-40 flex items-center gap-2.5 sm:bottom-5 sm:right-5">
        <a
          href="tel:+998500340918"
          aria-label={`${t.footer.floatingCall} (+998 50 034 09 18)`}
          title="+998 50 034 09 18"
          className="glass-surface inline-flex h-11 items-center gap-2 rounded-full border-emerald-500/50 px-3.5 text-sm font-semibold text-slate-900 dark:text-white hover:border-emerald-400 transition-transform hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
        >
          {/* Classic desk / home landline telephone SVG icon */}
          <svg
            className="h-4.5 w-4.5 shrink-0 text-emerald-600 dark:text-emerald-400"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M4.5 7.5C7 4.2 17 4.2 19.5 7.5c.8 1 .9 2.3.2 3.1l-2.1 1.4a1.2 1.2 0 0 1-1.7-.4l-.7-1.2a8.5 8.5 0 0 0-6.4 0l-.7 1.2a1.2 1.2 0 0 1-1.7.4L4.3 10.6c-.7-.8-.6-2.1.2-3.1Z" />
            <path d="M6 12.5 4.2 17.8A2 2 0 0 0 6.1 20.5h11.8a2 2 0 0 0 1.9-2.7L18 12.5" />
            <circle cx="12" cy="16.2" r="2.1" />
          </svg>
          <span>{t.footer.floatingCall}</span>
          <span className="hidden md:inline font-mono-nums text-xs font-normal text-slate-600 dark:text-slate-300 border-l border-slate-300 dark:border-slate-700 pl-2">
            +998 50 034 09 18
          </span>
        </a>

        <a
          href="https://t.me/humoyun_me1"
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${t.contact.telegramCta} (@humoyun_me1)`}
          className="inline-flex h-11 items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-violet-600 px-4 text-sm font-semibold text-white shadow-xl shadow-blue-950/40 dark:shadow-blue-950/60 hover:from-blue-500 hover:to-violet-500 transition-transform hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
        >
          <Send className="h-4 w-4" aria-hidden="true" />
          <span>{t.footer.floatingTelegram}</span>
        </a>
      </div>

      {/* Portfolio Lightbox Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="portfolio-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 dark:bg-black/80 p-4 backdrop-blur-md"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="glass-modal relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label={t.portfolioSection.modalCloseAria}
              className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-300/80 dark:border-slate-700 bg-white/85 dark:bg-[#05070e]/90 text-slate-800 dark:text-slate-200 hover:text-slate-950 dark:hover:text-white cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="aspect-[4/3] w-full overflow-hidden border-b border-slate-200/80 dark:border-slate-800">
              <img
                src={selectedProject.imageUrl}
                alt={selectedProject.title}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                <span className="text-blue-600 dark:text-blue-400 font-medium">
                  {selectedProject.category}
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-mono-nums text-emerald-600 dark:text-emerald-400">
                  {selectedProject.clientOrImpact}
                </span>
              </div>
              <h3
                id="portfolio-modal-title"
                className="mt-2 font-display text-2xl font-bold text-slate-900 dark:text-white"
              >
                {selectedProject.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {selectedProject.shortDescription}
              </p>
              <p className="mt-4 text-xs text-slate-500">{selectedProject.tags.join(' · ')}</p>
              <div className="mt-6 flex justify-end">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedProject(null);
                    onOpenOrder();
                  }}
                  className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-500 cursor-pointer"
                >
                  {t.portfolioSection.modalOrderCta}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
