import type { SpreadId, SuitType, TarotCard } from '../types/tarot';

export const CARD_BACK_IMAGE = `${import.meta.env.BASE_URL}src/assets/images/tarot_card_back_1796719911285.jpg`;
export const HERO_BANNER_IMAGE = `${import.meta.env.BASE_URL}src/assets/images/tarot_hero_banner_1796719912034.jpg`;
export const DAILY_EMBLEM_IMAGE = `${import.meta.env.BASE_URL}src/assets/images/tarot_daily_emblem_1796719912443.jpg`;
export const SPREADS_STILL_LIFE_IMAGE = `${import.meta.env.BASE_URL}src/assets/images/tarot_spreads_still_life_1796719912472.jpg`;
export const MAGIC_BALL_IMAGE = `${import.meta.env.BASE_URL}src/assets/images/reading_magic_ball_1796781970215.jpg`;
export const RITUAL_TIPS_IMAGE = `${import.meta.env.BASE_URL}src/assets/images/ritual_daily_tips_1796781972040.jpg`;
export const RITUAL_CANDLE_IMAGE = `${import.meta.env.BASE_URL}src/assets/images/ritual_candle_1796781971349.jpg`;
export const RITUAL_DO_DONTS_IMAGE = `${import.meta.env.BASE_URL}src/assets/images/ritual_do_donts_1796781971952.jpg`;

export const SPREAD_BACKDROP_IMAGES: Record<SpreadId, string> = {
  daily: `${import.meta.env.BASE_URL}src/assets/images/spread_bg_daily_1796780871460.jpg`,
  love: `${import.meta.env.BASE_URL}src/assets/images/spread_bg_love_1796780872379.jpg`,
  question: `${import.meta.env.BASE_URL}src/assets/images/spread_bg_question_1796780872254.jpg`,
  career: `${import.meta.env.BASE_URL}src/assets/images/spread_bg_career_1796780871774.jpg`,
  time: `${import.meta.env.BASE_URL}src/assets/images/spread_bg_time_1796780873123.jpg`,
  celtic: `${import.meta.env.BASE_URL}src/assets/images/spread_bg_celtic_1796780873528.jpg`,
};

const MAJOR_ARCANA_NAMES = [
  'The Fool',
  'The Magician',
  'The High Priestess',
  'The Empress',
  'The Emperor',
  'The Hierophant',
  'The Lovers',
  'The Chariot',
  'Strength',
  'The Hermit',
  'Wheel of Fortune',
  'Justice',
  'The Hanged Man',
  'Death',
  'Temperance',
  'The Devil',
  'The Tower',
  'The Star',
  'The Moon',
  'The Sun',
  'Judgement',
  'The World',
] as const;

const MAJOR_ARCANA_SLUGS = [
  'fool',
  'magician',
  'high-priestess',
  'empress',
  'emperor',
  'hierophant',
  'lovers',
  'chariot',
  'strength',
  'hermit',
  'wheel-of-fortune',
  'justice',
  'hanged-man',
  'death',
  'temperance',
  'devil',
  'tower',
  'star',
  'moon',
  'sun',
  'judgement',
  'world',
] as const;

const ROMAN_NUMERALS = [
  '0',
  'I',
  'II',
  'III',
  'IV',
  'V',
  'VI',
  'VII',
  'VIII',
  'IX',
  'X',
  'XI',
  'XII',
  'XIII',
  'XIV',
  'XV',
  'XVI',
  'XVII',
  'XVIII',
  'XIX',
  'XX',
  'XXI',
] as const;

const majorArcana: TarotCard[] = MAJOR_ARCANA_NAMES.map((name, index) => ({
  id: index,
  name,
  slug: MAJOR_ARCANA_SLUGS[index],
  romanNumeral: ROMAN_NUMERALS[index],
  arcana: 'major',
}));

const RANKS = [
  { name: 'Ace', slug: 'ace', numeral: 'I' },
  { name: 'Two', slug: 'two', numeral: 'II' },
  { name: 'Three', slug: 'three', numeral: 'III' },
  { name: 'Four', slug: 'four', numeral: 'IV' },
  { name: 'Five', slug: 'five', numeral: 'V' },
  { name: 'Six', slug: 'six', numeral: 'VI' },
  { name: 'Seven', slug: 'seven', numeral: 'VII' },
  { name: 'Eight', slug: 'eight', numeral: 'VIII' },
  { name: 'Nine', slug: 'nine', numeral: 'IX' },
  { name: 'Ten', slug: 'ten', numeral: 'X' },
  { name: 'Page', slug: 'page', numeral: 'P' },
  { name: 'Knight', slug: 'knight', numeral: 'Kn' },
  { name: 'Queen', slug: 'queen', numeral: 'Q' },
  { name: 'King', slug: 'king', numeral: 'K' },
] as const;

const SUITS: ReadonlyArray<{ name: string; slug: SuitType; label: string }> = [
  { name: 'Wands', slug: 'wands', label: 'Wands' },
  { name: 'Cups', slug: 'cups', label: 'Cups' },
  { name: 'Swords', slug: 'swords', label: 'Swords' },
  { name: 'Pentacles', slug: 'pentacles', label: 'Pentacles' },
];

const minorArcana: TarotCard[] = SUITS.flatMap((suit, suitIndex) =>
  RANKS.map((rank, rankIndex) => {
    const id = 22 + suitIndex * 14 + rankIndex;
    return {
      id,
      name: `${rank.name} ${suit.name}`,
      slug: `${suit.slug}-${rank.slug}`,
      romanNumeral: rank.numeral,
      arcana: 'minor',
      suit: suit.slug,
    };
  }),
);

export const tarotCards: readonly TarotCard[] = [...majorArcana, ...minorArcana];

const CARD_BY_ID = new Map<number, TarotCard>(tarotCards.map((card) => [card.id, card]));

export function getCardById(id: number): TarotCard | undefined {
  return CARD_BY_ID.get(id);
}

export const SUIT_LABELS: Record<SuitType, string> = {
  wands: 'Wands',
  cups: 'Cups',
  swords: 'Swords',
  pentacles: 'Pentacles',
};
