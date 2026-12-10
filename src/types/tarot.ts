export type ArcanaType = 'major' | 'minor';

export type SuitType = 'wands' | 'cups' | 'swords' | 'pentacles';

export type DeckFilter = 'all' | 'major' | SuitType | 'favorites';

export type AppTab = 'home' | 'spreads' | 'astrology' | 'deck' | 'history' | 'profile';

export type AstrologySection = 'horoscope' | 'constellations' | 'birth-arcana' | 'synastry';

export type ZodiacSignId =
  | 'aries'
  | 'taurus'
  | 'gemini'
  | 'cancer'
  | 'leo'
  | 'virgo'
  | 'libra'
  | 'scorpio'
  | 'sagittarius'
  | 'capricorn'
  | 'aquarius'
  | 'pisces';

export type AstroElement = 'Огонь' | 'Земля' | 'Воздух' | 'Вода';

export type SpreadCategory = 'all' | 'love' | 'career' | 'growth' | 'question' | 'daily';

export type SpreadId = 'daily' | 'love' | 'question' | 'career' | 'time' | 'celtic';

export type CardTheme =
  | 'control'
  | 'balance'
  | 'competition'
  | 'responsibility'
  | 'romance'
  | 'new_beginning'
  | 'attraction'
  | 'passion'
  | 'mutuality'
  | 'trust'
  | 'commitment'
  | 'stability'
  | 'harmony'
  | 'communication'
  | 'honesty'
  | 'conflict'
  | 'jealousy'
  | 'dependency'
  | 'manipulation'
  | 'secrecy'
  | 'uncertainty'
  | 'fear'
  | 'distance'
  | 'loneliness'
  | 'nostalgia'
  | 'reconciliation'
  | 'separation'
  | 'change'
  | 'ending'
  | 'growth'
  | 'patience'
  | 'emotional_maturity'
  | 'independence'
  | 'shared_future'
  | 'choice'
  | 'imbalance'
  | 'healing';

export interface TarotCard {
  id: number;
  name: string;
  slug: string;
  romanNumeral?: string;
  arcana: ArcanaType;
  suit?: SuitType;
}

export interface CardMeaning {
  general: string;
  upright: string;
  reversed: string;
  love: string;
  career: string;
}

export interface CardThemeProfile {
  themes: CardTheme[];
  positive: boolean;
  challenging: boolean;
}

export interface DrawnCard {
  cardId: number;
  isReversed: boolean;
}

export interface ResolvedSpreadCard {
  card: TarotCard;
  isReversed: boolean;
}

export interface SpreadPosition {
  id: string;
  title: string;
  description: string;
  advice?: string;
}

export interface SpreadDefinition {
  id: Exclude<SpreadId, 'daily'>;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  category: Exclude<SpreadCategory, 'all' | 'daily'>;
  categoryLabel: string;
  cardCount: number;
  requiresQuestion: boolean;
  questionPlaceholder?: string;
  positions: SpreadPosition[];
}

export interface InterpretationSection {
  id: string;
  title: string;
  paragraphs: string[];
  isAdvice?: boolean;
}

export interface SpreadReadingResult {
  heading: string;
  subheading: string;
  sections: InterpretationSection[];
}

export interface SavedDailyCard {
  date: string;
  cardId: number;
  isReversed: boolean;
}

export interface SpreadHistoryEntry {
  id: string;
  spreadId: SpreadId;
  spreadTitle: string;
  question?: string;
  cards: DrawnCard[];
  completedAt: string;
  note?: string;
}

export interface AppSettings {
  allowReversedCards: boolean;
}

export interface ConstellationStar {
  x: number;
  y: number;
  name?: string;
  magnitude?: 1 | 2 | 3;
}

export interface ZodiacSignProfile {
  id: ZodiacSignId;
  name: string;
  latinName: string;
  symbol: string;
  dateRange: string;
  element: AstroElement;
  rulingPlanet: string;
  majorArcanaId: number;
  minorSuit: SuitType;
  recommendedSpreadId: SpreadId;
  shadowSigns: readonly [ZodiacSignId, ZodiacSignId];
  strengths: readonly [string, string];
  weaknesses: readonly [string, string];
  constellationSummary: string;
  archetypeNote: string;
  stars: ReadonlyArray<ConstellationStar>;
  edges: ReadonlyArray<readonly [number, number]>;
}

export interface DailyHoroscopeReading {
  sign: ZodiacSignProfile;
  cardId: number;
  focusLine: string;
  loveLine: string;
  workLine: string;
  affirmation: string;
  challengeWarning: string;
}

export interface LunarPhaseInfo {
  phaseName: string;
  illuminationPercent: number;
  lunarDay: number;
  phaseRatio: number;
  tarotAdvice: string;
  recommendedSpreadId: SpreadId;
}

export interface BirthArcanaProfile {
  personalityArcanaId: number;
  soulArcanaId: number;
  yearArcanaId: number;
  currentYear: number;
}
