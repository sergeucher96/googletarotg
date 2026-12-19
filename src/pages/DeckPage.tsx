import { ArrowLeft, ArrowRight, Heart, RotateCw, Search, Shuffle, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useLanguage, t } from '../i18n';
import FlipCard from '../components/FlipCard';
import TarotCardVisual from '../components/TarotCardVisual';
import { getCardById } from '../data/cards';
import { cardThemes } from '../data/cardThemes';
import { THEME_LABELS } from '../services/interpretationEngine';
import { useNavigationStore } from '../store/useNavigationStore';
import { useTarotStore } from '../store/useTarotStore';
import type { DeckFilter } from '../types/tarot';
import { useLocalizedData } from '../i18n/useLocalizedData';

const DECK_FILTERS: ReadonlyArray<{ id: DeckFilter; labelKey: string }> = [
  { id: 'all', labelKey: 'deck.all' },
  { id: 'major', labelKey: 'deck.major' },
  { id: 'wands', labelKey: 'deck.wands' },
  { id: 'cups', labelKey: 'deck.cups' },
  { id: 'swords', labelKey: 'deck.swords' },
  { id: 'pentacles', labelKey: 'deck.pentacles' },
  { id: 'favorites', labelKey: 'deck.favorites' },
];

export default function DeckPage() {
  const selectedDeckCardId = useNavigationStore((s) => s.selectedDeckCardId);
  const selectDeckCard = useNavigationStore((s) => s.selectDeckCard);

  const favoriteCardIds = useTarotStore((s) => s.favoriteCardIds);
  const toggleFavoriteCard = useTarotStore((s) => s.toggleFavoriteCard);
  const markCardsOpened = useTarotStore((s) => s.markCardsOpened);

  const [activeFilter, setActiveFilter] = useState<DeckFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [previewReversed, setPreviewReversed] = useState(false);
  const [previewFlipped, setPreviewFlipped] = useState(true);
  const { language } = useLanguage();
  const { meanings, cards, suitLabels } = useLocalizedData();

  const selectedCard = useMemo(
    () =>
      selectedDeckCardId !== null
        ? cards.find((c) => c.id === selectedDeckCardId) ??
          (getCardById(selectedDeckCardId) ?? null)
        : null,
    [selectedDeckCardId, cards],
  );

  useEffect(() => {
    if (!selectedCard) return;
    markCardsOpened([selectedCard.id]);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [selectedCard, markCardsOpened]);

  const handleSelectCard = (cardId: number | null) => {
    setPreviewReversed(false);
    setPreviewFlipped(true);
    selectDeckCard(cardId);
  };

  const visibleCards = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return cards.filter((card) => {
      if (activeFilter === 'major' && card.arcana !== 'major') return false;
      if (activeFilter === 'favorites' && !favoriteCardIds.includes(card.id)) return false;
      if (
        activeFilter !== 'all' &&
        activeFilter !== 'major' &&
        activeFilter !== 'favorites' &&
        card.suit !== activeFilter
      ) {
        return false;
      }
      if (query && !card.name.toLowerCase().includes(query)) return false;
      return true;
    });
  }, [activeFilter, searchQuery, favoriteCardIds, cards]);

  const handleOpenRandomCard = () => {
    const pool = visibleCards.length > 0 ? visibleCards : cards;
    const randomCard = pool[Math.floor(Math.random() * pool.length)];
    if (randomCard) {
      handleSelectCard(randomCard.id);
    }
  };

  if (selectedCard) {
    const meaning = meanings[selectedCard.id];
    const themeProfile = cardThemes[selectedCard.id];
    const themeLabels = (themeProfile?.themes ?? [])
      .map((theme) => THEME_LABELS[language][theme])
      .filter((label): label is string => Boolean(label));

    const isFavorite = favoriteCardIds.includes(selectedCard.id);
    const currentIndex = cards.findIndex((card) => card.id === selectedCard.id);
    const previousCard = currentIndex > 0 ? cards[currentIndex - 1] : null;
    const nextCard =
      currentIndex >= 0 && currentIndex < cards.length - 1
        ? cards[currentIndex + 1]
        : null;

    return (
      <section className="mx-auto max-w-4xl space-y-8 pb-8">
        <div>
          <button
            type="button"
            onClick={() => handleSelectCard(null)}
            className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-[#a89eb0] transition-colors hover:text-[#d9bd91]"
          >
            <ArrowLeft className="h-4 w-4" />
            {t('deck.back', language)}
          </button>
        </div>

        <header className="space-y-2 border-b border-[#18405a] pb-6">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#9b91a4]">
            <span className="text-[#d9bd91]">
              {selectedCard.arcana === 'major'
                ? t('deck.major', language)
                : `${t('deck.minor', language)} · ${selectedCard.suit ? suitLabels[selectedCard.suit] : ''}`}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-nums">
              {selectedCard.romanNumeral ?? String(selectedCard.id).padStart(2, '0')}
            </span>
          </div>
          <h1 className="font-display text-3xl font-semibold text-[#f0e5d2] sm:text-4xl">
            {selectedCard.name}
          </h1>
          {themeLabels.length > 0 && (
              <p className="text-xs text-[#9b91a4]">
                {t('deck.keywords', language)} {themeLabels.join(' · ')}
            </p>
          )}
        </header>

        <div className="grid gap-10 rounded-2xl border border-[#18405a] bg-[#0b2136] p-6 sm:p-8 md:grid-cols-[auto_1fr]">
          <div className="flex flex-col items-center gap-4">
            <FlipCard
              card={selectedCard}
              isReversed={previewReversed}
              isFlipped={previewFlipped}
              size="lg"
              onClick={() => setPreviewFlipped((prev) => !prev)}
              title={t('deck.flip', language)}
            />

            <div className="flex w-full flex-col gap-2">
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setPreviewReversed((prev) => !prev)}
                  className={`inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-medium transition-colors ${
                    previewReversed
                      ? 'border-[#d9bd91] bg-[#d9bd91]/15 text-[#d9bd91]'
                      : 'border-[#1e4d69] text-[#a89eb0] hover:border-[#d9bd91]/50 hover:text-[#f0e5d2]'
                  }`}
                >
                  <RotateCw className="h-3.5 w-3.5" />
                  {previewReversed ? t('deck.rightSide', language) : t('deck.flip', language)}
                </button>

                <button
                  type="button"
                  onClick={() => setPreviewFlipped((prev) => !prev)}
                  className="inline-flex min-h-[40px] items-center justify-center rounded-xl border border-[#1e4d69] px-3 py-2 text-xs font-medium text-[#a89eb0] transition-colors hover:border-[#d9bd91]/50 hover:text-[#f0e5d2]"
                >
                  {previewFlipped ? t('deck.flipBack', language) : t('deck.face', language)}
                </button>
              </div>

              <button
                type="button"
                aria-pressed={isFavorite}
                onClick={() => toggleFavoriteCard(selectedCard.id)}
                className={`inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border px-4 py-2 text-xs font-semibold transition-colors ${
                  isFavorite
                    ? 'border-[#d9bd91] bg-[#d9bd91]/15 text-[#d9bd91]'
                    : 'border-[#1e4d69] text-[#a89eb0] hover:border-[#d9bd91]/50 hover:text-[#f0e5d2]'
                }`}
              >
                <Heart className={`h-4 w-4 ${isFavorite ? 'fill-current' : ''}`} />
                {isFavorite ? t('common.favorited', language) : t('common.favorite', language)}
              </button>
            </div>
          </div>

          <div className="divide-y divide-[#18405a]">
            <div className="pb-6">
              <h2 className="text-xs font-semibold text-[#d9bd91]">{t('deck.general', language)}</h2>
              <p className="mt-2.5 max-w-prose text-sm leading-relaxed text-[#e6deec] sm:text-base">
                {meaning?.general ?? t('deck.preparing', language)}
              </p>
            </div>

            {meaning && (
              <div className="grid gap-6 py-6 sm:grid-cols-2">
                <div>
                  <h3 className="text-xs font-semibold text-[#d9bd91]">{t('deck.upright', language)}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#c6bdd0]">
                    {meaning.upright}
                  </p>
                </div>

                <div>
                  <h3 className="text-xs font-semibold text-[#d9bd91]">{t('deck.reversed', language)}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#c6bdd0]">
                    {meaning.reversed}
                  </p>
                </div>
              </div>
            )}

            {meaning && (
              <div className="grid gap-6 pt-6 sm:grid-cols-2">
                <div>
                  <h3 className="text-xs font-semibold text-[#d9bd91]">{t('deck.love', language)}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#a89eb0]">{meaning.love}</p>
                </div>

                <div>
                  <h3 className="text-xs font-semibold text-[#d9bd91]">{t('deck.career', language)}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#a89eb0]">{meaning.career}</p>
                </div>
              </div>
            )}
          </div>
        </div>

        <nav
          aria-label={t('deck.cardNavigation', language)}
          className="flex items-center justify-between gap-4 border-t border-[#18405a] pt-6"
        >
          <button
            type="button"
            disabled={!previousCard}
            onClick={() => previousCard && handleSelectCard(previousCard.id)}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#18405a] bg-[#0b2136] px-4 py-2 text-xs font-medium text-[#f0e5d2] transition-colors hover:border-[#d9bd91]/50 disabled:cursor-not-allowed disabled:opacity-35"
          >
            <ArrowLeft className="h-4 w-4" />
            {previousCard ? previousCard.name : t('deck.startOfDeck', language)}
          </button>

          <span className="font-mono-nums text-xs text-[#9b91a4]">
            {currentIndex + 1} / {cards.length}
          </span>

          <button
            type="button"
            disabled={!nextCard}
            onClick={() => nextCard && handleSelectCard(nextCard.id)}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#18405a] bg-[#0b2136] px-4 py-2 text-xs font-medium text-[#f0e5d2] transition-colors hover:border-[#d9bd91]/50 disabled:cursor-not-allowed disabled:opacity-35"
          >
            {nextCard ? nextCard.name : t('deck.endOfDeck', language)}
            <ArrowRight className="h-4 w-4" />
          </button>
        </nav>
      </section>
    );
  }

  return (
    <section className="space-y-5 pb-6">
      <header className="flex flex-wrap items-end justify-between gap-4 border-b border-[#18405a] pb-4">
        <div className="space-y-1">
          <p className="text-xs font-medium tracking-wider text-[#d9bd91]">
            {t('deck.title', language)}
          </p>
          <h1 className="font-display text-2xl font-semibold text-[#f0e5d2] sm:text-3xl">
            {t('deck.heading', language)}
          </h1>
          <p className="max-w-xl text-xs text-[#9cb1c0] sm:text-sm">
            {t('deck.subtitle', language)}
          </p>
        </div>

        <div className="flex w-full flex-wrap items-center gap-2.5 sm:w-auto">
          <div className="relative min-w-[220px] flex-1 sm:w-64">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#8ea5b6]" />
            <input
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder={t('deck.searchPlaceholder', language)}
              aria-label={t('deck.searchAria', language)}
              className="min-h-[44px] w-full rounded-xl border border-[#18405a] bg-[#0b2136] pr-9 pl-10 text-sm text-[#f0e5d2] placeholder:text-[#6b8698] focus:border-[#4ec6bc] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label={t('deck.clearSearch', language)}
                className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded p-1 text-[#8ea5b6] hover:text-[#f0e5d2]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={handleOpenRandomCard}
            className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-xl bg-[#195364] px-4 py-2 text-xs font-semibold text-[#eef7f9] transition-colors hover:bg-[#22697d]"
          >
            <Shuffle className="h-3.5 w-3.5" />
            {t('deck.random', language)}
          </button>
        </div>
      </header>

      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label={t('deck.filterLabel', language)}
            className="flex flex-wrap gap-1.5 rounded-xl border border-[#18405a] bg-[#0b2136] p-1"
          >
            {DECK_FILTERS.map((filter) => {
              const isActive = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`min-h-[38px] shrink-0 whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                    isActive
                      ? 'bg-[#d9bd91] font-semibold text-[#061321]'
                      : 'text-[#9cb1c0] hover:text-[#f0e5d2]'
                  }`}
                >
                    {t(filter.labelKey, language)}
                </button>
              );
            })}
          </div>

          <span className="font-mono-nums text-xs text-[#8ea5b6]">
            {t('deck.showing', language)}: {visibleCards.length}
          </span>
        </div>

        <p className="text-xs text-[#8ea5b6]">
          {t('deck.hint', language)}
        </p>
      </div>

      {visibleCards.length === 0 ? (
        <div className="rounded-2xl border border-[#18405a] bg-[#0b2136] px-6 py-12 text-center">
          <p className="font-display text-2xl text-[#f0e5d2]">{t('deck.noCards', language)}</p>
          <p className="mt-2 text-sm text-[#9b91a4]">
            {activeFilter === 'favorites'
              ? t('deck.noCardsFavorites', language)
              : t('deck.noCardsHint', language)}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-4 lg:grid-cols-5">
          {visibleCards.map((card) => {
            const isFav = favoriteCardIds.includes(card.id);
            return (
              <button
                key={card.id}
                type="button"
                onClick={() => handleSelectCard(card.id)}
                className="group flex flex-col items-center rounded-2xl border border-[#18405a] bg-[#0b2136] p-3 text-center transition-colors hover:border-[#4ec6bc]/60 hover:bg-[#0f2c46] sm:p-4"
              >
                <TarotCardVisual
                  card={card}
                  size="sm"
                  className="transition-transform duration-200 group-hover:-translate-y-1"
                />
                <div className="mt-3 w-full space-y-1">
                  <div className="flex items-center justify-center gap-1.5 text-[11px] text-[#9b91a4]">
                    <span className="font-mono-nums">
                      {card.romanNumeral ?? String(card.id).padStart(2, '0')}
                    </span>
                    {isFav && (
                      <>
                        <span aria-hidden="true">·</span>
                        <Heart className="h-3 w-3 fill-[#d9bd91] text-[#d9bd91]" />
                      </>
                    )}
                  </div>
                  <p className="font-display truncate text-base font-semibold text-[#f0e5d2]">
                    {card.name}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </section>
  );
}
