import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import BottomNavigation from './components/BottomNavigation';
import SpreadSession from './components/SpreadSession';
import TopBar from './components/TopBar';
import AstrologyPage from './pages/AstrologyPage';
import DailyCardPage from './pages/DailyCardPage';
import DeckPage from './pages/DeckPage';
import HistoryPage from './pages/HistoryPage';
import HomePage from './pages/HomePage';
import ProfilePage from './pages/ProfilePage';
import SpreadsPage from './pages/SpreadsPage';
import { useNavigationStore } from './store/useNavigationStore';

export default function App() {
  const shouldReduceMotion = useReducedMotion();
  const activeTab = useNavigationStore((s) => s.activeTab);
  const activeSpreadId = useNavigationStore((s) => s.activeSpreadId);
  const closeActiveSpread = useNavigationStore((s) => s.closeActiveSpread);

  const viewKey =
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
            {renderContent()}
          </motion.div>
        </AnimatePresence>
      </main>

      <BottomNavigation />
    </div>
  );
}
