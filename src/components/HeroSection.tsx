import { ArrowRight, Layers } from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { HERO_IMAGE } from '../data/catalog';
import { TRANSLATIONS } from '../i18n';
import type { Language } from '../types';

interface HeroSectionProps {
  lang: Language;
  onExploreServices: () => void;
  onOpenOrder: () => void;
}

function AnimatedMetric({ target, suffix = '' }: { target: number; suffix?: string }) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    let frame = 0;
    const totalFrames = 36;
    const timer = window.setInterval(() => {
      frame += 1;
      const progress = Math.min(1, frame / totalFrames);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(target * eased));
      if (frame >= totalFrames) window.clearInterval(timer);
    }, 24);
    return () => window.clearInterval(timer);
  }, [target]);

  return (
    <span className="font-mono-nums">
      {value}
      {suffix}
    </span>
  );
}

export function HeroSection({ lang, onExploreServices, onOpenOrder }: HeroSectionProps) {
  const t = TRANSLATIONS[lang];

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-slate-200/80 dark:border-slate-800/70"
    >
      {/* Ambient glows for glassmorphism depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/4 h-[460px] w-[520px] rounded-full bg-blue-500/20 dark:bg-blue-600/20 blur-[120px] animate-ambient-glow"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-1/5 h-[400px] w-[480px] rounded-full bg-violet-500/16 dark:bg-violet-600/16 blur-[120px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 pt-14 pb-16 sm:px-6 lg:px-8 lg:pt-20 lg:pb-20">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Headline, value proposition & actions */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center lg:col-span-6"
          >
            <p className="mb-4 text-xs font-semibold tracking-wider text-blue-600 dark:text-blue-400">
              {t.hero.eyebrow}
            </p>

            <h1
              className="font-display text-4xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]"
              style={{ textWrap: 'balance' }}
            >
              {t.hero.headline}
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
              {t.hero.subtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onOpenOrder}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-900/20 dark:shadow-blue-950/50 hover:from-blue-500 hover:to-violet-500 active:scale-[0.99] transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                {t.hero.orderCta}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onExploreServices}
                className="glass-surface inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold text-slate-800 dark:text-slate-100 hover:border-blue-500/70 transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <Layers className="h-4 w-4 text-blue-600 dark:text-blue-400" aria-hidden="true" />
                {t.hero.exploreCta}
              </button>
            </div>
          </motion.div>

          {/* Right column: Futuristic 3D technology studio visual with glass caption */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex items-stretch"
          >
            <div className="relative w-full overflow-hidden rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-[#090f1d] shadow-2xl shadow-blue-950/20 dark:shadow-blue-950/40 animate-float-slow">
              <img
                src={HERO_IMAGE}
                alt={t.hero.visualAlt}
                referrerPolicy="no-referrer"
                className="h-72 w-full object-cover sm:h-96 lg:h-full"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05070e]/90 via-[#05070e]/15 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/15 bg-black/45 px-4 py-3 text-xs text-slate-200 backdrop-blur-md">
                <span>{t.hero.visualCaption}</span>
                <span className="font-mono-nums text-blue-300">{t.hero.visualBadge}</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-width 4-column quantitative proof strip with glass tiles */}
        <div className="mt-12 grid grid-cols-2 gap-4 border-t border-slate-200/80 dark:border-slate-800/80 pt-8 sm:grid-cols-4 sm:gap-6">
          <div className="glass-surface rounded-xl p-4 sm:p-5">
            <div className="font-display text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              <AnimatedMetric target={180} suffix="+" />
            </div>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-400 sm:text-sm">
              {t.hero.metrics[0].label}
            </p>
          </div>
          <div className="glass-surface rounded-xl p-4 sm:p-5">
            <div className="font-display text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              <AnimatedMetric target={25} />
            </div>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-400 sm:text-sm">
              {t.hero.metrics[1].label}
            </p>
          </div>
          <div className="glass-surface rounded-xl p-4 sm:p-5">
            <div className="font-display text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              <AnimatedMetric target={99} suffix="%" />
            </div>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-400 sm:text-sm">
              {t.hero.metrics[2].label}
            </p>
          </div>
          <div className="glass-surface rounded-xl p-4 sm:p-5">
            <div className="font-display text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              <span className="font-mono-nums">24/7</span>
            </div>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-400 sm:text-sm">
              {t.hero.metrics[3].label}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
