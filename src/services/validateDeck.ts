import { cardMeanings } from '../data/cardMeanings';
import { cardThemes } from '../data/cardThemes';
import { tarotCards } from '../data/cards';

const REQUIRED_MEANING_FIELDS = [
  'general',
  'upright',
  'reversed',
  'love',
  'career',
] as const;

export interface DeckValidationReport {
  totalCards: number;
  totalMeanings: number;
  errors: string[];
  valid: boolean;
}

export function validateCardDatabase(): DeckValidationReport {
  const errors: string[] = [];
  const cardIdSet = new Set(tarotCards.map((card) => card.id));

  for (const card of tarotCards) {
    const meaning = cardMeanings[card.id];
    if (!meaning) {
      errors.push(`Отсутствует трактовка: ${card.id} — ${card.name}`);
      continue;
    }

    for (const field of REQUIRED_MEANING_FIELDS) {
      if (!meaning[field]?.trim()) {
        errors.push(`Пустое поле ${field}: ${card.id} — ${card.name}`);
      }
    }

    if (!cardThemes[card.id]) {
      errors.push(`Отсутствуют тематические теги: ${card.id} — ${card.name}`);
    }
  }

  for (const idStr of Object.keys(cardMeanings)) {
    const id = Number(idStr);
    if (!cardIdSet.has(id)) {
      errors.push(`Лишний ID трактовки: ${idStr}`);
    }
  }

  return {
    totalCards: tarotCards.length,
    totalMeanings: Object.keys(cardMeanings).length,
    errors,
    valid: errors.length === 0,
  };
}
