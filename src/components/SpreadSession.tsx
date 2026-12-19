import { ArrowLeft, ArrowRight, Check, Copy, RotateCcw, Sparkles } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useLanguage, t } from '../i18n';
import { createShuffledDeck, resolveDrawnCards } from '../services/deckService';
import {
  generateSpreadInterpretation,
  getCardGeneralText,
  getCardOrientationText,
} from '../services/interpretationEngine';
import { useNavigationStore } from '../store/useNavigationStore';
import { useTarotStore } from '../store/useTarotStore';
import type { DrawnCard, ResolvedSpreadCard, SpreadDefinition } from '../types/tarot';
import FlipCard from './FlipCard';
import InteractiveDeckFan from './InteractiveDeckFan';
import TarotCardVisual from './TarotCardVisual';
import { useLocalizedData } from '../i18n/useLocalizedData';

interface SpreadSessionProps {
  spreadId: SpreadDefinition['id'];
  onBack: () => void;
}

const STARTER_QUESTIONS: readonly string[] = [
  'What can help me move forward with this question?',
  'What should I focus on in the next two weeks?',
  'What is the best and most careful step right now?',
  'What am I missing in this situation?',
];

interface TableSlotProps {
  index: number;
  title: string;
  resolved?: ResolvedSpreadCard;
  isNextSlot: boolean;
  isActiveFocus: boolean;
  compact?: boolean;
  crossed?: boolean;
  onFocus: (index: number) => void;
}

function TableSlot({
  index,
  title,
  resolved,
  isNextSlot,
  isActiveFocus,
  compact = false,
  crossed = false,
  onFocus,
}: TableSlotProps) {
  return (
    <div className="flex flex-col items-center gap-2 text-center">
      {resolved ? (
        <button
          type="button"
          onClick={() => onFocus(index)}
          className={`group relative rounded-xl p-1 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d9bd91] ${
            isActiveFocus ? 'ring-2 ring-[#d9bd91]/85 shadow-[0_0_24px_rgba(217,189,145,0.2)]' : ''
          } ${crossed ? 'rotate-90 sm:rotate-0' : ''}`}
          title={`${index + 1}. ${title} — ${resolved.card.name}`}
        >
          <FlipCard
            card={resolved.card}
            isReversed={resolved.isReversed}
            isFlipped
            size={compact ? 'xs' : 'sm'}
            interactiveTilt={!compact}
          />
        </button>
      ) : (
        <div
          className={`flex flex-col items-center justify-center rounded-xl border border-dashed transition-colors ${
            compact ? 'h-[76px] w-12 sm:h-[84px] sm:w-14' : 'h-[136px] w-24 sm:h-[156px] sm:w-28'
          } ${
            isNextSlot
              ? 'border-[#d9bd91]/75 bg-[#d9bd91]/[0.07]'
              : 'border-[#1d4862] bg-[#091d30]/60'
          }`}
        >
          <span
            className={`font-mono-nums text-xs font-semibold ${
              isNextSlot ? 'text-[#d9bd91]' : 'text-[#6b8698]'
            }`}
          >
            {String(index + 1).padStart(2, '0')}
          </span>
        </div>
      )}

      <div className={compact ? 'max-w-[104px]' : 'max-w-[132px]'}>
        <p
          className={`truncate text-[11px] font-medium ${
            resolved
              ? isActiveFocus
                ? 'text-[#d9bd91]'
                : 'text-[#eaf0f4]'
              : isNextSlot
                ? 'text-[#d9bd91]'
                : 'text-[#8ea5b6]'
          }`}
        >
          {resolved ? resolved.card.name : title}
        </p>
      </div>
    </div>
  );
}

export default function SpreadSession({ spreadId, onBack }: SpreadSessionProps) {
  const { language } = useLanguage();
  const { meanings, spreads: localizedSpreads, cards } = useLocalizedData();
  const spreadDef = useMemo(
    () => localizedSpreads.find((s) => s.id === spreadId)!,
    [spreadId, localizedSpreads],
  );
  const shouldReduceMotion = useReducedMotion();

  const allowReversedCards = useTarotStore((s) => s.settings.allowReversedCards);
  const recordReading = useTarotStore((s) => s.recordReading);
  const openCardInDeck = useNavigationStore((s) => s.openCardInDeck);

  const [sessionToken, setSessionToken] = useState(0);
  const [question, setQuestion] = useState('');
  const [isSessionStarted, setIsSessionStarted] = useState(false);
  const [shuffledDeck, setShuffledDeck] = useState<DrawnCard[]>([]);
  const [drawnCards, setDrawnCards] = useState<DrawnCard[]>([]);
  const [focusedIndex, setFocusedIndex] = useState<number>(0);
  const [copiedSummary, setCopiedSummary] = useState(false);
  const recordedSessionRef = useRef<number | null>(null);
  const pickedCountRef = useRef(0);
  const pickedCardIdsRef = useRef<Set<number>>(new Set());

  const resolvedCards = useMemo(() => resolveDrawnCards(drawnCards), [drawnCards]);
  const localizedResolvedCards = useMemo(
    () =>
      resolvedCards.map((rc) => ({
        ...rc,
        card: cards.find((c) => c.id === rc.card.id) ?? rc.card,
      })),
    [resolvedCards, cards],
  );
  const total = spreadDef.cardCount;
  const pickedCount = Math.min(drawnCards.length, total);
  const isFinished = isSessionStarted && drawnCards.length >= total;
  const currentPosition = pickedCount < total ? spreadDef.positions[pickedCount] : undefined;

  useEffect(() => {
    if (!isFinished) return;
    if (recordedSessionRef.current === sessionToken) return;

    recordedSessionRef.current = sessionToken;
    recordReading({
      spreadId: spreadDef.id,
      spreadTitle: spreadDef.title,
      cards: drawnCards.slice(0, total),
      question: spreadDef.requiresQuestion ? question : undefined,
    });
  }, [
    isFinished,
    sessionToken,
    recordReading,
    spreadDef.id,
    spreadDef.title,
    spreadDef.requiresQuestion,
    drawnCards,
    total,
    question,
  ]);

  const startSpread = () => {
    if (spreadDef.requiresQuestion && !question.trim()) return;
    pickedCountRef.current = 0;
    pickedCardIdsRef.current = new Set();
    setShuffledDeck(createShuffledDeck(allowReversedCards));
    setDrawnCards([]);
    setFocusedIndex(0);
    setCopiedSummary(false);
    setIsSessionStarted(true);
    setSessionToken((prev) => prev + 1);
  };

  const handleShuffleRemaining = () => {
    const freshDeck = createShuffledDeck(allowReversedCards).filter(
      (card) => !pickedCardIdsRef.current.has(card.cardId),
    );
    setShuffledDeck(freshDeck);
  };

  const handlePickCard = (fanIndex: number) => {
    if (pickedCountRef.current >= total) return;
    const chosen = shuffledDeck[fanIndex];
    if (!chosen || pickedCardIdsRef.current.has(chosen.cardId)) return;

    const newIndex = pickedCountRef.current;
    pickedCountRef.current += 1;
    pickedCardIdsRef.current.add(chosen.cardId);

    setDrawnCards((prev) => {
      if (prev.length >= total || prev.some((c) => c.cardId === chosen.cardId)) {
        return prev;
      }
      return [...prev, chosen];
    });
    setShuffledDeck((prev) => prev.filter((c) => c.cardId !== chosen.cardId));
    setFocusedIndex(newIndex);
  };

  const handleAutoPickRemaining = () => {
    const remaining = total - pickedCountRef.current;
    if (remaining <= 0) return;

    const available = shuffledDeck.filter((c) => !pickedCardIdsRef.current.has(c.cardId));
    const extra = available.slice(0, remaining);
    if (extra.length === 0) return;

    const pickedExtraIds = new Set(extra.map((c) => c.cardId));
    extra.forEach((c) => pickedCardIdsRef.current.add(c.cardId));
    pickedCountRef.current += extra.length;

    setDrawnCards((prev) => {
      const cap = total - prev.length;
      if (cap <= 0) return prev;
      const filtered = extra
        .filter((c) => !prev.some((existing) => existing.cardId === c.cardId))
        .slice(0, cap);
      return [...prev, ...filtered];
    });
    setShuffledDeck((prev) => prev.filter((c) => !pickedExtraIds.has(c.cardId)));
    setFocusedIndex(total - 1);
  };

  const resetToIntro = () => {
    pickedCountRef.current = 0;
    pickedCardIdsRef.current = new Set();
    setIsSessionStarted(false);
    setDrawnCards([]);
    setShuffledDeck([]);
    setFocusedIndex(0);
  };

  const reading = useMemo(() => {
    if (!isFinished || resolvedCards.length !== total) return null;
    return generateSpreadInterpretation(spreadDef, resolvedCards, question);
  }, [isFinished, resolvedCards, total, spreadDef.id, question]);

  const handleCopySummary = async () => {
    if (!reading) return;
    const lines: string[] = [
      `${spreadDef.title} (${spreadDef.subtitle})`,
      question.trim() ? `${t('history.question', language)}: ${question.trim()}` : '',
      '',
      ...spreadDef.positions.map((pos, idx) => {
        const card = localizedResolvedCards[idx];
        if (!card) return '';
        return `${idx + 1}. ${pos.title}: ${card.card.name} (${card.isReversed ? t('common.reversed', language) : t('common.upright', language)})`;
      }),
      '',
      ...reading.sections.flatMap((section) => [section.title, ...section.paragraphs, '']),
    ].filter((line, i, arr) => !(line === '' && arr[i - 1] === ''));

    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopiedSummary(true);
      window.setTimeout(() => setCopiedSummary(false), 2200);
    } catch {
      // Clipboard API unavailable
    }
  };

  const progressPercent = Math.round((pickedCount / total) * 100);
  const clampedFocus = Math.min(focusedIndex, Math.max(0, resolvedCards.length - 1));
  const focusedResolved = localizedResolvedCards[clampedFocus];
  const focusedPos = spreadDef.positions[clampedFocus];
  const focusedMeaning = focusedResolved ? meanings[focusedResolved.card.id] : undefined;

  return (
    <section className="mx-auto max-w-5xl space-y-5 pb-6">
      <div>
        <button
          type="button"
          onClick={onBack}
          className="inline-flex min-h-[40px] items-center gap-2 text-sm font-medium text-[#9cb1c0] transition-colors hover:text-[#d9bd91]"
        >
          <ArrowLeft className="h-4 w-4" />
          {t('spread.session.back', language)}
        </button>
      </div>

      <header className="space-y-2 border-b border-[#18405a] pb-4">
        <p className="text-xs font-medium tracking-wider text-[#d9bd91]">
          {spreadDef.subtitle} · {total} {language === 'ru' ? (total % 10 === 1 && total % 100 !== 11 ? t('spread.session.cardsOne', language) : total % 10 >= 2 && total % 10 <= 4 && (total % 100 < 10 || total % 100 >= 20) ? t('spread.session.cardsFew', language) : t('spread.session.cardsMany', language)) : total === 1 ? t('spread.session.cardsOne', language) : t('spread.session.cardsMany', language)}
        </p>
        <h1 className="font-display text-balance text-2xl font-semibold text-[#f0e5d2] sm:text-3xl">
          {spreadDef.title}
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-[#9cb1c0]">
          {spreadDef.description}
        </p>
      </header>

      {!isSessionStarted ? (
        <div className="grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="space-y-3 rounded-2xl border border-[#18405a] bg-[#0b2136] p-4 sm:p-5">
            <h2 className="font-display text-xl font-semibold text-[#f0e5d2] sm:text-2xl">
              {t('spread.session.result', language)}
            </h2>

            <ol className="divide-y divide-[#18405a]">
              {spreadDef.positions.map((pos, index) => (
                <li key={pos.id} className="flex gap-3 py-2.5 first:pt-1 last:pb-1">
                  <span className="font-mono-nums text-xs font-semibold text-[#d9bd91]">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div className="space-y-0.5">
                    <h3 className="text-sm font-semibold text-[#f0e5d2]">{pos.title}</h3>
                    <p className="text-xs leading-relaxed text-[#9cb1c0] sm:text-sm">
                      {pos.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="flex flex-col justify-between space-y-4 rounded-2xl border border-[#18405a] bg-[#0b2136] p-4 sm:p-5">
            <div className="space-y-3">
              <h2 className="font-display text-xl font-semibold text-[#f0e5d2] sm:text-2xl">
                {t('spread.session.question', language)}
              </h2>
              <p className="text-xs leading-relaxed text-[#9cb1c0] sm:text-sm">
                {spreadDef.requiresQuestion
                  ? t('spread.session.questionPlaceholder', language)
                  : t('daily.pickHint', language)}
              </p>

              {spreadDef.requiresQuestion && (
                <div className="space-y-3 pt-1">
                  <label
                    htmlFor="spread-question-input"
                    className="block text-xs font-medium text-[#d9bd91]"
                  >
                    {t('spread.session.question', language)}
                  </label>
                  <textarea
                    id="spread-question-input"
                    rows={3}
                    maxLength={300}
                    value={question}
                    onChange={(event) => setQuestion(event.target.value)}
                    placeholder={spreadDef.questionPlaceholder}
                    className="w-full rounded-xl border border-[#1e4d69] bg-[#071726] px-4 py-3 text-sm text-[#eaf0f4] placeholder:text-[#6b8698] focus:border-[#4ec6bc] focus:outline-none"
                  />
                    <div className="flex items-center justify-between gap-2 text-[11px] text-[#8ea5b6]">
                      <span>{t('daily.pickHint', language)}</span>
                      <span className="font-mono-nums">{question.length} / 300</span>
                    </div>

                  <div className="space-y-1.5 pt-1">
                    {STARTER_QUESTIONS.map((sample) => (
                      <button
                        key={sample}
                        type="button"
                        onClick={() => setQuestion(sample)}
                        className="block w-full rounded-lg border border-[#18405a] bg-[#071726] px-3 py-2 text-left text-xs text-[#b9ccd6] transition-colors hover:border-[#4ec6bc]/60 hover:text-[#eef7f9]"
                      >
                        {sample}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={startSpread}
              disabled={spreadDef.requiresQuestion && !question.trim()}
              className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#d9bd91] px-6 py-3 text-sm font-semibold text-[#061321] transition-colors hover:bg-[#ead5a9] disabled:cursor-not-allowed disabled:opacity-45"
            >
              {t('spread.session.start', language)}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-5">
          {spreadDef.requiresQuestion && question.trim() && (
            <div className="border-b border-[#18405a] pb-3">
              <p className="text-xs font-medium text-[#d9bd91]">{t('spread.session.question', language)}</p>
              <p className="font-display mt-0.5 text-lg text-[#f0e5d2] sm:text-xl">
                «{question}»
              </p>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#18405a] bg-[#0b2136] p-3.5 sm:p-4">
            <div className="min-w-[180px] flex-1 space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-[#9cb1c0]">
                  {isFinished ? t('deck.endOfDeck', language) : t('deck.random', language)}
                </span>
                <span className="font-mono-nums font-semibold text-[#d9bd91]">
                  {pickedCount} / {total} ({progressPercent}%)
                </span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#071726]">
                <motion.div
                  initial={false}
                  animate={{ scaleX: progressPercent / 100 }}
                  transition={
                    shouldReduceMotion
                      ? { duration: 0.1 }
                      : { duration: 0.4, ease: [0.22, 1, 0.36, 1] }
                  }
                  className="h-full w-full origin-left rounded-full bg-[#4ec6bc]"
                />
              </div>
            </div>

            <button
              type="button"
              onClick={resetToIntro}
              className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#1e4d69] px-3.5 py-1.5 text-xs font-medium text-[#9cb1c0] transition-colors hover:text-[#eaf0f4]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
                {t('spread.session.new', language)}
            </button>
          </div>

          <AnimatePresence mode="wait">
            {!isFinished && currentPosition && (
              <motion.div
                key="deck-fan"
                initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={
                  shouldReduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, scale: 0.98, transition: { duration: 0.2, ease: [0.22, 1, 0.36, 1] } }
                }
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              >
                <InteractiveDeckFan
                  deck={shuffledDeck}
                  pickedCount={pickedCount}
                  totalToPick={total}
                  promptTitle={currentPosition.title}
                  promptDescription={currentPosition.description}
                  onPickCard={handlePickCard}
                  onShuffle={handleShuffleRemaining}
                  onAutoPickRemaining={handleAutoPickRemaining}
                />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Spatial Reading Mat */}
          <div className="relative overflow-hidden rounded-2xl border border-[#18405a] bg-gradient-to-b from-[#0b2136] via-[#091c2d] to-[#071726] p-4 sm:p-6">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[#18405a]/70 pb-3">
              <p className="text-xs font-medium text-[#d9bd91]">{t('spread.session.result', language)}</p>
              {resolvedCards.length > 0 && (
                <p className="text-xs text-[#8ea5b6]">
                  {t('spread.session.advice', language)}
                </p>
              )}
            </div>

            {spreadDef.id === 'celtic' ? (
              <>
                {/* Desktop authentic spatial Celtic Cross layout */}
                <div className="hidden lg:grid lg:grid-cols-[1fr_auto] lg:items-center lg:gap-10">
                  <div className="mx-auto grid grid-cols-3 items-center justify-items-center gap-x-8 gap-y-5">
                    <div />
                    <TableSlot
                      index={2}
                      title={spreadDef.positions[2].title}
                      resolved={localizedResolvedCards[2]}
                      isNextSlot={pickedCount === 2}
                      isActiveFocus={clampedFocus === 2 && Boolean(localizedResolvedCards[2])}
                      compact
                      onFocus={setFocusedIndex}
                    />
                    <div />

                    <TableSlot
                      index={4}
                      title={spreadDef.positions[4].title}
                      resolved={localizedResolvedCards[4]}
                      isNextSlot={pickedCount === 4}
                      isActiveFocus={clampedFocus === 4 && Boolean(localizedResolvedCards[4])}
                      compact
                      onFocus={setFocusedIndex}
                    />

                    {/* Crossed central pair: Card 1 & Card 2 */}
                    <div className="flex items-center justify-center gap-3 rounded-2xl border border-[#18405a]/80 bg-[#071726]/75 px-3 py-2.5">
                      <TableSlot
                        index={0}
                        title={spreadDef.positions[0].title}
                        resolved={localizedResolvedCards[0]}
                        isNextSlot={pickedCount === 0}
                        isActiveFocus={clampedFocus === 0 && Boolean(localizedResolvedCards[0])}
                        compact
                        onFocus={setFocusedIndex}
                      />
                      <TableSlot
                        index={1}
                        title={spreadDef.positions[1].title}
                        resolved={localizedResolvedCards[1]}
                        isNextSlot={pickedCount === 1}
                        isActiveFocus={clampedFocus === 1 && Boolean(localizedResolvedCards[1])}
                        compact
                        crossed
                        onFocus={setFocusedIndex}
                      />
                    </div>

                    <TableSlot
                      index={5}
                      title={spreadDef.positions[5].title}
                      resolved={localizedResolvedCards[5]}
                      isNextSlot={pickedCount === 5}
                      isActiveFocus={clampedFocus === 5 && Boolean(localizedResolvedCards[5])}
                      compact
                      onFocus={setFocusedIndex}
                    />

                    <div />
                    <TableSlot
                      index={3}
                      title={spreadDef.positions[3].title}
                      resolved={localizedResolvedCards[3]}
                      isNextSlot={pickedCount === 3}
                      isActiveFocus={clampedFocus === 3 && Boolean(localizedResolvedCards[3])}
                      compact
                      onFocus={setFocusedIndex}
                    />
                    <div />
                  </div>

                  {/* Right Staff column (10 at top down to 7 at bottom) */}
                  <div className="flex flex-col gap-3 border-l border-[#18405a] pl-8">
                    {[9, 8, 7, 6].map((idx) => (
                      <TableSlot
                        key={spreadDef.positions[idx].id}
                        index={idx}
                        title={spreadDef.positions[idx].title}
                        resolved={localizedResolvedCards[idx]}
                        isNextSlot={pickedCount === idx}
                        isActiveFocus={clampedFocus === idx && Boolean(localizedResolvedCards[idx])}
                        compact
                        onFocus={setFocusedIndex}
                      />
                    ))}
                  </div>
                </div>

                {/* Mobile/tablet ordered grid */}
                <div className="grid grid-cols-2 gap-5 sm:grid-cols-5 lg:hidden">
                  {spreadDef.positions.map((pos, idx) => (
                    <TableSlot
                      key={pos.id}
                      index={idx}
                      title={pos.title}
                      resolved={localizedResolvedCards[idx]}
                      isNextSlot={pickedCount === idx}
                      isActiveFocus={clampedFocus === idx && Boolean(localizedResolvedCards[idx])}
                      compact
                      onFocus={setFocusedIndex}
                    />
                  ))}
                </div>
              </>
            ) : (
              <div
                className={`flex flex-wrap items-start justify-center gap-6 sm:gap-8 ${
                  total === 3 ? 'md:gap-12' : ''
                }`}
              >
                {spreadDef.positions.map((pos, idx) => (
                  <TableSlot
                    key={pos.id}
                    index={idx}
                    title={pos.title}
                    resolved={localizedResolvedCards[idx]}
                    isNextSlot={pickedCount === idx}
                    isActiveFocus={clampedFocus === idx && Boolean(localizedResolvedCards[idx])}
                    onFocus={setFocusedIndex}
                  />
                ))}
              </div>
            )}

            {/* Focused Card Inspector directly inside the reading table */}
            {focusedResolved && focusedPos && (
              <motion.div
                key={`focus-${focusedResolved.card.id}-${clampedFocus}`}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.22 }}
                className="mt-8 grid items-center gap-6 border-t border-[#18405a] pt-6 md:grid-cols-[auto_1fr]"
              >
                <div className="flex justify-center">
                  <TarotCardVisual
                    card={focusedResolved.card}
                    isReversed={focusedResolved.isReversed}
                    size="md"
                  />
                </div>

                <div className="space-y-4">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#d9bd91]">
                      <span className="font-mono-nums font-semibold">
                        {String(clampedFocus + 1).padStart(2, '0')}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{focusedPos.title}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#8ea5b6]">
                        {focusedResolved.isReversed ? t('common.reversedPosition', language) : t('common.uprightPosition', language)}
                      </span>
                    </div>
                    <h3 className="font-display text-2xl font-semibold text-[#f0e5d2] sm:text-3xl">
                      {focusedResolved.card.name}
                    </h3>
                    <p className="text-xs text-[#8ea5b6]">{focusedPos.description}</p>
                    {focusedResolved.isReversed && (
                      <p className="rounded-lg border border-[#18405a] bg-[#071726]/80 px-3 py-2 text-xs text-[#9cb1c0]">
                        {t('spread.session.reversedMeaning', language)}
                      </p>
                    )}
                  </div>

                  {focusedMeaning && (
                    <div className="grid gap-4 text-sm leading-relaxed sm:grid-cols-2">
                      <div>
                        <p className="text-xs font-medium text-[#d9bd91]">
                          {spreadDef.id === 'love'
                            ? t('deck.love', language)
                            : spreadDef.id === 'career'
                              ? t('deck.career', language)
                              : t('deck.general', language)}
                        </p>
                        <p className="mt-1 text-[#d7e3ea]">
                          {spreadDef.id === 'love'
                            ? focusedMeaning.love
                            : spreadDef.id === 'career'
                              ? focusedMeaning.career
                              : getCardGeneralText(focusedResolved, language)}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs font-medium text-[#d9bd91]">
                          {t('spread.session.advicePosition', language)}
                        </p>
                        <p className="mt-1 text-[#b9ccd6]">
                          {getCardOrientationText(focusedResolved, language)}
                        </p>
                      </div>
                    </div>
                  )}

                  <div>
                    <button
                      type="button"
                      onClick={() => openCardInDeck(focusedResolved.card.id)}
                      className="text-xs font-medium text-[#d9bd91] underline decoration-[#d9bd91]/40 underline-offset-4 transition-colors hover:text-[#ead5a9]"
                    >
                      {t('spread.session.openEncyclopedia', language)}
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </div>

          <AnimatePresence>
            {isFinished && reading && (
              <motion.section
                key={`reading-${sessionToken}`}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-6 rounded-2xl border border-[#1e4d69] bg-[#0b2136] p-6 sm:p-8"
              >
                <div className="space-y-2 border-b border-[#18405a] pb-5">
                  <p className="text-xs font-medium text-[#d9bd91]">{t('spread.session.finalInterpretation', language)}</p>
                  <h2 className="font-display text-2xl font-semibold text-[#f0e5d2] sm:text-3xl">
                    {reading.heading}
                  </h2>
                  <p className="text-sm text-[#9cb1c0]">{reading.subheading}</p>
                </div>

                <div className="divide-y divide-[#18405a]">
                  {reading.sections.map((section, idx) => (
                    <div
                      key={section.id}
                      className={`py-5 first:pt-1 last:pb-1 ${
                        section.isAdvice ? 'my-2 rounded-xl border border-[#1d4a64] bg-[#0e2942] px-5' : ''
                      }`}
                    >
                      <div className="flex items-center gap-2 text-xs font-semibold text-[#d9bd91]">
                        {section.isAdvice ? (
                          <Sparkles className="h-3.5 w-3.5" />
                        ) : (
                          <span className="font-mono-nums">{String(idx + 1).padStart(2, '0')}</span>
                        )}
                        <span>{section.title}</span>
                      </div>
                      <div className="mt-3 max-w-3xl space-y-2.5 text-sm leading-relaxed text-[#d7e3ea]">
                        {section.paragraphs.map((paragraph, pIdx) => (
                          <p key={pIdx}>{paragraph}</p>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#18405a] pt-6">
                    <p className="text-xs text-[#8ea5b6]">
                      {t('spread.session.savedToHistory', language)}
                    </p>
                  <div className="flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#1e4d69] px-4 py-2.5 text-xs font-semibold text-[#f0e5d2] transition-colors hover:border-[#d9bd91]/60 hover:text-[#d9bd91]"
                    >
                      {copiedSummary ? (
                        <>
                          <Check className="h-4 w-4 text-[#d9bd91]" />
                          {t('common.copied', language)}
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" />
                          {t('spread.session.copyReading', language)}
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        const Adsgram = (window as any).Adsgram;
                        if (Adsgram && spreadDef.id !== 'celtic') {
                          const ad = Adsgram.init({ blockId: '64513' });
                          ad.show().then(() => startSpread()).catch(() => {});
                        } else {
                          startSpread();
                        }
                      }}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#d9bd91] px-5 py-2.5 text-sm font-semibold text-[#061321] transition-colors hover:bg-[#ead5a9]"
                    >
                      {t('spread.session.new', language)}
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </motion.section>
            )}
          </AnimatePresence>
        </div>
      )}
    </section>
  );
}
