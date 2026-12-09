import { BookOpen, Clock, Compass, Home, Sparkles, User } from 'lucide-react';
import type { ComponentType } from 'react';
import { useNavigationStore } from '../store/useNavigationStore';
import type { AppTab } from '../types/tarot';

const TAB_ITEMS: ReadonlyArray<{
  id: AppTab;
  label: string;
  Icon: ComponentType<{ className?: string }>;
}> = [
  { id: 'home', label: 'Главная', Icon: Home },
  { id: 'spreads', label: 'Расклады', Icon: Compass },
  { id: 'astrology', label: 'Астро', Icon: Sparkles },
  { id: 'deck', label: 'Колода', Icon: BookOpen },
  { id: 'history', label: 'История', Icon: Clock },
  { id: 'profile', label: 'Профиль', Icon: User },
];

export default function BottomNavigation() {
  const activeTab = useNavigationStore((s) => s.activeTab);
  const navigateToTab = useNavigationStore((s) => s.navigateToTab);

  return (
    <nav
      aria-label="Мобильная навигация"
      className="fixed right-0 bottom-0 left-0 z-40 border-t border-[#16364f] bg-[#061321]/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md md:hidden"
    >
      <div className="mx-auto grid h-14 max-w-lg grid-cols-6 items-center px-1">
        {TAB_ITEMS.map(({ id, label, Icon }) => {
          const isActive = activeTab === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => navigateToTab(id)}
              aria-current={isActive ? 'page' : undefined}
              className={`flex min-h-[44px] flex-col items-center justify-center gap-0.5 rounded-lg transition-colors ${
                isActive ? 'text-[#e6ca86]' : 'text-[#8ea5b6] hover:text-[#eaf0f4]'
              }`}
            >
              <Icon className="h-4 w-4" />
              <span className="max-w-full truncate px-1 text-[10px] font-medium tracking-tight">
                {label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
