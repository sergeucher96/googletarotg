import { useState } from 'react';
import { useLanguage, t } from '../i18n';
import { useLocalizedData } from '../i18n/useLocalizedData';
import { CARD_BACK_IMAGE } from '../data/cards';
import type { TarotCard } from '../types/tarot';
import ArcanaArtwork from './ArcanaArtwork';

interface TarotCardVisualProps {
  card?: TarotCard;
  faceDown?: boolean;
  isReversed?: boolean;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<TarotCardVisualProps['size']>, string> = {
  xs: 'w-14 aspect-[2/3] rounded-md p-1',
  sm: 'w-28 aspect-[2/3] rounded-xl p-2',
  md: 'w-40 aspect-[2/3] rounded-xl p-3',
  lg: 'w-52 sm:w-56 aspect-[2/3] rounded-2xl p-3.5',
};

export default function TarotCardVisual({
  card,
  faceDown = false,
  isReversed = false,
  size = 'md',
  className = '',
}: TarotCardVisualProps) {
  const { language } = useLanguage();
  const { cards, suitLabels } = useLocalizedData();
  const [backImgError, setBackImgError] = useState(false);
  const sizeClass = SIZE_CLASSES[size];

  const localizedCard = card ? (cards.find((c) => c.id === card.id) ?? card) : undefined;
  const localizedName = localizedCard?.name ?? card?.name ?? '';

  if (faceDown || !card || !localizedCard) {
    return (
      <div
        className={`relative overflow-hidden border border-[#6e5a42]/80 bg-[#14121b] shadow-[0_12px_28px_rgba(0,0,0,0.5)] select-none ${sizeClass} ${className}`}
      >
        {!backImgError ? (
          <img
            src={CARD_BACK_IMAGE}
            alt={t('cardBack.alt', language)}
            referrerPolicy="no-referrer"
            onError={() => setBackImgError(true)}
            className="absolute inset-0 h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center rounded border border-[#d9bd91]/35 bg-gradient-to-b from-[#1f1c29] to-[#131119] text-[#d9bd91]">
            <svg viewBox="0 0 48 48" fill="none" className="h-8 w-8" aria-hidden="true">
              <circle cx="24" cy="24" r="16" stroke="currentColor" strokeWidth="1.2" />
              <path
                d="M27 14a10 10 0 1 0 0 20 8 8 0 1 1 0-20Z"
                stroke="currentColor"
                strokeWidth="1.3"
              />
            </svg>
          </div>
        )}
        <div className="pointer-events-none absolute inset-1 rounded-[inherit] border border-[#d9bd91]/20" />
      </div>
    );
  }

  const isCompact = size === 'xs';
  const isSmall = size === 'sm';
  const isMajor = localizedCard.arcana === 'major';
  const suitCaption = isMajor
    ? t('deck.major', language)
    : localizedCard.suit
      ? suitLabels[localizedCard.suit] ?? ''
      : '';

  return (
    <div
      className={`relative flex flex-col justify-between overflow-hidden border border-[#725f45]/85 bg-gradient-to-b from-[#211d2b] via-[#171420] to-[#100e16] text-[#ead5a9] shadow-[0_14px_32px_rgba(0,0,0,0.55)] select-none ${sizeClass} ${className}`}
    >
      {/* Ambient radial vignette inside card */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(217,189,145,0.09),transparent_70%)]"
      />

      {/* Double archival gold-leaf inner border */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-1.5 rounded-[inherit] border border-[#d9bd91]/25"
      />

      <div
        className={`relative z-10 flex h-full w-full flex-col items-center justify-between transition-transform duration-200 ${
          isReversed ? 'rotate-180' : ''
        }`}
      >
        {!isCompact && (
          <div className="flex w-full items-center justify-between px-1.5 pt-0.5">
            <span className="font-mono-nums text-[9px] font-medium tracking-wider text-[#d9bd91]/85">
              {card.romanNumeral ?? String(card.id).padStart(2, '0')}
            </span>
            <span className="text-[9px] tracking-wide text-[#9f95a9]">{suitCaption}</span>
          </div>
        )}

        <div className="flex min-h-0 w-full flex-1 items-center justify-center px-0.5 py-0.5">
          <ArcanaArtwork
            card={card}
            className={
              isCompact
                ? 'h-full w-full text-[#d9bd91]'
                : isSmall
                  ? 'h-full w-full text-[#e5cb9f]'
                  : 'h-full w-full text-[#ead5a9]'
            }
          />
        </div>

        {!isCompact && (
          <div className="w-full border-t border-[#d9bd91]/20 pt-1 text-center">
            <p
              className={`font-display truncate font-semibold tracking-wide text-[#f0e5d2] ${
                isSmall ? 'text-[11px] leading-tight' : 'text-xs sm:text-sm'
              }`}
            >
              {localizedName}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
