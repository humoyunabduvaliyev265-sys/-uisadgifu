import { signInWithPopup, signInWithRedirect } from 'firebase/auth';
import { Moon, Send, ShieldCheck, Sun } from 'lucide-react';
import { useState } from 'react';
import { auth, googleProvider } from '../firebase';
import { TRANSLATIONS } from '../i18n';
import type { Language, ThemeMode } from '../types';

interface AuthGateProps {
  lang: Language;
  theme: ThemeMode;
  onChangeLang: (lang: Language) => void;
  onToggleTheme: () => void;
}

export function AuthGate({ lang, theme, onChangeLang, onToggleTheme }: AuthGateProps) {
  const t = TRANSLATIONS[lang];
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const mapAuthError = (err: unknown): string => {
    const code =
      typeof err === 'object' && err !== null && 'code' in err
        ? String((err as { code?: string }).code)
        : '';

    if (code.includes('popup-closed-by-user')) return t.auth.errClosed;
    if (code.includes('cancelled-popup-request')) return t.auth.errCancelled;
    return t.auth.errGeneric;
  };

  const handleGoogleSignIn = async () => {
    setError('');
    setLoading(true);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      const code =
        typeof err === 'object' && err !== null && 'code' in err
          ? String((err as { code?: string }).code)
          : '';
      if (code.includes('popup-blocked')) {
        try {
          await signInWithRedirect(auth, googleProvider);
          return;
        } catch (redirectErr) {
          setError(mapAuthError(redirectErr));
        }
      } else {
        setError(mapAuthError(err));
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center bg-[#f3f6fc] dark:bg-[#05070e] px-4 py-12 overflow-hidden transition-colors duration-300">
      {/* Ambient depth glows for visible glass blur refraction */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/4 h-[440px] w-[440px] rounded-full bg-blue-500/20 dark:bg-blue-600/22 blur-[120px] animate-ambient-glow"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 right-1/4 h-[400px] w-[400px] rounded-full bg-violet-500/18 dark:bg-violet-600/18 blur-[120px]"
      />

      {/* Top quick controls: Language (UZ/RU/EN) + Oq/Qora Theme Toggle */}
      <div className="relative z-10 mb-6 flex flex-wrap items-center justify-center gap-2.5">
        <div
          role="group"
          aria-label="Language switcher"
          className="glass-surface inline-flex items-center rounded-xl p-1 text-xs font-semibold"
        >
          {(['uz', 'ru', 'en'] as Language[]).map((code) => (
            <button
              key={code}
              type="button"
              onClick={() => onChangeLang(code)}
              className={`rounded-lg px-2.5 py-1.5 uppercase transition-colors cursor-pointer ${
                lang === code
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              {code}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={onToggleTheme}
          aria-label={t.theme.toggleAria}
          className="glass-surface inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold text-slate-700 hover:text-slate-950 dark:text-slate-200 dark:hover:text-white transition-colors cursor-pointer"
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

      {/* Main Glassmorphic Auth Card */}
      <div className="glass-surface relative w-full max-w-md rounded-2xl p-7 sm:p-9">
        <div className="text-center">
          <p className="text-xs font-semibold tracking-wider text-blue-600 dark:text-blue-400">
            {t.auth.eyebrow}
          </p>
          <h1 className="mt-2.5 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
            {t.auth.title}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            {t.auth.subtitle}
          </p>
        </div>

        {/* Real Google OAuth Sign-In */}
        <div className="mt-7">
          <button
            type="button"
            disabled={loading}
            onClick={handleGoogleSignIn}
            className="flex w-full items-center justify-center gap-3 rounded-xl border border-slate-200 dark:border-transparent bg-white px-5 py-3.5 text-sm font-semibold text-slate-900 shadow-lg shadow-slate-900/5 dark:shadow-black/40 hover:bg-slate-50 active:scale-[0.99] disabled:opacity-60 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
          >
            <svg className="h-5 w-5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="#4285F4"
                d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
              />
              <path
                fill="#34A853"
                d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
              />
              <path
                fill="#FBBC05"
                d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
              />
              <path
                fill="#EA4335"
                d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
              />
            </svg>
            <span>{loading ? t.auth.loggingIn : t.auth.googleBtn}</span>
          </button>
        </div>

        {error && (
          <div
            role="alert"
            className="mt-4 rounded-lg border border-rose-500/40 bg-rose-500/10 p-3 text-xs text-rose-600 dark:text-rose-300"
          >
            {error}
          </div>
        )}

        {/* Quick direct contact links */}
        <div className="mt-6 flex items-center justify-center gap-3 border-t border-slate-200/80 dark:border-slate-800/80 pt-5">
          <a
            href="tel:+998500340918"
            aria-label={`${t.auth.contactBtn} (+998 50 034 09 18)`}
            className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/40 bg-emerald-500/5 dark:bg-[#05070e]/70 px-3 py-2 text-xs font-medium text-slate-800 dark:text-slate-200 hover:border-emerald-500 transition-colors"
          >
            <svg
              className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M4.5 7.5C7 4.2 17 4.2 19.5 7.5c.8 1 .9 2.3.2 3.1l-2.1 1.4a1.2 1.2 0 0 1-1.7-.4l-.7-1.2a8.5 8.5 0 0 0-6.4 0l-.7 1.2a1.2 1.2 0 0 1-1.7.4L4.3 10.6c-.7-.8-.6-2.1.2-3.1Z" />
              <path d="M6 12.5 4.2 17.8A2 2 0 0 0 6.1 20.5h11.8a2 2 0 0 0 1.9-2.7L18 12.5" />
              <circle cx="12" cy="16.2" r="2.1" />
            </svg>
            <span>{t.auth.contactBtn}</span>
          </a>
          <a
            href="https://t.me/humoyun_me1"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-blue-500/40 bg-blue-500/5 dark:bg-[#05070e]/70 px-3 py-2 text-xs font-medium text-slate-800 dark:text-slate-200 hover:border-blue-500 transition-colors"
          >
            <Send className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" aria-hidden="true" />
            <span>{t.auth.telegramBtn}</span>
          </a>
        </div>

        <div className="mt-5 flex items-center justify-center gap-2 text-xs text-slate-500">
          <ShieldCheck className="h-4 w-4 text-emerald-500 dark:text-emerald-400 shrink-0" aria-hidden="true" />
          <span>{t.auth.securityNote}</span>
        </div>
      </div>
    </div>
  );
}
