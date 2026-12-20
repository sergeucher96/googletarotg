import type {
  BirthArcanaProfile,
  DailyHoroscopeReading,
  LunarPhaseInfo,
  ZodiacSignId,
  ZodiacSignProfile,
} from '../types/tarot';
import { ritualTipsEn } from './locales/astrology.en';
import { doDontEn } from './locales/astrology.en';

export const ZODIAC_SIGNS: readonly ZodiacSignProfile[] = [
  {
    id: 'aries',
    name: 'Aries',
    latinName: 'Aries',
    symbol: '♈',
    dateRange: 'March 21 – April 19',
    element: 'Fire',
    rulingPlanet: 'Mars',
    majorArcanaId: 4,
    minorSuit: 'wands',
    recommendedSpreadId: 'career',
    shadowSigns: ['libra', 'cancer'],
    strengths: ['Determination', 'Directness'],
    weaknesses: ['Impulsiveness', 'Impatience'],
    constellationSummary:
      'A northern constellation led by the bright star Hamal — symbol of the pioneer, clear will, and decisive impulse.',
    archetypeNote:
      'The Emperor arcana gives Aries the ability to turn bold impulse into stable order and personal leadership.',
    stars: [
      { x: 18, y: 40, name: 'Hamal', magnitude: 1 },
      { x: 42, y: 38, name: 'Sheratan', magnitude: 2 },
      { x: 64, y: 46, name: 'Mesarthim', magnitude: 2 },
      { x: 82, y: 64, magnitude: 3 },
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
    ],
  },
  {
    id: 'taurus',
    name: 'Taurus',
    latinName: 'Taurus',
    symbol: '♉',
    dateRange: 'April 20 – May 20',
    element: 'Earth',
    rulingPlanet: 'Venus',
    majorArcanaId: 5,
    minorSuit: 'pentacles',
    recommendedSpreadId: 'career',
    shadowSigns: ['scorpio', 'aquarius'],
    strengths: ['Persuasiveness', 'Logic'],
    weaknesses: ['Stubbornness', 'Anxiety'],
    constellationSummary:
      'An ancient zodiac constellation with the orange giant Aldebaran and the Pleiades cluster — keeper of values and earthly support.',
    archetypeNote:
      'The Hierophant connects Taurus with deep wisdom, fidelity to principles, and calm creation.',
    stars: [
      { x: 20, y: 26, magnitude: 2 },
      { x: 38, y: 44, magnitude: 2 },
      { x: 52, y: 54, name: 'Aldebaran', magnitude: 1 },
      { x: 70, y: 42, magnitude: 2 },
      { x: 84, y: 24, name: 'El Nath', magnitude: 2 },
      { x: 36, y: 68, magnitude: 3 },
      { x: 20, y: 78, magnitude: 3 },
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [2, 5],
      [5, 6],
    ],
  },
  {
    id: 'gemini',
    name: 'Gemini',
    latinName: 'Gemini',
    symbol: '♊',
    dateRange: 'May 21 – June 20',
    element: 'Air',
    rulingPlanet: 'Mercury',
    majorArcanaId: 6,
    minorSuit: 'swords',
    recommendedSpreadId: 'question',
    shadowSigns: ['sagittarius', 'pisces'],
    strengths: ['Mental Flexibility', 'Charm'],
    weaknesses: ['Distractibility', 'Doubt'],
    constellationSummary:
      'Two parallel chains of stars crowned by Castor and Pollux — a celestial sign of dialogue, choice, and lively exchange of ideas.',
    archetypeNote:
      'The Lovers arcana reflects Gemini\'s ability to unite opposites and make a conscious choice with heart and mind.',
    stars: [
      { x: 32, y: 20, name: 'Castor', magnitude: 1 },
      { x: 64, y: 22, name: 'Pollux', magnitude: 1 },
      { x: 34, y: 46, magnitude: 2 },
      { x: 62, y: 48, magnitude: 2 },
      { x: 24, y: 76, magnitude: 2 },
      { x: 46, y: 76, magnitude: 3 },
      { x: 72, y: 78, magnitude: 2 },
    ],
    edges: [
      [0, 2],
      [1, 3],
      [2, 3],
      [2, 4],
      [2, 5],
      [3, 6],
    ],
  },
  {
    id: 'cancer',
    name: 'Cancer',
    latinName: 'Cancer',
    symbol: '♋',
    dateRange: 'June 21 – July 22',
    element: 'Water',
    rulingPlanet: 'Moon',
    majorArcanaId: 7,
    minorSuit: 'cups',
    recommendedSpreadId: 'love',
    shadowSigns: ['capricorn', 'aries'],
    strengths: ['Empathy', 'Resilience'],
    weaknesses: ['Touchiness', 'Withdrawal'],
    constellationSummary:
      'A quiet constellation with the Praesepe nebula at its center — symbol of inner protection, intuitive memory, and movement under the Moon\'s veil.',
    archetypeNote:
      'The Chariot shows Cancer\'s hidden strength: softness of feeling combined with incredible determination.',
    stars: [
      { x: 48, y: 20, magnitude: 2 },
      { x: 50, y: 46, name: 'Acubens', magnitude: 1 },
      { x: 52, y: 60, magnitude: 2 },
      { x: 28, y: 80, name: 'Asellus Australis', magnitude: 2 },
      { x: 74, y: 78, name: 'Al Tarf', magnitude: 1 },
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [2, 4],
    ],
  },
  {
    id: 'leo',
    name: 'Leo',
    latinName: 'Leo',
    symbol: '♌',
    dateRange: 'July 23 – August 22',
    element: 'Fire',
    rulingPlanet: 'Sun',
    majorArcanaId: 8,
    minorSuit: 'wands',
    recommendedSpreadId: 'time',
    shadowSigns: ['aquarius', 'scorpio'],
    strengths: ['Generosity', 'Charisma'],
    weaknesses: ['Pride', 'Dramatization'],
    constellationSummary:
      'The Sickle and Triangle of the constellation headed by the royal star Regulus and Denebola — image of dignity, warmth, and generosity.',
    archetypeNote:
      'The Strength arcana reveals Leo\'s true nature: not pressure, but calm confidence and nobility of spirit.',
    stars: [
      { x: 26, y: 30, magnitude: 2 },
      { x: 36, y: 22, magnitude: 2 },
      { x: 44, y: 34, name: 'Algieba', magnitude: 1 },
      { x: 34, y: 52, magnitude: 2 },
      { x: 42, y: 74, name: 'Regulus', magnitude: 1 },
      { x: 68, y: 56, magnitude: 2 },
      { x: 84, y: 62, name: 'Denebola', magnitude: 1 },
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [2, 5],
      [5, 6],
      [4, 6],
    ],
  },
  {
    id: 'virgo',
    name: 'Virgo',
    latinName: 'Virgo',
    symbol: '♍',
    dateRange: 'August 23 – September 22',
    element: 'Earth',
    rulingPlanet: 'Mercury',
    majorArcanaId: 9,
    minorSuit: 'pentacles',
    recommendedSpreadId: 'question',
    shadowSigns: ['pisces', 'gemini'],
    strengths: ['Precision', 'Observation'],
    weaknesses: ['Perfectionism', 'Self-criticism'],
    constellationSummary:
      'One of the largest constellations in the sky with the white-blue star Spica — sign of clarity, discrimination of details, and quiet craftsmanship.',
    archetypeNote:
      'The Hermit symbolizes Virgo\'s ability to see the essence of things without fuss and illuminate the path with precise knowledge.',
    stars: [
      { x: 20, y: 34, magnitude: 2 },
      { x: 42, y: 40, name: 'Porrima', magnitude: 2 },
      { x: 56, y: 26, name: 'Vindemiatrix', magnitude: 2 },
      { x: 62, y: 54, magnitude: 2 },
      { x: 54, y: 80, name: 'Spica', magnitude: 1 },
      { x: 82, y: 66, magnitude: 3 },
    ],
    edges: [
      [0, 1],
      [1, 2],
      [1, 3],
      [3, 4],
      [3, 5],
    ],
  },
  {
    id: 'libra',
    name: 'Libra',
    latinName: 'Libra',
    symbol: '♎',
    dateRange: 'September 23 – October 22',
    element: 'Air',
    rulingPlanet: 'Venus',
    majorArcanaId: 11,
    minorSuit: 'swords',
    recommendedSpreadId: 'love',
    shadowSigns: ['aries', 'capricorn'],
    strengths: ['Diplomacy', 'Taste for Balance'],
    weaknesses: ['Indecisiveness', 'Dependence on Evaluation'],
    constellationSummary:
      'A quadrilateral of stars with Zubenelgenubi and Zubeneschamali — the only inanimate constellation of the Zodiac, the standard of equilibrium.',
    archetypeNote:
      'The Justice arcana reflects Libra\'s gift of weighing motives, restoring harmony, and acting honestly.',
    stars: [
      { x: 50, y: 22, name: 'Zubeneschamali', magnitude: 1 },
      { x: 24, y: 48, name: 'Zubenelgenubi', magnitude: 1 },
      { x: 74, y: 46, magnitude: 2 },
      { x: 34, y: 80, magnitude: 3 },
      { x: 68, y: 80, magnitude: 2 },
    ],
    edges: [
      [0, 1],
      [0, 2],
      [1, 2],
      [1, 3],
      [2, 4],
    ],
  },
  {
    id: 'scorpio',
    name: 'Scorpio',
    latinName: 'Scorpius',
    symbol: '♏',
    dateRange: 'October 23 – November 21',
    element: 'Water',
    rulingPlanet: 'Pluto',
    majorArcanaId: 13,
    minorSuit: 'cups',
    recommendedSpreadId: 'celtic',
    shadowSigns: ['taurus', 'leo'],
    strengths: ['Perceptiveness', 'Depth'],
    weaknesses: ['Suspicion', 'Secretiveness'],
    constellationSummary:
      'An expressive arc of stars with the supergiant Antares at its heart — constellation of deep transformations, honesty, and renewal.',
    archetypeNote:
      'The Death arcana in union with Scorpio means not an end, but a bold shedding of what has outlived itself for the sake of true power.',
    stars: [
      { x: 22, y: 26, magnitude: 2 },
      { x: 28, y: 42, magnitude: 2 },
      { x: 42, y: 42, name: 'Antares', magnitude: 1 },
      { x: 54, y: 54, magnitude: 2 },
      { x: 64, y: 74, magnitude: 2 },
      { x: 78, y: 78, name: 'Shaula', magnitude: 1 },
      { x: 84, y: 66, magnitude: 2 },
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [4, 5],
      [5, 6],
    ],
  },
  {
    id: 'sagittarius',
    name: 'Sagittarius',
    latinName: 'Sagittarius',
    symbol: '♐',
    dateRange: 'November 22 – December 21',
    element: 'Fire',
    rulingPlanet: 'Jupiter',
    majorArcanaId: 14,
    minorSuit: 'wands',
    recommendedSpreadId: 'time',
    shadowSigns: ['gemini', 'virgo'],
    strengths: ['Breadth of Vision', 'Optimism'],
    weaknesses: ['Hastiness', 'Directness'],
    constellationSummary:
      'A constellation against the backdrop of the Milky Way center with the Teapot asterism and the star Kaus Australis — aspiration beyond the horizon.',
    archetypeNote:
      'Temperance unites Sagittarius\'s fire with the alchemy of meaning: the ability to aim far while maintaining inner balance.',
    stars: [
      { x: 52, y: 24, name: 'Nunki', magnitude: 1 },
      { x: 34, y: 42, magnitude: 2 },
      { x: 68, y: 44, magnitude: 2 },
      { x: 26, y: 72, magnitude: 2 },
      { x: 50, y: 76, name: 'Kaus Australis', magnitude: 1 },
      { x: 76, y: 70, magnitude: 2 },
    ],
    edges: [
      [0, 1],
      [0, 2],
      [1, 2],
      [1, 3],
      [3, 4],
      [4, 5],
      [2, 5],
    ],
  },
  {
    id: 'capricorn',
    name: 'Capricorn',
    latinName: 'Capricornus',
    symbol: '♑',
    dateRange: 'December 22 – January 19',
    element: 'Earth',
    rulingPlanet: 'Saturn',
    majorArcanaId: 15,
    minorSuit: 'pentacles',
    recommendedSpreadId: 'career',
    shadowSigns: ['cancer', 'libra'],
    strengths: ['Endurance', 'Strategy'],
    weaknesses: ['Harshness', 'Workaholism'],
    constellationSummary:
      'A large celestial triangle with the stars Deneb Algedi and Dabih — symbol of ambition, endurance, and ascent to the summit.',
    archetypeNote:
      'In classical Tarot, Arcanum XV teaches Capricorn to recognize their true ambitions and free themselves from unnecessary shackles.',
    stars: [
      { x: 20, y: 34, name: 'Deneb Algedi', magnitude: 2 },
      { x: 48, y: 46, magnitude: 3 },
      { x: 80, y: 30, name: 'Deneb Algedi', magnitude: 1 },
      { x: 66, y: 66, magnitude: 2 },
      { x: 48, y: 80, magnitude: 2 },
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [4, 0],
    ],
  },
  {
    id: 'aquarius',
    name: 'Aquarius',
    latinName: 'Aquarius',
    symbol: '♒',
    dateRange: 'January 20 – February 18',
    element: 'Air',
    rulingPlanet: 'Uranus',
    majorArcanaId: 17,
    minorSuit: 'swords',
    recommendedSpreadId: 'time',
    shadowSigns: ['leo', 'taurus'],
    strengths: ['Originality', 'Independence'],
    weaknesses: ['Detachment', 'Lost in Thought'],
    constellationSummary:
      'A spacious constellation with the stars Sadalsuud and Sadalmelik — a celestial vessel pouring a pure stream of renewal.',
    archetypeNote:
      'The Star arcana grants Aquarius inspiration, clarity of the future, and faith in their own unconventional path.',
    stars: [
      { x: 26, y: 32, name: 'Sadalmelik', magnitude: 1 },
      { x: 48, y: 26, name: 'Sadalsuud', magnitude: 1 },
      { x: 56, y: 48, magnitude: 2 },
      { x: 40, y: 66, magnitude: 2 },
      { x: 74, y: 62, name: 'Skat', magnitude: 2 },
      { x: 64, y: 84, magnitude: 3 },
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [2, 4],
      [4, 5],
    ],
  },
  {
    id: 'pisces',
    name: 'Pisces',
    latinName: 'Pisces',
    symbol: '♓',
    dateRange: 'February 19 – March 20',
    element: 'Water',
    rulingPlanet: 'Neptune',
    majorArcanaId: 18,
    minorSuit: 'cups',
    recommendedSpreadId: 'love',
    shadowSigns: ['virgo', 'sagittarius'],
    strengths: ['Intuition', 'Subtlety'],
    weaknesses: ['Illusions', 'Dispersion'],
    constellationSummary:
      'Two threads of stars connected by the knot Alrescha — sign of deep imagination, dreams, and subtle perception of the world.',
    archetypeNote:
      'The Moon arcana helps Pisces trust subtle intuition and distinguish truth behind the veil of images.',
    stars: [
      { x: 22, y: 28, magnitude: 2 },
      { x: 34, y: 44, magnitude: 2 },
      { x: 50, y: 66, name: 'Alrescha', magnitude: 1 },
      { x: 68, y: 54, magnitude: 2 },
      { x: 80, y: 34, magnitude: 2 },
      { x: 76, y: 22, magnitude: 3 },
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [4, 5],
    ],
  },
];

const ZODIAC_MAP = new Map<ZodiacSignId, ZodiacSignProfile>(
  ZODIAC_SIGNS.map((sign) => [sign.id, sign]),
);

export function getZodiacSignById(id: ZodiacSignId): ZodiacSignProfile {
  return ZODIAC_MAP.get(id) ?? ZODIAC_SIGNS[0];
}

export function getZodiacSignByDate(isoDate: string): ZodiacSignId {
  const parts = isoDate.split('-');
  if (parts.length !== 3) return 'aries';
  const month = Number(parts[1]);
  const day = Number(parts[2]);

  if ((month === 3 && day >= 21) || (month === 4 && day <= 19)) return 'aries';
  if ((month === 4 && day >= 20) || (month === 5 && day <= 20)) return 'taurus';
  if ((month === 5 && day >= 21) || (month === 6 && day <= 20)) return 'gemini';
  if ((month === 6 && day >= 21) || (month === 7 && day <= 22)) return 'cancer';
  if ((month === 7 && day >= 23) || (month === 8 && day <= 22)) return 'leo';
  if ((month === 8 && day >= 23) || (month === 9 && day <= 22)) return 'virgo';
  if ((month === 9 && day >= 23) || (month === 10 && day <= 22)) return 'libra';
  if ((month === 10 && day >= 23) || (month === 11 && day <= 21)) return 'scorpio';
  if ((month === 11 && day >= 22) || (month === 12 && day <= 21)) return 'sagittarius';
  if ((month === 12 && day >= 22) || (month === 1 && day <= 19)) return 'capricorn';
  if ((month === 1 && day >= 20) || (month === 2 && day <= 18)) return 'aquarius';
  return 'pisces';
}

const DAILY_FOCUS_POOL: readonly string[] = [
  'Today it is better to rely on a calm rhythm and not force events — an important sign will appear in the details.',
  'The day is favorable for an honest conversation with yourself and setting priorities without unnecessary noise.',
  'A good moment to complete a postponed matter and free up space for a new cycle.',
  'Your intuition today is more accurate than any calculations — trust the first clear impulse.',
  'A good day to strengthen your foundation: small but consistent steps will bring noticeable results.',
  'Do not rush to make a final decision in the heat of the moment — look at the situation from the height of several weeks.',
  'Attention to detail will help you see a hidden opportunity where the path previously seemed closed.',
  'The energy of the day supports a creative approach and going beyond the usual scenario.',
] as const;

const DAILY_LOVE_POOL: readonly string[] = [
  'In relationships, warm presence and sincere interest without unspoken words are valued.',
  'Take a step forward through a gentle question — a partner or loved one is now open to dialogue.',
  'Allow yourself a little more spontaneity: a joint walk or a sign of attention will remove the accumulated distance.',
  'A good day to listen to your own boundaries and carefully mark what is important to you.',
  'Old memories or a random message can remind you of an unfinished emotional topic.',
  'Calm honesty today brings people closer than beautiful but vague promises.',
] as const;

const DAILY_WORK_POOL: readonly string[] = [
  'Focus on one key task instead of scattering across dozens of small matters.',
  'Negotiations and correspondence will be more productive if you formulate a clear goal in advance.',
  'A practical review of plans and resources will help avoid unnecessary energy expenditure.',
  'Do not be afraid to offer a non-standard solution — a fresh look will be noticed.',
  'A suitable time for putting documents, budget and work agreements in order.',
  'Cooperation with a person of another element will give an unexpectedly strong result.',
] as const;

const DAILY_AFFIRMATION_POOL: readonly string[] = [
  'I see the main thing beyond the fuss and choose a clear step.',
  'My calmness sets the right rhythm for today.',
  'I trust my experience and remain open to new answers.',
  'I have enough support within me to go through any changes.',
  'I act in time, carefully and in agreement with myself.',
  'Every choice today leads me to greater inner clarity.',
] as const;

const DAILY_CHALLENGE_POOL: readonly string[] = [
  'Tests of patience may lie ahead — keep focus on the main thing.',
  'Do not take someone else\'s haste personally and maintain a calm pace.',
  'Avoid harsh words in the first half of the day — clarity will come closer to evening.',
  'Better to clarify the details once than to redo from scratch later.',
  'Listen to fatigue signals and switch attention in time.',
  'A hidden detail will reveal itself if you do not push events by force.',
] as const;

function getDayOfYear(date: Date): number {
  const start = new Date(date.getFullYear(), 0, 0);
  const diff = date.getTime() - start.getTime();
  return Math.floor(diff / (1000 * 60 * 60 * 24));
}

export function getDailyHoroscope(
  signId: ZodiacSignId,
  now = new Date(),
  focusPool?: readonly string[],
  lovePool?: readonly string[],
  workPool?: readonly string[],
  affirmationPool?: readonly string[],
  challengePool?: readonly string[],
): DailyHoroscopeReading {
  const sign = getZodiacSignById(signId);
  const signIdx = ZODIAC_SIGNS.findIndex((item) => item.id === sign.id);
  const daySeed = getDayOfYear(now) + now.getFullYear() * 13;

  const fPool = focusPool ?? DAILY_FOCUS_POOL;
  const lPool = lovePool ?? DAILY_LOVE_POOL;
  const wPool = workPool ?? DAILY_WORK_POOL;
  const aPool = affirmationPool ?? DAILY_AFFIRMATION_POOL;
  const cPool = challengePool ?? DAILY_CHALLENGE_POOL;

  const focusLine = fPool[(daySeed + signIdx * 3) % fPool.length];
  const loveLine = lPool[(daySeed + signIdx * 5) % lPool.length];
  const workLine = wPool[(daySeed + signIdx * 7) % wPool.length];
  const affirmation = aPool[(daySeed + signIdx * 2) % aPool.length];
  const challengeWarning = cPool[(daySeed + signIdx * 4) % cPool.length];

  // Rotate card resonance slightly across zodiac sign's Major Arcana or suit cards
  const suitBaseId =
    sign.minorSuit === 'wands'
      ? 22
      : sign.minorSuit === 'cups'
        ? 36
        : sign.minorSuit === 'swords'
          ? 50
          : 64;
  const useMajor = (daySeed + signIdx) % 3 === 0;
  const cardId = useMajor ? sign.majorArcanaId : suitBaseId + ((daySeed + signIdx) % 14);

  return {
    sign,
    cardId,
    focusLine,
    loveLine,
    workLine,
    affirmation,
    challengeWarning,
  };
}

export interface DailyRitualGuidance {
  tipTitle: string;
  tipBody: string;
  ritualTitle: string;
  ritualSteps: readonly [string, string, string];
  doList: readonly [string, string, string];
  dontList: readonly [string, string, string];
}

export function getDailyRitualGuidance(
  signId: ZodiacSignId,
  lunar: LunarPhaseInfo,
  now = new Date(),
  tipsByElement?: Record<string, { tipTitle: string; tipBody: string }>,
  doOptions?: readonly string[],
  dontOptions?: readonly string[],
): DailyRitualGuidance {
  const sign = getZodiacSignById(signId);
  const daySeed = getDayOfYear(now) + ZODIAC_SIGNS.findIndex((s) => s.id === signId);

  const tips = tipsByElement ?? ritualTipsEn;
  const tip = tips[sign.element.toLowerCase() as 'fire' | 'earth' | 'air' | 'water'];

  const doListSource = doOptions ?? doDontEn.do;
  const dontListSource = dontOptions ?? doDontEn.dont;

  return {
    tipTitle: tip.tipTitle,
    tipBody: tip.tipBody,
    ritualTitle: `Practice for lunar day ${lunar.lunarDay} (${lunar.phaseName})`,
    ritualSteps: [
      'Light a candle or pour warm tea and put your phone away for 5 minutes.',
      `Take three slow breaths and mentally name the day's focus for the sign ${sign.name}.`,
      'Write down one honest thought in a note or draw the daily card for confirmation.',
    ],
    doList: [
      doListSource[daySeed % doListSource.length],
      doListSource[(daySeed + 1) % doListSource.length],
      doListSource[(daySeed + 3) % doListSource.length],
    ],
    dontList: [
      dontListSource[daySeed % dontListSource.length],
      dontListSource[(daySeed + 2) % dontListSource.length],
      dontListSource[(daySeed + 4) % dontListSource.length],
    ],
  };
}

export interface MagicBallPrediction {
  tone: 'yes' | 'neutral' | 'wait';
  headline: string;
  detail: string;
}

export const MAGIC_BALL_ANSWERS: readonly MagicBallPrediction[] = [
  {
    tone: 'yes',
    headline: 'Signs are lining up in your favor',
    detail: 'If you already feel inner agreement — take the first step without unnecessary doubts.',
  },
  {
    tone: 'yes',
    headline: 'Yes, the path is open',
    detail: 'Support will come through an unexpected conversation or a detail you have not relied on before.',
  },
  {
    tone: 'yes',
    headline: 'Boldly choose to move forward',
    detail: 'Now is a good moment to show initiative and clearly state your position.',
  },
  {
    tone: 'neutral',
    headline: 'The answer depends on your sincerity',
    detail: 'Remove the attempt to please or guess others\' expectations — then the right option will become obvious.',
  },
  {
    tone: 'neutral',
    headline: 'Take a closer look at the details for another day',
    detail: 'The situation is being restructured: soon a new fact will appear that will simplify the choice.',
  },
  {
    tone: 'wait',
    headline: 'Do not rush events now',
    detail: 'A pause will protect you from unnecessary expenditures of strength. Return to this question after a peaceful sleep.',
  },
  {
    tone: 'wait',
    headline: 'Time to rethink the formulation',
    detail: 'Perhaps behind this question hides another, more important desire for you.',
  },
  {
    tone: 'yes',
    headline: 'The chance is higher than it seems',
    detail: 'Trust your experience and do not underestimate your own skills — support is already in your hands.',
  },
];

export function getLunarPhaseInfo(now = new Date(), phases?: readonly { maxRatio: number; phaseName: string; tarotAdvice: string }[]): LunarPhaseInfo {
  // Known astronomical new moon epoch: Jan 11 2024 11:57 UTC
  const synodicMonth = 29.53058867;
  const knownNewMoonMs = Date.UTC(2024, 0, 11, 11, 57, 0);
  const daysSince = (now.getTime() - knownNewMoonMs) / (1000 * 60 * 60 * 24);
  const cyclePos = ((daysSince % synodicMonth) + synodicMonth) % synodicMonth;
  const phaseRatio = cyclePos / synodicMonth;
  const lunarDay = Math.min(30, Math.max(1, Math.floor(cyclePos) + 1));
  const illuminationPercent = Math.round(((1 - Math.cos(phaseRatio * Math.PI * 2)) / 2) * 100);

  const localized = phases ? phases.find((p) => phaseRatio < p.maxRatio) ?? phases[phases.length - 1] : null;

  if (phaseRatio < 0.04 || phaseRatio >= 0.96) {
    return {
      phaseName: localized?.phaseName ?? 'New Moon',
      illuminationPercent,
      lunarDay,
      phaseRatio,
      tarotAdvice: localized?.tarotAdvice ?? 'A point of silence and intention. It is best to ask one clear question about a new stage and not rush actions.',
      recommendedSpreadId: 'question',
    };
  }
  if (phaseRatio < 0.22) {
    return {
      phaseName: localized?.phaseName ?? 'Waxing Crescent',
      illuminationPercent,
      lunarDay,
      phaseRatio,
      tarotAdvice: localized?.tarotAdvice ?? 'Time for first steps and gaining momentum. Cards well show resources and growth points.',
      recommendedSpreadId: 'career',
    };
  }
  if (phaseRatio < 0.28) {
    return {
      phaseName: localized?.phaseName ?? 'First Quarter',
      illuminationPercent,
      lunarDay,
      phaseRatio,
      tarotAdvice: localized?.tarotAdvice ?? 'A phase of testing decisions for strength. Do a spread on choosing a path or overcoming obstacles.',
      recommendedSpreadId: 'time',
    };
  }
  if (phaseRatio < 0.46) {
    return {
      phaseName: localized?.phaseName ?? 'Waxing Moon',
      illuminationPercent,
      lunarDay,
      phaseRatio,
      tarotAdvice: localized?.tarotAdvice ?? 'Energy increases: favorable for spreads on relationship development, finances and active projects.',
      recommendedSpreadId: 'love',
    };
  }
  if (phaseRatio < 0.54) {
    return {
      phaseName: localized?.phaseName ?? 'Full Moon',
      illuminationPercent,
      lunarDay,
      phaseRatio,
      tarotAdvice: localized?.tarotAdvice ?? 'Peak of clarity and emotions. The hidden comes to the surface — the best time for a deep Celtic Cross.',
      recommendedSpreadId: 'celtic',
    };
  }
  if (phaseRatio < 0.72) {
    return {
      phaseName: localized?.phaseName ?? 'Waning Moon',
      illuminationPercent,
      lunarDay,
      phaseRatio,
      tarotAdvice: localized?.tarotAdvice ?? 'Time to reflect on experience and gently let go of the unnecessary. The daily card will help separate the important from the fuss.',
      recommendedSpreadId: 'daily',
    };
  }
  if (phaseRatio < 0.78) {
    return {
      phaseName: localized?.phaseName ?? 'Last Quarter',
      illuminationPercent,
      lunarDay,
      phaseRatio,
      tarotAdvice: localized?.tarotAdvice ?? 'Time to sum up the cycle and clarify unspoken questions in matters or relationships.',
      recommendedSpreadId: 'question',
    };
  }
  return {
    phaseName: localized?.phaseName ?? 'Old Moon',
    illuminationPercent,
    lunarDay,
    phaseRatio,
    tarotAdvice: localized?.tarotAdvice ?? 'Completion of the lunar cycle: conserve your strength, finish what has been started and observe signs without haste.',
    recommendedSpreadId: 'daily',
  };
}

function reduceToArcanaId(value: number): number {
  let n = Math.abs(Math.floor(value));
  while (n > 22) {
    n -= 22;
  }
  return n === 22 || n === 0 ? 0 : n;
}

function sumDigits(text: string): number {
  let sum = 0;
  for (const ch of text) {
    const d = Number(ch);
    if (!Number.isNaN(d)) sum += d;
  }
  return sum;
}

export function formatIsoToRussianDate(isoDate: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate.trim());
  if (!match) return '';
  return `${match[3]}.${match[2]}.${match[1]}`;
}

export function parseRussianBirthDateToIso(input: string): string | null {
  const match = /^(\d{2})\.(\d{2})\.(\d{4})$/.exec(input.trim());
  if (!match) return null;

  const day = Number(match[1]);
  const month = Number(match[2]);
  const year = Number(match[3]);
  const maxYear = new Date().getFullYear();

  if (year < 1920 || year > maxYear || month < 1 || month > 12 || day < 1 || day > 31) {
    return null;
  }

  const probe = new Date(year, month - 1, day);
  if (
    probe.getFullYear() !== year ||
    probe.getMonth() !== month - 1 ||
    probe.getDate() !== day
  ) {
    return null;
  }

  if (probe.getTime() > Date.now()) {
    return null;
  }

  return `${match[3]}-${match[2]}-${match[1]}`;
}

export function calculateBirthArcana(
  birthDateIso: string,
  currentYear = new Date().getFullYear(),
): BirthArcanaProfile | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(birthDateIso.trim());
  if (!match) return null;

  const yearStr = match[1];
  const monthStr = match[2];
  const dayStr = match[3];
  const dayNum = Number(dayStr);
  const monthNum = Number(monthStr);
  const yearNum = Number(yearStr);

  if (dayNum < 1 || dayNum > 31 || monthNum < 1 || monthNum > 12 || yearNum < 1900) {
    return null;
  }

  const probe = new Date(yearNum, monthNum - 1, dayNum);
  if (
    probe.getFullYear() !== yearNum ||
    probe.getMonth() !== monthNum - 1 ||
    probe.getDate() !== dayNum
  ) {
    return null;
  }

  const personalityArcanaId = reduceToArcanaId(dayNum);
  const soulArcanaId = reduceToArcanaId(sumDigits(`${dayStr}${monthStr}${yearStr}`));
  const yearArcanaId = reduceToArcanaId(sumDigits(`${dayStr}${monthStr}${currentYear}`));

  return {
    personalityArcanaId,
    soulArcanaId,
    yearArcanaId,
    currentYear,
  };
}
