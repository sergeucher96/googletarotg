import { motion, useReducedMotion } from 'motion/react';
import { useNavigationStore } from '../store/useNavigationStore';
import type { AppTab } from '../types/tarot';

const NAV_ITEMS: ReadonlyArray<{ id: Exclude<AppTab, 'profile'>; label: string }> = [
  { id: 'home', label: 'Главная' },
  { id: 'spreads', label: 'Расклады' },
  { id: 'astrology', label: 'Астрология' },
  { id: 'deck', label: 'Колода' },
  { id: 'history', label: 'История' },
];

export default function TopBar() {
  const shouldReduceMotion = useReducedMotion();
  const activeTab = useNavigationStore((s) => s.activeTab);
  const navigateToTab = useNavigationStore((s) => s.navigateToTab);

  return (
    <header className="sticky top-0 z-30 border-b border-[#16364f] bg-[#061321]/90 backdrop-blur-md">
      <div className="mx-auto flex h-13 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 md:h-16 lg:px-8">
        <button
          type="button"
          onClick={() => navigateToTab('home')}
          className="font-display shrink-0 whitespace-nowrap text-xl font-semibold tracking-wide text-[#e6ca86] transition-colors hover:text-[#f5dfa6] sm:text-2xl"
        >
          Таро Проект
        </button>

        <nav aria-label="Основная навигация" className="hidden items-center gap-7 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => navigateToTab(item.id)}
                className={`relative shrink-0 whitespace-nowrap py-2 text-sm font-medium transition-colors ${
                  isActive ? 'text-[#e6ca86]' : 'text-[#9cb1c0] hover:text-[#eaf0f4]'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId={shouldReduceMotion ? undefined : 'topbar-nav-underline'}
                    transition={{ type: 'spring', stiffness: 460, damping: 38 }}
                    className="absolute right-0 bottom-0 left-0 h-px bg-[#4ec6bc]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center">
          <button
            type="button"
            onClick={() => navigateToTab('profile')}
            className={`min-h-[40px] shrink-0 whitespace-nowrap rounded-lg border px-4 py-2 text-xs font-semibold transition-colors ${
              activeTab === 'profile'
                ? 'border-[#e6ca86] bg-[#e6ca86] text-[#061321]'
                : 'border-[#1d4862] bg-[#0b2136] text-[#eaf0f4] hover:border-[#4ec6bc]/70 hover:text-[#e6ca86]'
            }`}
          >
            Профиль
          </button>
        </div>
      </div>
    </header>
  );
}
