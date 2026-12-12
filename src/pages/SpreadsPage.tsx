import { ArrowRight, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { SPREADS_STILL_LIFE_IMAGE, SPREAD_BACKDROP_IMAGES } from '../data/cards';
import { SPREAD_DEFINITIONS } from '../data/spreads';
import { useNavigationStore } from '../store/useNavigationStore';
import { useTarotStore } from '../store/useTarotStore';
import { trackEvent } from '../services/analytics';
import type { SpreadCategory, SpreadId } from '../types/tarot';

const CATEGORY_TABS: ReadonlyArray<{ id: SpreadCategory; label: string }> = [
  { id: 'all', label: 'Все' },
  { id: 'love', label: 'Отношения' },
  { id: 'career', label: 'Финансы' },
  { id: 'growth', label: 'Развитие' },
  { id: 'question', label: 'Вопрос' },
];

interface SpreadListRowProps {
  spreadId: SpreadId;
  number: string;
  meta: string;
  title: string;
  description: string;
  positionsSummary?: string;
  actionLabel: string;
  featured?: boolean;
  onOpen: (id: SpreadId) => void;
}

function SpreadListRow({
  spreadId,
  number,
  meta,
  title,
  description,
  positionsSummary,
  actionLabel,
  featured = false,
  onOpen,
}: SpreadListRowProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <button
      type="button"
      onClick={() => onOpen(spreadId)}
      className={`group relative flex w-full items-center justify-between gap-3.5 overflow-hidden rounded-2xl border px-4 py-3.5 text-left transition-colors sm:px-6 sm:py-4 ${
        featured
          ? 'border-[#4a3e2e] bg-[#0b2136] hover:border-[#d9bd91]/75'
          : 'border-[#18405a] bg-[#0b2136] hover:border-[#4ec6bc]/60'
      }`}
    >
      {/* Background atmosphere image */}
      {!imgError ? (
        <img
          src={SPREAD_BACKDROP_IMAGES[spreadId]}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-55 transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      ) : (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0b2136] via-[#0d2842] to-[#123656]"
        />
      )}

      {/* Measured contrast scrim ensuring legible typography across the whole row */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#061321]/95 via-[#061321]/82 to-[#061321]/45 transition-opacity duration-300 group-hover:opacity-90"
      />

      <div className="relative z-10 flex min-w-0 items-baseline gap-3.5 sm:gap-5">
        <span className="font-mono-nums hidden w-6 shrink-0 text-xs font-semibold text-[#d9bd91] sm:inline-block">
          {number}
        </span>

        <div className="min-w-0 space-y-0.5">
          <div className="flex flex-wrap items-center gap-2 text-[11px] text-[#9cb1c0] sm:text-xs">
            <span>{meta}</span>
          </div>
          <h2 className="font-display text-lg font-semibold text-[#f5ecdc] transition-colors group-hover:text-[#ead5a9] sm:text-xl">
            {title}
          </h2>
          <p className="max-w-2xl truncate text-xs text-[#d7e3ea] sm:text-sm">{description}</p>
          {positionsSummary && (
            <p className="hidden max-w-2xl truncate text-[11px] text-[#8ea5b6] sm:block">
              {positionsSummary}
            </p>
          )}
        </div>
      </div>

      <div className="relative z-10 flex shrink-0 items-center gap-2 rounded-xl border border-[#d9bd91]/30 bg-[#061321]/75 px-3 py-2 text-xs font-semibold text-[#d9bd91] backdrop-blur-sm transition-colors group-hover:border-[#d9bd91] group-hover:bg-[#d9bd91] group-hover:text-[#061321]">
        <span className="hidden sm:inline">{actionLabel}</span>
        <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
      </div>
    </button>
  );
}

export default function SpreadsPage() {
  const [stillLifeError, setStillLifeError] = useState(false);
  const [adLoading, setAdLoading] = useState(false);
  const spreadCategoryFilter = useNavigationStore((s) => s.spreadCategoryFilter);
  const setSpreadCategoryFilter = useNavigationStore((s) => s.setSpreadCategoryFilter);
  const openSpreadStore = useNavigationStore((s) => s.openSpread);
  const streakDays = useTarotStore((s) => s.streakDays);
  const openSpread = (id: any) => {
    trackEvent('spread_start');
    openSpreadStore(id);
  };

  const handleOpenSpread = async (spreadId: any) => {
    if (spreadId !== 'celtic' && spreadId !== 'daily') {
      const Adsgram = (window as any).Adsgram;
      if (Adsgram) {
        setAdLoading(true);
        const ad = Adsgram.init({ blockId: '64513' });
        try {
          await ad.show();
        } catch {
          setAdLoading(false);
          alert('Реклама не просмотрена');
          return;
        }
        setAdLoading(false);
      }
      openSpread(spreadId);
      return;
    }
    if (spreadId === 'daily') {
      openSpread(spreadId);
      return;
    }
    const tg = (window as any).Telegram?.WebApp;
    const userId = tg?.initDataUnsafe?.user?.id;
    if (userId) {
      const r = await fetch(
        `https://tgtaro-roan.vercel.app/api/entitlement?userId=${userId}&streak=${streakDays}`,
      );
      const d = await r.json();
      if (d.paid) {
        openSpread(spreadId);
        return;
      }
      if (d.freeAvailable) {
        await fetch('https://tgtaro-roan.vercel.app/api/entitlement', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ userId, action: 'useFree' }),
        }).catch(() => {});
        trackEvent('celtic_free_used');
        openSpread(spreadId);
        return;
      }
    }
    // not paid -> create invoice
    const inv = await fetch('https://tgtaro-roan.vercel.app/api/invoice', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId }),
    });
    const data = await inv.json();
    if (data.result) {
      tg?.openInvoice?.(data.result, (status: string) => {
        if (status === 'paid') {
          fetch('https://tgtaro-roan.vercel.app/api/entitlement', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ userId }),
          }).then(() => openSpread(spreadId));
        }
      });
    } else {
      alert('Не удалось создать счёт');
    }
  };

  const visibleSpreads =
    spreadCategoryFilter === 'all' || spreadCategoryFilter === 'daily'
      ? SPREAD_DEFINITIONS
      : SPREAD_DEFINITIONS.filter((spread) => spread.category === spreadCategoryFilter);

  const showDaily = spreadCategoryFilter === 'all' || spreadCategoryFilter === 'daily';
  const totalShown = visibleSpreads.length + (showDaily ? 1 : 0);

  return (
    <section className="mx-auto max-w-5xl space-y-4 pb-6">
      <header className="flex items-center justify-between gap-4 border-b border-[#18405a] pb-4">
        <div className="space-y-1">
          <p className="text-xs font-medium tracking-wider text-[#d9bd91]">
            Каталог раскладов
          </p>
          <h1 className="font-display text-2xl font-semibold text-[#f0e5d2] sm:text-3xl">
            Выбери структуру для вопроса
          </h1>
          <p className="max-w-xl text-xs text-[#9cb1c0] sm:text-sm">
            От быстрой карты дня до Кельтского креста — каждый расклад сохраняется в истории.
          </p>
        </div>

        <div className="hidden h-18 w-32 shrink-0 overflow-hidden rounded-xl border border-[#18405a] bg-[#091d30] sm:block">
          {!stillLifeError ? (
            <img
              src={SPREADS_STILL_LIFE_IMAGE}
              alt="Карты Таро на тёмном камне"
              referrerPolicy="no-referrer"
              onError={() => setStillLifeError(true)}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-[#d9bd91]">
              <Sparkles className="h-5 w-5" />
            </div>
          )}
        </div>
      </header>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          role="tablist"
          aria-label="Фильтр раскладов по темам"
          className="flex flex-wrap gap-1 rounded-xl border border-[#18405a] bg-[#0b2136] p-1"
        >
          {CATEGORY_TABS.map((tab) => {
            const isActive = spreadCategoryFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSpreadCategoryFilter(tab.id)}
                className={`min-h-[36px] shrink-0 whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                  isActive
                    ? 'bg-[#d9bd91] font-semibold text-[#061321]'
                    : 'text-[#9cb1c0] hover:text-[#f0e5d2]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <span className="font-mono-nums text-xs text-[#8ea5b6]">
          Доступно: {totalShown}
        </span>
      </div>

      <div className="space-y-2.5">
        {showDaily && (
          <SpreadListRow
            spreadId="daily"
            number="00"
            meta="Ежедневный фокус · 1 карта · ~1 мин · Для любого уровня"
            title="Карта дня"
            description="Главная энергия сегодняшнего дня, ориентация карты и практический совет."
            actionLabel="Открыть"
            featured
            onOpen={handleOpenSpread}
          />
        )}

        {visibleSpreads.map((spread) => {
          const positionPreview = spread.positions
            .slice(0, 4)
            .map((pos) => pos.title)
            .join(' · ');
          const pacingLabel =
            spread.cardCount <= 1
              ? '~1 мин · Простой'
              : spread.cardCount <= 3
                ? '~3 мин · Для новичка'
                : spread.cardCount <= 5
                  ? '~5 мин · Подробный'
                  : '~8 мин · Глубокий разбор';

          return (
            <SpreadListRow
              key={spread.id}
              spreadId={spread.id}
              number={spread.number}
              meta={`${spread.categoryLabel} · ${spread.cardCount} карт · ${pacingLabel}${
                spread.requiresQuestion ? ' · С вопросом' : ''
              }`}
              title={spread.title}
              description={spread.description}
              positionsSummary={`${positionPreview}${spread.positions.length > 4 ? ' …' : ''}`}
              actionLabel={spread.id === 'celtic' ? 'Начать ⭐' : 'Начать 📺'}
              onOpen={handleOpenSpread}
            />
          );
        })}
      </div>
      {adLoading && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
          <div className="h-12 w-12 animate-spin rounded-full border-4 border-[#e6ca86]/30 border-t-[#e6ca86]" />
          <span className="ml-3 text-sm text-[#e6ca86]">Загрузка рекламы…</span>
        </div>
      )}
    </section>
  );
}
