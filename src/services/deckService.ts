import { getCardById, tarotCards } from '../data/cards';
import type { DrawnCard, ResolvedSpreadCard } from '../types/tarot';

export function getTodayIsoDate(): string {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, '0');
  const day = String(today.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function formatRussianDate(isoOrDate: string): string {
  const date = isoOrDate.includes('T')
    ? new Date(isoOrDate)
    : (() => {
        const [year, month, day] = isoOrDate.split('-').map(Number);
        return new Date(year, month - 1, day);
      })();

  if (Number.isNaN(date.getTime())) {
    return isoOrDate;
  }

  return date.toLocaleDateString('ru-RU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export function formatRussianDateTime(isoString: string): string {
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) {
    return isoString;
  }

  return date.toLocaleString('ru-RU', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function createShuffledDeck(allowReversed = true): DrawnCard[] {
  const pool = [...tarotCards];

  for (let i = pool.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }

  return pool.map((card) => ({
    cardId: card.id,
    isReversed: allowReversed ? Math.random() < 0.5 : false,
  }));
}

export function drawRandomCards(count: number, allowReversed = true): DrawnCard[] {
  const clampedCount = Math.max(0, Math.min(count, tarotCards.length));
  return createShuffledDeck(allowReversed).slice(0, clampedCount);
}

export function resolveDrawnCards(drawn: readonly DrawnCard[]): ResolvedSpreadCard[] {
  return drawn
    .map((item) => {
      const card = getCardById(item.cardId);
      if (!card) return null;
      return {
        card,
        isReversed: item.isReversed,
      };
    })
    .filter((item): item is ResolvedSpreadCard => item !== null);
}
