import { useEffect, useState, lazy, Suspense } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import BottomNavigation from './components/BottomNavigation';
import TopBar from './components/TopBar';
import { useLanguage, t } from './i18n';
const AstrologyPage = lazy(() => import('./pages/AstrologyPage'));
const DailyCardPage = lazy(() => import('./pages/DailyCardPage'));
const DeckPage = lazy(() => import('./pages/DeckPage'));
const HistoryPage = lazy(() => import('./pages/HistoryPage'));
const HomePage = lazy(() => import('./pages/HomePage'));
const ProfilePage = lazy(() => import('./pages/ProfilePage'));
const SpreadsPage = lazy(() => import('./pages/SpreadsPage'));
const SpreadSession = lazy(() => import('./components/SpreadSession'));
import { useNavigationStore } from './store/useNavigationStore';
import { trackEvent } from './services/analytics';
import {
  CARD_BACK_IMAGE,
  DAILY_EMBLEM_IMAGE,
  HERO_BANNER_IMAGE,
  MAGIC_BALL_IMAGE,
  RITUAL_CANDLE_IMAGE,
  RITUAL_DO_DONTS_IMAGE,
  RITUAL_TIPS_IMAGE,
  SPREAD_BACKDROP_IMAGES,
  SPREADS_STILL_LIFE_IMAGE,
} from './data/cards';

const PRELOAD_IMAGES = [
  CARD_BACK_IMAGE,
  HERO_BANNER_IMAGE,
  DAILY_EMBLEM_IMAGE,
  SPREADS_STILL_LIFE_IMAGE,
  MAGIC_BALL_IMAGE,
  RITUAL_TIPS_IMAGE,
  RITUAL_CANDLE_IMAGE,
  RITUAL_DO_DONTS_IMAGE,
  ...Object.values(SPREAD_BACKDROP_IMAGES),
];

import { Component, type ReactNode } from 'react';

class ChunkErrorBoundary extends Component<{ children: ReactNode }, { hasError: boolean }> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch() {
    const key = 'chunk-reload-attempted';
    if (!sessionStorage.getItem(key)) {
      sessionStorage.setItem(key, '1');
      window.location.reload();
    }
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-[40vh] flex-col items-center justify-center gap-3">
          <p className="text-sm text-[#d7e3ea]">Loading an outdated version, updating…</p>
        </div>
      );
    }
    return this.props.children;
  }
}

export default function App() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const tg = (window as any).Telegram?.WebApp;
    const userId = tg?.initDataUnsafe?.user?.id;
    if (userId) {
      fetch('https://tgtaro-roan.vercel.app/api/register-user', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId }),
      }).catch(() => {});
      trackEvent('open');
    }
  }, []);
  const shouldReduceMotion = useReducedMotion();
  const { language } = useLanguage();
  const activeTab = useNavigationStore((s) => s.activeTab);
  const activeSpreadId = useNavigationStore((s) => s.activeSpreadId);
  const closeActiveSpread = useNavigationStore((s) => s.closeActiveSpread);

  useEffect(() => {
    let cancelled = false;
    const start = Date.now();
    const minDelay = 1200;
    const promises = PRELOAD_IMAGES.map(
      (src) =>
        new Promise<void>((resolve) => {
          const img = new Image();
          img.onload = () => resolve();
          img.onerror = () => resolve();
          img.src = src;
        }),
    );
    const fallback = setTimeout(() => {
      if (!cancelled) setReady(true);
    }, 5000);
    Promise.all(promises).then(() => {
      clearTimeout(fallback);
      const remaining = minDelay - (Date.now() - start);
      setTimeout(() => {
        if (!cancelled) setReady(true);
      }, Math.max(0, remaining));
    });
    return () => {
      cancelled = true;
    };
  }, []);

  if (!ready) {
    return (
      <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#061321] text-[#eaf0f4]">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-40 animate-[pulse_6s_ease-in-out_infinite]"
          style={{ backgroundImage: `url(${HERO_BANNER_IMAGE})`, transform: 'scale(1.05)' }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#061321]/60 via-transparent to-[#061321]/80" />
        <div className="relative flex flex-col items-center gap-6">
          <div className="h-16 w-16 animate-spin rounded-full border-4 border-[#e6ca86]/30 border-t-[#e6ca86]" />
          <p className="text-sm tracking-[0.3em] uppercase text-[#e6ca86]/80">
            {t('common.loading', language)}
          </p>
        </div>
      </div>
    );
  }

  const viewKey =
    activeTab === 'spreads' && activeSpreadId ? `spreads-${activeSpreadId}` : activeTab;
    activeTab === 'spreads' && activeSpreadId ? `spreads-${activeSpreadId}` : activeTab;

  const renderContent = () => {
    if (activeTab === 'home') {
      return <HomePage />;
    }

    if (activeTab === 'spreads') {
      if (activeSpreadId === 'daily') {
        return <DailyCardPage onBack={closeActiveSpread} />;
      }
      if (activeSpreadId) {
        return (
          <SpreadSession
            key={activeSpreadId}
            spreadId={activeSpreadId}
            onBack={closeActiveSpread}
          />
        );
      }
      return <SpreadsPage />;
    }

    if (activeTab === 'astrology') {
      return <AstrologyPage />;
    }

    if (activeTab === 'deck') {
      return <DeckPage />;
    }

    if (activeTab === 'history') {
      return <HistoryPage />;
    }

    return <ProfilePage />;
  };

  return (
    <div className="relative min-h-screen bg-[#061321] text-[#eaf0f4]">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(26,90,108,0.22),transparent_65%),radial-gradient(circle_at_15%_30%,rgba(230,202,134,0.045),transparent_40%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 opacity-45"
        style={{
          backgroundImage:
            'radial-gradient(1px 1px at 18% 24%, rgba(234,240,244,0.35) 50%, transparent 100%), radial-gradient(1.2px 1.2px at 72% 14%, rgba(230,202,134,0.4) 50%, transparent 100%), radial-gradient(1px 1px at 86% 48%, rgba(234,240,244,0.28) 50%, transparent 100%), radial-gradient(1px 1px at 34% 66%, rgba(78,198,188,0.28) 50%, transparent 100%), radial-gradient(1.2px 1.2px at 64% 82%, rgba(234,240,244,0.28) 50%, transparent 100%), radial-gradient(1px 1px at 10% 88%, rgba(230,202,134,0.3) 50%, transparent 100%)',
        }}
      />

      <TopBar />

      <main className="relative mx-auto max-w-6xl px-3.5 pt-4 pb-22 sm:px-6 md:pt-6 md:pb-10 lg:px-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={viewKey}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
          >
            <ChunkErrorBoundary>
              <Suspense
              fallback={
                <div className="flex min-h-[40vh] items-center justify-center">
                  <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#e6ca86]/30 border-t-[#e6ca86]" />
                </div>
              }
            >
              {renderContent()}
              </Suspense>
            </ChunkErrorBoundary>
          </motion.div>
        </AnimatePresence>
      </main>

      <BottomNavigation />
    </div>
  );
}
