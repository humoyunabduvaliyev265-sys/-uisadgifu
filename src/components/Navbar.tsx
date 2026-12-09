import { LogOut, Menu, Moon, Sun, X } from 'lucide-react';
import { useState } from 'react';
import { TRANSLATIONS } from '../i18n';
import type { Language, ThemeMode } from '../types';

interface NavbarProps {
  lang: Language;
  theme: ThemeMode;
  onChangeLang: (lang: Language) => void;
  onToggleTheme: () => void;
  onOpenOrder: () => void;
  onSignOut: () => void;
  userEmail?: string | null;
}

export function Navbar({
  lang,
  theme,
  onChangeLang,
  onToggleTheme,
  onOpenOrder,
  onSignOut,
  userEmail,
}: NavbarProps) {
  const t = TRANSLATIONS[lang];
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: '#xizmatlar', label: t.nav.services },
    { href: '#portfolio', label: t.nav.portfolio },
    { href: '#biz-haqimizda', label: t.nav.about },
    { href: '#aloqa', label: t.nav.contact },
  ];

  return (
    <header className="glass-nav sticky top-0 z-40 border-b border-slate-200/80 dark:border-slate-800/80">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#top"
          className="font-display text-lg font-bold tracking-tight text-slate-900 dark:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded"
        >
          HUMOYUN SHOP
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Asosiy navigatsiya"
          className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-300"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-slate-950 dark:hover:text-white transition-colors whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-blue-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Language (UZ/RU/EN) + Oq/Qora Theme + Primary CTA + Sign out */}
        <div className="flex items-center gap-2 shrink-0">
          {/* Compact Language Switcher */}
          <div
            role="group"
            aria-label="Tilni tanlash"
            className="hidden sm:inline-flex items-center rounded-lg border border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-slate-900/70 p-0.5 text-[11px] font-semibold"
          >
            {(['uz', 'ru', 'en'] as Language[]).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => onChangeLang(code)}
                className={`rounded-md px-2 py-1 uppercase transition-colors cursor-pointer ${
                  lang === code
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                {code}
              </button>
            ))}
          </div>

          {/* Oq / Qora Theme Switcher */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={t.theme.toggleAria}
            title={theme === 'dark' ? t.theme.light : t.theme.dark}
            className="hidden sm:inline-flex items-center gap-1 rounded-lg border border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-slate-900/70 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:text-slate-950 dark:text-slate-200 dark:hover:text-white transition-colors cursor-pointer"
          >
            {theme === 'dark' ? (
              <>
                <Sun className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
                <span>{t.theme.light}</span>
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5 text-blue-600" aria-hidden="true" />
                <span>{t.theme.dark}</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenOrder}
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-blue-500 active:scale-[0.99] transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
          >
            {t.nav.orderCta}
          </button>

          <button
            type="button"
            onClick={onSignOut}
            title={userEmail ? `${userEmail} — ${t.nav.signOut}` : t.nav.signOutFull}
            aria-label={t.nav.signOutFull}
            className="hidden sm:inline-flex items-center gap-1 rounded-lg border border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-slate-900/70 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white transition-colors cursor-pointer"
          >
            <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden md:inline">{t.nav.signOut}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? t.nav.menuClose : t.nav.menuOpen}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden inline-flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/70 p-2 text-slate-700 dark:text-slate-200 hover:text-slate-950 dark:hover:text-white cursor-pointer"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobil navigatsiya"
          className="lg:hidden border-t border-slate-200/80 dark:border-slate-800/80 bg-white/90 dark:bg-[#070b15]/95 backdrop-blur-xl px-4 py-4 space-y-3"
        >
          {/* Mobile language + theme controls */}
          <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-200/80 dark:border-slate-800">
            <div className="inline-flex items-center rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-100/80 dark:bg-slate-900/80 p-0.5 text-xs font-semibold">
              {(['uz', 'ru', 'en'] as Language[]).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => onChangeLang(code)}
                  className={`rounded-md px-2.5 py-1 uppercase transition-colors cursor-pointer ${
                    lang === code
                      ? 'bg-blue-600 text-white'
                      : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={onToggleTheme}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-100/80 dark:bg-slate-900/80 px-3 py-1.5 text-xs font-medium text-slate-800 dark:text-slate-200 cursor-pointer"
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
                  <span>{t.theme.light}</span>
                </>
              ) : (
                <>
                  <Moon className="h-3.5 w-3.5 text-blue-600" aria-hidden="true" />
                  <span>{t.theme.dark}</span>
                </>
              )}
            </button>
          </div>

          <div className="space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block rounded-lg px-3 py-2 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-900"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onSignOut();
              }}
              className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-900 cursor-pointer"
            >
              <LogOut className="h-4 w-4" aria-hidden="true" />
              <span>{t.nav.signOutFull}</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenOrder();
            }}
            className="w-full rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-500 cursor-pointer"
          >
            {t.nav.orderCta}
          </button>
        </nav>
      )}
    </header>
  );
}
