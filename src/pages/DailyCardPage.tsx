import { ArrowLeft, BookOpen, Check, Copy, Heart } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useState, useRef } from 'react';
import { useLanguage, t } from '../i18n';
import FlipCard from '../components/FlipCard';
import InteractiveDeckFan from '../components/InteractiveDeckFan';
import { getCardById } from '../data/cards';
import { createShuffledDeck, formatRussianDate, getTodayIsoDate } from '../services/deckService';
import { useNavigationStore } from '../store/useNavigationStore';
import { useTarotStore } from '../store/useTarotStore';
import { trackEvent } from '../services/analytics';
import type { DrawnCard } from '../types/tarot';
import { useLocalizedData } from '../i18n/useLocalizedData';

interface DailyCardPageProps {
  onBack: () => void;
}

export default function DailyCardPage({ onBack }: DailyCardPageProps) {
  const shouldReduceMotion = useReducedMotion();
  const { language } = useLanguage();

  const allowReversedCards = useTarotStore((s) => s.settings.allowReversedCards);
  const dailyCardState = useTarotStore((s) => s.dailyCard);
  const pickDailyCard = useTarotStore((s) => s.pickDailyCard);
  const drawDailyCard = useTarotStore((s) => s.drawDailyCard);
  const favoriteCardIds = useTarotStore((s) => s.favoriteCardIds);
  const toggleFavoriteCard = useTarotStore((s) => s.toggleFavoriteCard);
  const openCardInDeck = useNavigationStore((s) => s.openCardInDeck);

  const [shuffledDeck, setShuffledDeck] = useState<DrawnCard[]>(() =>
    createShuffledDeck(allowReversedCards),
  );
  const { meanings, cards } = useLocalizedData();
  const [copied, setCopied] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  const savedCard =
    dailyCardState && dailyCardState.date === getTodayIsoDate() ? dailyCardState : null;
  const baseCard = savedCard ? getCardById(savedCard.cardId) : undefined;
  const card = baseCard ? cards.find((c) => c.id === baseCard.id) ?? baseCard : undefined;
  const meaning = card ? meanings[card.id] : undefined;
  const isFavorite = card ? favoriteCardIds.includes(card.id) : false;

  const handleShuffle = () => {
    setShuffledDeck(createShuffledDeck(allowReversedCards));
  };

  const handlePickFromFan = (fanIndex: number) => {
    if (savedCard) return;
    const chosen = shuffledDeck[fanIndex];
    if (!chosen) return;
    pickDailyCard(chosen);
  };

  const handleShareStory = async () => {
    const tg = (window as any).Telegram?.WebApp;
    const userId = tg?.initDataUnsafe?.user?.id || 'me';
    const text = card
      ? `${card.name} — ${meaning?.general?.slice(0, 100) ?? ''}`
      : t('daily.title', language);
    const widgetLink = `https://t.me/tarocheck_bot/app?startapp=ref_${userId}`;

    // Try to capture the card image from the DOM
    let mediaUrl = 'https://raw.githubusercontent.com/sergeucher96/googletarotg/main/src/assets/images/tarot_daily_emblem_1796719912443.jpg';
    const cardEl = cardRef.current;
    if (cardEl && card) {
      try {
        const rect = cardEl.getBoundingClientRect();
        const width = Math.round(rect.width);
        const height = Math.round(rect.height);
        if (width > 0 && height > 0) {
          // Clone the element and render to canvas via SVG foreignObject
          const clone = cardEl.cloneNode(true) as HTMLElement;
          const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
          svg.setAttribute('width', String(width));
          svg.setAttribute('height', String(height));
          svg.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
          const fo = document.createElementNS('http://www.w3.org/2000/svg', 'foreignObject');
          fo.setAttribute('width', '100%');
          fo.setAttribute('height', '100%');
          fo.appendChild(clone);
          svg.appendChild(fo);
          const svgStr = new XMLSerializer().serializeToString(svg);
          const svgBlob = new Blob([svgStr], { type: 'image/svg+xml;charset=utf-8' });
          const svgUrl = URL.createObjectURL(svgBlob);

          const pngDataUrl = await new Promise<string>((resolve, reject) => {
            const img = new Image();
            img.onload = () => {
              const canvas = document.createElement('canvas');
              canvas.width = width * 2;
              canvas.height = height * 2;
              const ctx = canvas.getContext('2d');
              if (!ctx) { reject(new Error('no ctx')); return; }
              ctx.scale(2, 2);
              ctx.drawImage(img, 0, 0);
              URL.revokeObjectURL(svgUrl);
              resolve(canvas.toDataURL('image/png'));
            };
            img.onerror = () => { URL.revokeObjectURL(svgUrl); reject(new Error('img load failed')); };
            img.src = svgUrl;
          });

          // Upload to backend
          const uploadRes = await fetch('https://tgtaro-roan.vercel.app/api/card-image', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ image: pngDataUrl }),
          });
          if (uploadRes.ok) {
            const data = await uploadRes.json();
            if (data.url) mediaUrl = data.url;
          }
        }
      } catch (e) {
        // Fall back to emblem image
      }
    }

    tg?.shareToStory?.(mediaUrl, { text, widget_link: widgetLink });
    trackEvent('share_story');
  };
  const handleCopyDaily = async () => {
    if (!card || !savedCard || !meaning) return;
    const text = [
      `${t('daily.title', language)} (${formatRussianDate(savedCard.date, language)}): ${card.name}`,
      savedCard.isReversed ? t('common.reversedPosition', language) : t('common.uprightPosition', language),
      '',
      `${t('deck.general', language)}: ${meaning.general}`,
      `${t('daily.advice', language)}: ${savedCard.isReversed ? meaning.reversed : meaning.upright}`,
    ].join('\n');
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <section className="mx-auto max-w-4xl space-y-5 pb-6">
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
          {t('daily.eyebrow', language)}
        </p>
        <h1 className="font-display text-2xl font-semibold text-[#f0e5d2] sm:text-3xl">
          {t('daily.title', language)}
        </h1>
        <p className="max-w-xl text-xs leading-relaxed text-[#9cb1c0] sm:text-sm">
          {t('daily.subtitle', language)}
        </p>
      </header>

      <AnimatePresence mode="wait">
        {card && savedCard ? (
          <motion.div
            key="daily-revealed"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.3, 1] }}
            className="grid gap-6 rounded-2xl border border-[#18405a] bg-[#0b2136] p-4 sm:p-6 md:grid-cols-[auto_1fr]"
          >
            <div className="flex flex-col items-center gap-4" ref={cardRef}>
              <FlipCard card={card} isReversed={savedCard.isReversed} isFlipped size="lg" />

              <div className="flex w-full flex-col gap-2">
                <button
                  type="button"
                  onClick={() => toggleFavoriteCard(card.id)}
                  aria-pressed={isFavorite}
                  className={`inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border px-4 py-2 text-xs font-semibold transition-colors ${
                    isFavorite
                      ? 'border-[#d9bd91] bg-[#d9bd91]/15 text-[#d9bd91]'
                      : 'border-[#1e4d69] text-[#a89eb0] hover:border-[#d9bd91]/50 hover:text-[#f0e5d2]'
                  }`}
                >
                  <Heart className={`h-4 w-4 ${isFavorite ? 'fill-current' : ''}`} />
                  {isFavorite ? t('common.favorited', language) : t('common.favorite', language)}
                </button>

                <button
                  type="button"
                  onClick={() => openCardInDeck(card.id)}
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-[#1e4d69] px-4 py-2 text-xs font-medium text-[#f0e5d2] transition-colors hover:border-[#d9bd91]/50 hover:text-[#d9bd91]"
                >
                  <BookOpen className="h-4 w-4" />
                  {t('daily.openInDeck', language)}
                </button>

                <button
                  type="button"
                  onClick={handleShareStory}
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-[#1e4d69] px-4 py-2 text-xs font-medium text-[#a89eb0] transition-colors hover:border-[#d9bd91]/50 hover:text-[#d9bd91]"
                >
                  {t('daily.shareStory', language)}
                </button>
                <button
                  type="button"
                  onClick={handleCopyDaily}
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-[#1e4d69] px-4 py-2 text-xs font-medium text-[#a89eb0] transition-colors hover:border-[#d9bd91]/50 hover:text-[#d9bd91]"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-[#d9bd91]" />
                      {t('common.copied', language)}
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      {t('daily.copy', language)}
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="space-y-6">
              <div className="space-y-2 border-b border-[#18405a] pb-5">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#9b91a4]">
                  <span className="font-mono-nums text-[#d9bd91]">
                    {formatRussianDate(savedCard.date, language)}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {savedCard.isReversed ? t('common.reversedPosition', language) : t('common.uprightPosition', language)}
                  </span>
                </div>
                <h2 className="font-display text-3xl font-semibold text-[#f0e5d2]">
                  {card.name}
                </h2>
              </div>

              {meaning && (
                <div className="space-y-5 text-sm leading-relaxed">
                  <div>
                    <h3 className="text-xs font-semibold text-[#d9bd91]">{t('deck.general', language)}</h3>
                    <p className="mt-1.5 text-[#d7cedf]">{meaning.general}</p>
                  </div>

                  <div>
                    <h3 className="text-xs font-semibold text-[#d9bd91]">{t('daily.advice', language)}</h3>
                    <p className="mt-1.5 text-[#d7cedf]">
                      {savedCard.isReversed ? meaning.reversed : meaning.upright}
                    </p>
                  </div>

                  <div className="grid gap-4 border-t border-[#18405a] pt-4 sm:grid-cols-2">
                    <div>
                      <h3 className="text-xs font-semibold text-[#d9bd91]">{t('deck.love', language)}</h3>
                      <p className="mt-1.5 text-[#a89eb0]">{meaning.love}</p>
                    </div>
                    <div>
                      <h3 className="text-xs font-semibold text-[#d9bd91]">{t('deck.career', language)}</h3>
                      <p className="mt-1.5 text-[#a89eb0]">{meaning.career}</p>
                    </div>
                  </div>
                </div>
              )}

              <p className="border-t border-[#18405a] pt-4 text-xs text-[#8f8599]">
                {t('daily.saved', language)}
              </p>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="daily-fan"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.98, transition: { duration: 0.25 } }
            }
            transition={{ duration: 0.3, ease: [0.22, 1, 0.3, 1] }}
          >
            <InteractiveDeckFan
              deck={shuffledDeck}
              pickedCount={0}
              totalToPick={1}
              promptTitle={t('daily.pickPrompt', language)}
              promptDescription={t('daily.pickHint', language)}
              onPickCard={handlePickFromFan}
              onShuffle={handleShuffle}
              onAutoPickRemaining={drawDailyCard}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
