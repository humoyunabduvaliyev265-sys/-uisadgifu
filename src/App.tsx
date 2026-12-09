import { onAuthStateChanged, signOut, type User } from 'firebase/auth';
import { collection, getDocs, limit, orderBy, query } from 'firebase/firestore';
import { AnimatePresence, motion } from 'motion/react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { AuthGate } from './components/AuthGate';
import { ErrorBoundary } from './components/ErrorBoundary';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { OrderModal } from './components/OrderModal';
import { ServiceDetailModal } from './components/ServiceDetailModal';
import { ServicesSection } from './components/ServicesSection';
import { ShowcaseSections } from './components/ShowcaseSections';
import { DEFAULT_PORTFOLIO, DEFAULT_REVIEWS, DEFAULT_SERVICES } from './data/catalog';
import { auth, db, handleFirestoreError, OperationType } from './firebase';
import {
  localizePortfolio,
  localizeReviews,
  localizeServices,
  TRANSLATIONS,
} from './i18n';
import type {
  Language,
  PortfolioItem,
  ReviewItem,
  ServiceCategory,
  ServiceItem,
  ThemeMode,
} from './types';

function readStoredLanguage(): Language {
  if (typeof window === 'undefined') return 'uz';
  const stored = window.localStorage.getItem('humoyun_lang');
  return stored === 'ru' || stored === 'en' || stored === 'uz' ? stored : 'uz';
}

function readStoredTheme(): ThemeMode {
  if (typeof window === 'undefined') return 'dark';
  const stored = window.localStorage.getItem('humoyun_theme');
  return stored === 'light' || stored === 'dark' ? stored : 'dark';
}

function PremiumLoader({ lang }: { lang: Language }) {
  const t = TRANSLATIONS[lang];
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#f3f6fc] dark:bg-[#05070e]"
    >
      <div className="relative flex flex-col items-center">
        <div className="glass-surface h-12 w-12 rounded-xl flex items-center justify-center">
          <div className="h-5 w-5 rounded-full border-2 border-blue-500 border-t-transparent animate-spin" />
        </div>
        <div className="mt-4 font-display text-lg font-bold tracking-wider text-slate-900 dark:text-white">
          HUMOYUN SHOP
        </div>
        <div className="mt-1 text-xs text-slate-600 dark:text-slate-400">
          {t.loader.subtitle}
        </div>
      </div>
    </motion.div>
  );
}

export default function App() {
  const skipIntro =
    typeof window !== 'undefined' &&
    new URLSearchParams(window.location.search).get('autostart') === '1';

  const [showLoader, setShowLoader] = useState(!skipIntro);
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);

  const [lang, setLang] = useState<Language>(readStoredLanguage);
  const [theme, setTheme] = useState<ThemeMode>(readStoredTheme);

  const [services, setServices] = useState<ServiceItem[]>(DEFAULT_SERVICES);
  const [portfolio, setPortfolio] = useState<PortfolioItem[]>(DEFAULT_PORTFOLIO);
  const [reviews, setReviews] = useState<ReviewItem[]>(DEFAULT_REVIEWS);
  const [catalogLoading, setCatalogLoading] = useState(false);

  const [detailServiceId, setDetailServiceId] = useState<string | null>(null);
  const [orderModalOpen, setOrderModalOpen] = useState(false);
  const [orderServiceId, setOrderServiceId] = useState<string | undefined>(undefined);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    window.localStorage.setItem('humoyun_theme', theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = lang;
    window.localStorage.setItem('humoyun_lang', lang);
  }, [lang]);

  useEffect(() => {
    if (skipIntro) return;
    const timer = window.setTimeout(() => setShowLoader(false), 600);
    return () => window.clearTimeout(timer);
  }, [skipIntro]);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthReady(true);
    });
    return unsub;
  }, []);

  const loadCatalogFromFirestore = useCallback(async () => {
    try {
      const [srvSnap, portSnap, revSnap] = await Promise.all([
        getDocs(query(collection(db, 'services'), orderBy('orderIndex', 'asc'), limit(50))),
        getDocs(query(collection(db, 'portfolio'), orderBy('orderIndex', 'asc'), limit(30))),
        getDocs(query(collection(db, 'reviews'), orderBy('orderIndex', 'asc'), limit(30))),
      ]);

      if (!srvSnap.empty) {
        setServices(
          srvSnap.docs.map((d) => {
            const data = d.data();
            return {
              id: d.id,
              orderIndex: Number(data.orderIndex ?? 1),
              title: String(data.title || ''),
              category: (data.category as ServiceCategory) || 'dasturlash',
              shortDescription: String(data.shortDescription || ''),
              fullDescription: String(data.fullDescription || ''),
              priceText: 'Kelishilgan holda',
              priceType: 'negotiable',
              estimatedTime: String(data.estimatedTime || ''),
              benefits: Array.isArray(data.benefits) ? data.benefits.map(String) : [],
              included: Array.isArray(data.included) ? data.included.map(String) : [],
              visualKey: String(data.visualKey || 'website'),
              customImageUrl: data.customImageUrl ? String(data.customImageUrl) : undefined,
              isActive: data.isActive !== false,
            };
          })
        );
      } else {
        setServices(DEFAULT_SERVICES);
      }

      if (!portSnap.empty) {
        setPortfolio(
          portSnap.docs.map((d) => {
            const data = d.data();
            return {
              id: d.id,
              orderIndex: Number(data.orderIndex ?? 1),
              title: String(data.title || ''),
              category: String(data.category || ''),
              shortDescription: String(data.shortDescription || ''),
              clientOrImpact: String(data.clientOrImpact || ''),
              imageUrl: String(data.imageUrl || ''),
              tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
            };
          })
        );
      } else {
        setPortfolio(DEFAULT_PORTFOLIO);
      }

      if (!revSnap.empty) {
        setReviews(
          revSnap.docs.map((d) => {
            const data = d.data();
            return {
              id: d.id,
              orderIndex: Number(data.orderIndex ?? 1),
              authorName: String(data.authorName || ''),
              authorRole: String(data.authorRole || ''),
              company: String(data.company || ''),
              rating: Number(data.rating ?? 5),
              quote: String(data.quote || ''),
              outcomeMetric: String(data.outcomeMetric || ''),
            };
          })
        );
      } else {
        setReviews(DEFAULT_REVIEWS);
      }
    } catch (err) {
      handleFirestoreError(err, OperationType.LIST, 'services');
    } finally {
      setCatalogLoading(false);
    }
  }, []);

  useEffect(() => {
    loadCatalogFromFirestore().catch(() => {
      setCatalogLoading(false);
    });
  }, [loadCatalogFromFirestore]);

  const localizedServices = useMemo(
    () => localizeServices(services, lang),
    [services, lang]
  );
  const localizedPortfolio = useMemo(
    () => localizePortfolio(portfolio, lang),
    [portfolio, lang]
  );
  const localizedReviews = useMemo(
    () => localizeReviews(reviews, lang),
    [reviews, lang]
  );

  const activeDetailService = useMemo(
    () =>
      detailServiceId
        ? localizedServices.find((srv) => srv.id === detailServiceId) ?? null
        : null,
    [detailServiceId, localizedServices]
  );

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const scrollToServices = () => {
    window.setTimeout(() => {
      document.getElementById('xizmatlar')?.scrollIntoView({ behavior: 'smooth' });
    }, 40);
  };

  const openOrderForService = (service?: ServiceItem) => {
    setDetailServiceId(null);
    setOrderServiceId(service?.id);
    setOrderModalOpen(true);
  };

  if (!authReady) {
    return (
      <ErrorBoundary>
        <div className="min-h-screen bg-[#f3f6fc] dark:bg-[#05070e]">
          <PremiumLoader lang={lang} />
        </div>
      </ErrorBoundary>
    );
  }

  if (!user) {
    return (
      <ErrorBoundary>
        <AnimatePresence>{showLoader && <PremiumLoader lang={lang} />}</AnimatePresence>
        <AuthGate
          lang={lang}
          theme={theme}
          onChangeLang={setLang}
          onToggleTheme={toggleTheme}
        />
      </ErrorBoundary>
    );
  }

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-[#f3f6fc] dark:bg-[#05070e] text-slate-900 dark:text-slate-100 transition-colors duration-300">
        <AnimatePresence>{showLoader && <PremiumLoader lang={lang} />}</AnimatePresence>

        <Navbar
          lang={lang}
          theme={theme}
          onChangeLang={setLang}
          onToggleTheme={toggleTheme}
          userEmail={user?.email}
          onOpenOrder={() => openOrderForService(undefined)}
          onSignOut={() => signOut(auth)}
        />

        <main>
          <HeroSection
            lang={lang}
            onExploreServices={scrollToServices}
            onOpenOrder={() => openOrderForService(undefined)}
          />

          <ServicesSection
            lang={lang}
            services={localizedServices}
            loading={catalogLoading}
            onSelectService={(srv) => setDetailServiceId(srv.id)}
            onOrderService={(srv) => openOrderForService(srv)}
          />

          <ShowcaseSections
            lang={lang}
            portfolio={localizedPortfolio}
            reviews={localizedReviews}
            services={localizedServices}
            onOpenOrder={() => openOrderForService(undefined)}
          />
        </main>

        <ServiceDetailModal
          lang={lang}
          service={activeDetailService}
          onClose={() => setDetailServiceId(null)}
          onOrder={(srv) => openOrderForService(srv)}
        />

        <OrderModal
          lang={lang}
          open={orderModalOpen}
          services={localizedServices}
          selectedServiceId={orderServiceId}
          onClose={() => setOrderModalOpen(false)}
        />
      </div>
    </ErrorBoundary>
  );
}
