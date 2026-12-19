import { ArrowRight, BookOpen, Check, ChevronDown, ChevronUp, Copy, Trash2 } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useMemo, useState } from 'react';
import { useLanguage, t } from '../i18n';
import TarotCardVisual from '../components/TarotCardVisual';
import { getCardById } from '../data/cards';
import { formatRussianDateTime } from '../services/deckService';
import { useNavigationStore } from '../store/useNavigationStore';
import { useTarotStore } from '../store/useTarotStore';
import type { SpreadHistoryEntry, SpreadId } from '../types/tarot';
import { useLocalizedData } from '../i18n/useLocalizedData';

const HISTORY_FILTERS: ReadonlyArray<{ id: 'all' | SpreadId; labelKey: string }> = [
  { id: 'all', labelKey: 'history.all' },
  { id: 'daily', labelKey: 'history.daily' },
  { id: 'love', labelKey: 'history.love' },
  { id: 'question', labelKey: 'history.question' },
  { id: 'career', labelKey: 'history.career' },
  { id: 'time', labelKey: 'history.time' },
  { id: 'celtic', labelKey: 'history.celtic' },
];

export default function HistoryPage() {
  const shouldReduceMotion = useReducedMotion();
  const { language } = useLanguage();
  const { meanings, cards } = useLocalizedData();
  const history = useTarotStore((s) => s.history);
  const deleteReading = useTarotStore((s) => s.deleteReading);
  const clearHistory = useTarotStore((s) => s.clearHistory);
  const updateReadingNote = useTarotStore((s) => s.updateReadingNote);

  const navigateToTab = useNavigationStore((s) => s.navigateToTab);
  const openCardInDeck = useNavigationStore((s) => s.openCardInDeck);

  const [filter, setFilter] = useState<'all' | SpreadId>('all');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [confirmClear, setConfirmClear] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredHistory = useMemo(() => {
    if (filter === 'all') return history;
    return history.filter((entry) => entry.spreadId === filter);
  }, [history, filter]);

  const handleCopyEntry = async (entry: SpreadHistoryEntry) => {
    const lines = [
      `${entry.spreadTitle} — ${formatRussianDateTime(entry.completedAt, language)}`,
      entry.question ? `${t('history.question', language)}: ${entry.question}` : '',
      '',
      ...entry.cards.map((drawn, idx) => {
        const card = cards.find((c) => c.id === drawn.cardId) ?? getCardById(drawn.cardId);
        return `${idx + 1}. ${card?.name ?? t('deck.noCards', language)} (${drawn.isReversed ? t('common.reversed', language) : t('common.upright', language)})`;
      }),
      entry.note?.trim() ? `\n${t('history.note', language)}: ${entry.note.trim()}` : '',
    ].filter(Boolean);

    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopiedId(entry.id);
      window.setTimeout(() => setCopiedId((curr) => (curr === entry.id ? null : curr)), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <section className="space-y-5 pb-6">
      <header className="flex flex-wrap items-end justify-between gap-4 border-b border-[#18405a] pb-4">
        <div className="space-y-1">
          <p className="text-xs font-medium tracking-wider text-[#d9bd91]">{t('history.title', language)}</p>
          <h1 className="font-display text-2xl font-semibold text-[#f0e5d2] sm:text-3xl">
            {t('history.heading', language)}
          </h1>
          <p className="max-w-xl text-xs text-[#9cb1c0] sm:text-sm">
            {t('history.subtitle', language)}
          </p>
        </div>

        {history.length > 0 && (
          <div className="flex items-center gap-2">
            {confirmClear ? (
              <>
                <button
                  type="button"
                  onClick={() => {
                    clearHistory();
                    setConfirmClear(false);
                  }}
                  className="min-h-[38px] rounded-lg border border-red-400/50 bg-red-500/15 px-3 py-1.5 text-xs font-semibold text-red-200 transition-colors hover:bg-red-500/25"
                >
                  {t('history.confirmClear', language)}
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmClear(false)}
                  className="min-h-[38px] rounded-lg border border-[#1e4d69] px-3 py-1.5 text-xs font-medium text-[#9cb1c0] hover:text-[#f0e5d2]"
                >
                  {t('history.cancel', language)}
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmClear(true)}
                className="inline-flex min-h-[38px] items-center gap-2 rounded-lg border border-[#1e4d69] px-3 py-1.5 text-xs font-medium text-[#9cb1c0] transition-colors hover:border-red-400/40 hover:text-red-200"
              >
                <Trash2 className="h-3.5 w-3.5" />
                {t('history.clear', language)}
              </button>
            )}
          </div>
        )}
      </header>

      {history.length > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div
            role="tablist"
            aria-label={t('history.filterLabel', language)}
            className="flex flex-wrap gap-1 rounded-xl border border-[#18405a] bg-[#0b2136] p-1"
          >
            {HISTORY_FILTERS.map((item) => {
              const isActive = filter === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setFilter(item.id)}
                  className={`min-h-[36px] shrink-0 whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                    isActive
                      ? 'bg-[#d9bd91] font-semibold text-[#061321]'
                      : 'text-[#9cb1c0] hover:text-[#f0e5d2]'
                  }`}
                >
                    {t(item.labelKey, language)}
                </button>
              );
            })}
          </div>

          <span className="font-mono-nums text-xs text-[#8ea5b6]">
            {t('history.entries', language)}: {filteredHistory.length}
          </span>
        </div>
      )}

      {filteredHistory.length === 0 ? (
        <div className="flex flex-col items-center space-y-4 rounded-2xl border border-[#18405a] bg-[#0b2136] px-5 py-10 text-center">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#1a4663] bg-[#071726] text-[#d9bd91]">
            <BookOpen className="h-5 w-5" />
          </div>
          <div className="max-w-md space-y-1.5">
            <h2 className="font-display text-2xl font-semibold text-[#f0e5d2]">
              {history.length === 0 ? t('history.empty', language) : t('history.emptyFilter', language)}
            </h2>
            <p className="text-xs leading-relaxed text-[#9cb1c0] sm:text-sm">
              {history.length === 0
                ? t('history.emptyHint', language)
                : t('history.emptyFilterHint', language)}
            </p>
          </div>
          {history.length === 0 && (
            <button
              type="button"
              onClick={() => navigateToTab('spreads')}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#d9bd91] px-5 py-2 text-sm font-semibold text-[#061321] transition-colors hover:bg-[#ead5a9]"
            >
              {t('history.goToSpreads', language)}
              <ArrowRight className="h-4 w-4" />
            </button>
          )}
        </div>
      ) : (
        <div className="space-y-3">
          {filteredHistory.map((entry) => {
            const isExpanded = expandedId === entry.id;
            const isCopied = copiedId === entry.id;
            return (
              <article
                key={entry.id}
                className="rounded-2xl border border-[#18405a] bg-[#0b2136] p-4 sm:p-5"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#9b91a4]">
                      <span className="font-mono-nums text-[#d9bd91]">
                        {formatRussianDateTime(entry.completedAt, language)}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono-nums">{entry.cards.length} {t('common.cards', language)}</span>
                    </div>
                    <h2 className="font-display text-2xl font-semibold text-[#f0e5d2]">
                      {entry.spreadTitle}
                    </h2>
                    {entry.question && (
                      <p className="text-sm text-[#b8aec0]">{t('history.question', language)}: «{entry.question}»</p>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleCopyEntry(entry)}
                      aria-label={t('history.copyAria', language)}
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#1e4d69] px-3 py-2 text-xs font-medium text-[#a89eb0] transition-colors hover:border-[#d9bd91]/50 hover:text-[#d9bd91]"
                    >
                      {isCopied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#d9bd91]" />
                          <span className="hidden sm:inline text-[#d9bd91]">{t('common.copied', language)}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span className="hidden sm:inline">{t('history.copyEntry', language)}</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => setExpandedId(isExpanded ? null : entry.id)}
                      aria-expanded={isExpanded}
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#1e4d69] px-3.5 py-2 text-xs font-medium text-[#f0e5d2] transition-colors hover:border-[#d9bd91]/50 hover:text-[#d9bd91]"
                    >
                      {isExpanded ? t('history.collapse', language) : t('history.expand', language)}
                      {isExpanded ? (
                        <ChevronUp className="h-3.5 w-3.5" />
                      ) : (
                        <ChevronDown className="h-3.5 w-3.5" />
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => deleteReading(entry.id)}
                      aria-label={t('history.deleteAria', language, { title: entry.spreadTitle })}
                      className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg border border-[#1e4d69] text-[#9b91a4] transition-colors hover:border-red-400/40 hover:text-red-200"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      initial={shouldReduceMotion ? false : { opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                      className="mt-4 space-y-4 border-t border-[#18405a] pt-4"
                    >
                      <div className="flex flex-wrap gap-2.5">
                        {entry.cards.map((drawn, idx) => {
                          const card = cards.find((c) => c.id === drawn.cardId) ?? getCardById(drawn.cardId);
                          if (!card) return null;
                          return (
                            <button
                              key={`${entry.id}-${idx}`}
                              type="button"
                              onClick={() => openCardInDeck(card.id)}
                              title={t('history.cardTitle', language, { name: card.name, position: drawn.isReversed ? t('common.reversed', language) : t('common.upright', language) })}
                              className="group flex items-center gap-2.5 rounded-xl border border-[#18405a] bg-[#071726] p-2 pr-3 text-left transition-colors hover:border-[#d9bd91]/50"
                            >
                              <TarotCardVisual
                                card={card}
                                isReversed={drawn.isReversed}
                                size="xs"
                              />
                              <div>
                                <p className="text-xs font-semibold text-[#f0e5d2] group-hover:text-[#d9bd91]">
                                  {card.name}
                                </p>
                                <p className="text-[11px] text-[#8f8599]">
                                  {drawn.isReversed ? t('common.reversed', language) : t('common.upright', language)}
                                </p>
                              </div>
                            </button>
                          );
                        })}
                      </div>

                      <div className="grid gap-5 sm:grid-cols-2">
                        {entry.cards.map((drawn, idx) => {
                          const card = cards.find((c) => c.id === drawn.cardId) ?? getCardById(drawn.cardId);
                          const meaning = card ? meanings[card.id] : undefined;
                          if (!card || !meaning) return null;
                          return (
                            <div
                              key={`${entry.id}-detail-${idx}`}
                              className="border-b border-[#18405a]/70 pb-4 last:border-b-0 sm:pb-3"
                            >
                              <p className="text-xs font-semibold text-[#d9bd91]">
                                {idx + 1}. {card.name}
                              </p>
                              <p className="mt-1.5 text-xs leading-relaxed text-[#b8aec0]">
                                {drawn.isReversed ? meaning.reversed : meaning.upright}
                              </p>
                            </div>
                          );
                        })}
                      </div>

                      <div className="space-y-2 border-t border-[#18405a] pt-4">
                          <label
                            htmlFor={`note-${entry.id}`}
                            className="block text-xs font-medium text-[#d9bd91]"
                          >
                            {t('history.note', language)}
                          </label>
                          <textarea
                            id={`note-${entry.id}`}
                            rows={2}
                            value={entry.note ?? ''}
                            onChange={(event) => updateReadingNote(entry.id, event.target.value)}
                            placeholder={t('history.notePlaceholder', language)}
                            className="w-full rounded-xl border border-[#18405a] bg-[#071726] px-3.5 py-2.5 text-sm text-[#f0e5d2] placeholder:text-[#6e6478] focus:border-[#d9bd91] focus:outline-none"
                          />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
