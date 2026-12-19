import type { CardMeaning, SpreadDefinition, TarotCard } from '../types/tarot';

import { cardMeanings as cardMeaningsRu } from '../data/cardMeanings';
import { tarotCards } from '../data/cards';
import { SPREAD_DEFINITIONS as spreadsRu } from '../data/spreads';
import { cardMeaningsEn } from '../data/locales/cardMeanings.en';
import { cardMeaningsEs } from '../data/locales/cardMeanings.es';
import { cardNamesRu } from '../data/locales/cardNames.ru';
import { cardNamesEn } from '../data/locales/cardNames.en';
import { cardNamesEs } from '../data/locales/cardNames.es';
import { spreadsEn } from '../data/locales/spreads.en';
import { spreadsEs } from '../data/locales/spreads.es';
import { zodiacTextRu } from '../data/locales/astrology.ru';
import { zodiacTextEn } from '../data/locales/astrology.en';
import { zodiacTextEs } from '../data/locales/astrology.es';
import { elementLabelsRu } from '../data/locales/astrology.ru';
import { elementLabelsEn } from '../data/locales/astrology.en';
import { elementLabelsEs } from '../data/locales/astrology.es';
import { dailyPoolsRu } from '../data/locales/astrology.ru';
import { dailyPoolsEn } from '../data/locales/astrology.en';
import { dailyPoolsEs } from '../data/locales/astrology.es';
import { ritualTipsRu } from '../data/locales/astrology.ru';
import { ritualTipsEn } from '../data/locales/astrology.en';
import { ritualTipsEs } from '../data/locales/astrology.es';
import { doDontRu } from '../data/locales/astrology.ru';
import { doDontEn } from '../data/locales/astrology.en';
import { doDontEs } from '../data/locales/astrology.es';
import { magicBallRu } from '../data/locales/astrology.ru';
import { magicBallEn } from '../data/locales/astrology.en';
import { magicBallEs } from '../data/locales/astrology.es';
import { lunarPhasesRu } from '../data/locales/astrology.ru';
import { lunarPhasesEn } from '../data/locales/astrology.en';
import { lunarPhasesEs } from '../data/locales/astrology.es';
import { getLanguage } from './lang';

type Lang = 'ru' | 'en' | 'es';

type ZodiacText = {
  name: string;
  latinName: string;
  dateRange: string;
  element: string;
  rulingPlanet: string;
  strengths: readonly [string, string];
  weaknesses: readonly [string, string];
  constellationSummary: string;
  archetypeNote: string;
};

const MEANINGS: Record<Lang, Record<number, CardMeaning>> = {
  ru: cardMeaningsRu,
  en: cardMeaningsEn,
  es: cardMeaningsEs,
};

const NAMES: Record<Lang, Record<number, string>> = {
  ru: cardNamesRu,
  en: cardNamesEn,
  es: cardNamesEs,
};

const SPREADS: Record<Lang, readonly SpreadDefinition[]> = {
  ru: spreadsRu,
  en: spreadsEn,
  es: spreadsEs,
};

const ZODIAC_TEXT: Record<Lang, Record<string, ZodiacText>> = {
  ru: zodiacTextRu as unknown as Record<string, ZodiacText>,
  en: zodiacTextEn as unknown as Record<string, ZodiacText>,
  es: zodiacTextEs as unknown as Record<string, ZodiacText>,
};

const ELEMENT_LABELS: Record<Lang, Record<string, string>> = {
  ru: elementLabelsRu,
  en: elementLabelsEn,
  es: elementLabelsEs,
};

const SUIT_LABELS: Record<Lang, Record<string, string>> = {
  ru: { wands: 'Жезлы', cups: 'Кубки', swords: 'Мечи', pentacles: 'Пентакли' },
  en: { wands: 'Wands', cups: 'Cups', swords: 'Swords', pentacles: 'Pentacles' },
  es: { wands: 'Bastos', cups: 'Copas', swords: 'Espadas', pentacles: 'Oros' },
};

export function localizedCards(): TarotCard[] {
  const language = getLanguage();
  const names = NAMES[language];
  return tarotCards.map((card) => ({ ...card, name: names[card.id] ?? card.name }));
}

export function localizedMeanings(): Record<number, CardMeaning> {
  return MEANINGS[getLanguage()];
}

export function localizedSpreads(): readonly SpreadDefinition[] {
  return SPREADS[getLanguage()];
}

export function localizedSuitLabels(): Record<string, string> {
  return SUIT_LABELS[getLanguage()] ?? SUIT_LABELS.en;
}

export function localizedZodiacText(id: string): ZodiacText {
  return ZODIAC_TEXT[getLanguage()][id] ?? ZODIAC_TEXT.ru[id];
}

export function localizedElementLabel(element: string): string {
  return ELEMENT_LABELS[getLanguage()][element] ?? element;
}

const RULING_PLANET_MAP: Record<Lang, Record<string, string>> = {
  ru: { Марс: 'Mars', Венера: 'Venus', Меркурий: 'Mercury', Луна: 'Moon', Солнце: 'Sun', Плутон: 'Pluto', Юпитер: 'Jupiter', Сатурн: 'Saturn', Уран: 'Uranus', Нептун: 'Neptune' },
  en: { Mars: 'Mars', Venus: 'Venus', Mercury: 'Mercury', Moon: 'Moon', Sun: 'Sun', Pluto: 'Pluto', Jupiter: 'Jupiter', Saturn: 'Saturn', Uranus: 'Uranus', Neptune: 'Neptune' },
  es: { Марс: 'Marte', Венера: 'Venus', Меркурий: 'Mercurio', Луна: 'Luna', Солнце: 'Sol', Плутон: 'Plutón', Юпитер: 'Júpiter', Сатурн: 'Saturno', Уран: 'Urano', Нептун: 'Neptuno' },
};

export function localizedRulingPlanet(planet: string): string {
  return RULING_PLANET_MAP[getLanguage()][planet] ?? planet;
}

export function localizedDailyPools() {
  const language = getLanguage();
  if (language === 'es') return dailyPoolsEs;
  if (language === 'en') return dailyPoolsEn;
  return dailyPoolsRu;
}

export function localizedRitualTips() {
  const language = getLanguage();
  if (language === 'es') return ritualTipsEs;
  if (language === 'en') return ritualTipsEn;
  return ritualTipsRu;
}

export function localizedDoDont() {
  const language = getLanguage();
  if (language === 'es') return doDontEs;
  if (language === 'en') return doDontEn;
  return doDontRu;
}

export function localizedMagicBall() {
  const language = getLanguage();
  if (language === 'es') return magicBallEs;
  if (language === 'en') return magicBallEn;
  return magicBallRu;
}

export function localizedLunarPhases() {
  const language = getLanguage();
  if (language === 'es') return lunarPhasesEs;
  if (language === 'en') return lunarPhasesEn;
  return lunarPhasesRu;
}
