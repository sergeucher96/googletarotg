import type {
  BirthArcanaProfile,
  DailyHoroscopeReading,
  LunarPhaseInfo,
  ZodiacSignId,
  ZodiacSignProfile,
} from '../types/tarot';

export const ZODIAC_SIGNS: readonly ZodiacSignProfile[] = [
  {
    id: 'aries',
    name: 'Овен',
    latinName: 'Aries',
    symbol: '♈',
    dateRange: '21 марта — 19 апреля',
    element: 'Огонь',
    rulingPlanet: 'Марс',
    majorArcanaId: 4, // Император
    minorSuit: 'wands',
    recommendedSpreadId: 'career',
    shadowSigns: ['libra', 'cancer'],
    strengths: ['Решительность', 'Прямота'],
    weaknesses: ['Импульсивность', 'Нетерпение'],
    constellationSummary:
      'Созвездие северного неба во главе с яркой звездой Хамаль — символ первопроходца, ясной воли и решительного импульса.',
    archetypeNote:
      'Аркан Император даёт Овну умение превращать смелый порыв в устойчивый порядок и личное лидерство.',
    stars: [
      { x: 18, y: 40, name: 'Хамаль', magnitude: 1 },
      { x: 42, y: 38, name: 'Шератан', magnitude: 2 },
      { x: 64, y: 46, name: 'Мезартим', magnitude: 2 },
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
    name: 'Телец',
    latinName: 'Taurus',
    symbol: '♉',
    dateRange: '20 апреля — 20 мая',
    element: 'Земля',
    rulingPlanet: 'Венера',
    majorArcanaId: 5, // Иерофант
    minorSuit: 'pentacles',
    recommendedSpreadId: 'career',
    shadowSigns: ['scorpio', 'aquarius'],
    strengths: ['Убедительность', 'Логика'],
    weaknesses: ['Упрямство', 'Тревожность'],
    constellationSummary:
      'Древнее зодиакальное созвездие с оранжевым гигантом Альдебаран и скоплением Плеяд — хранитель ценностей и земной опоры.',
    archetypeNote:
      'Иерофант связывает Тельца с глубокой мудростью, верностью принципам и спокойным созиданием.',
    stars: [
      { x: 20, y: 26, magnitude: 2 },
      { x: 38, y: 44, magnitude: 2 },
      { x: 52, y: 54, name: 'Альдебаран', magnitude: 1 },
      { x: 70, y: 42, magnitude: 2 },
      { x: 84, y: 24, name: 'Эль-Нат', magnitude: 2 },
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
    name: 'Близнецы',
    latinName: 'Gemini',
    symbol: '♊',
    dateRange: '21 мая — 20 июня',
    element: 'Воздух',
    rulingPlanet: 'Меркурий',
    majorArcanaId: 6, // Влюблённые
    minorSuit: 'swords',
    recommendedSpreadId: 'question',
    shadowSigns: ['sagittarius', 'pisces'],
    strengths: ['Гибкость ума', 'Обаяние'],
    weaknesses: ['Рассеянность', 'Сомнения'],
    constellationSummary:
      'Две параллельные цепи звёзд, увенчанные Кастором и Поллуксом — небесный знак диалога, выбора и живого обмена идеями.',
    archetypeNote:
      'Аркан Влюблённые отражает умение Близнецов соединять противоположности и делать осознанный выбор сердцем и умом.',
    stars: [
      { x: 32, y: 20, name: 'Кастор', magnitude: 1 },
      { x: 64, y: 22, name: 'Поллукс', magnitude: 1 },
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
    name: 'Рак',
    latinName: 'Cancer',
    symbol: '♋',
    dateRange: '21 июня — 22 июля',
    element: 'Вода',
    rulingPlanet: 'Луна',
    majorArcanaId: 7, // Колесница
    minorSuit: 'cups',
    recommendedSpreadId: 'love',
    shadowSigns: ['capricorn', 'aries'],
    strengths: ['Эмпатия', 'Стойкость'],
    weaknesses: ['Обидчивость', 'Замкнутость'],
    constellationSummary:
      'Тихое созвездие с туманностью Ясли в центре — символ внутренней защиты, интуитивной памяти и движения под покровом Луны.',
    archetypeNote:
      'Колесница показывает скрытую силу Рака: мягкость чувств сочетается здесь с невероятной целеустремлённостью.',
    stars: [
      { x: 48, y: 20, magnitude: 2 },
      { x: 50, y: 46, name: 'Азеллюс', magnitude: 1 },
      { x: 52, y: 60, magnitude: 2 },
      { x: 28, y: 80, name: 'Акубенс', magnitude: 2 },
      { x: 74, y: 78, name: 'Альтарф', magnitude: 1 },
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
    name: 'Лев',
    latinName: 'Leo',
    symbol: '♌',
    dateRange: '23 июля — 22 августа',
    element: 'Огонь',
    rulingPlanet: 'Солнце',
    majorArcanaId: 8, // Сила
    minorSuit: 'wands',
    recommendedSpreadId: 'time',
    shadowSigns: ['aquarius', 'scorpio'],
    strengths: ['Великодушие', 'Харизма'],
    weaknesses: ['Гордость', 'Драматизация'],
    constellationSummary:
      'Серп и треугольник созвездия во главе с королевской звездой Регул и Денеболой — образ достоинства, тепла и великодушия.',
    archetypeNote:
      'Аркан Сила раскрывает истинную природу Льва: не давление, а спокойная уверенность и благородство духа.',
    stars: [
      { x: 26, y: 30, magnitude: 2 },
      { x: 36, y: 22, magnitude: 2 },
      { x: 44, y: 34, name: 'Альгиеба', magnitude: 1 },
      { x: 34, y: 52, magnitude: 2 },
      { x: 42, y: 74, name: 'Регул', magnitude: 1 },
      { x: 68, y: 56, magnitude: 2 },
      { x: 84, y: 62, name: 'Денебола', magnitude: 1 },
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
    name: 'Дева',
    latinName: 'Virgo',
    symbol: '♍',
    dateRange: '23 августа — 22 сентября',
    element: 'Земля',
    rulingPlanet: 'Меркурий',
    majorArcanaId: 9, // Отшельник
    minorSuit: 'pentacles',
    recommendedSpreadId: 'question',
    shadowSigns: ['pisces', 'gemini'],
    strengths: ['Точность', 'Наблюдательность'],
    weaknesses: ['Перфекционизм', 'Самокритика'],
    constellationSummary:
      'Одно из крупнейших созвездий неба с бело-голубой звездой Спика — знак ясности, различения деталей и тихого мастерства.',
    archetypeNote:
      'Отшельник символизирует способность Девы видеть суть вещей без суеты и освещать путь точным знанием.',
    stars: [
      { x: 20, y: 34, magnitude: 2 },
      { x: 42, y: 40, name: 'Поррима', magnitude: 2 },
      { x: 56, y: 26, name: 'Виндемиатрикс', magnitude: 2 },
      { x: 62, y: 54, magnitude: 2 },
      { x: 54, y: 80, name: 'Спика', magnitude: 1 },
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
    name: 'Весы',
    latinName: 'Libra',
    symbol: '♎',
    dateRange: '23 сентября — 22 октября',
    element: 'Воздух',
    rulingPlanet: 'Венера',
    majorArcanaId: 11, // Справедливость
    minorSuit: 'swords',
    recommendedSpreadId: 'love',
    shadowSigns: ['aries', 'capricorn'],
    strengths: ['Дипломатия', 'Вкус к балансу'],
    weaknesses: ['Нерешительность', 'Зависимость от оценки'],
    constellationSummary:
      'Четырёхугольник звёзд с Зубен эль Генуби и Зубен эль Шемали — единственное неживое созвездие Зодиака, эталон равновесия.',
    archetypeNote:
      'Аркан Справедливость отражает дар Весов взвешивать мотивы, восстанавливать гармонию и действовать честно.',
    stars: [
      { x: 50, y: 22, name: 'Зубен эль Шемали', magnitude: 1 },
      { x: 24, y: 48, name: 'Зубен эль Генуби', magnitude: 1 },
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
    name: 'Скорпион',
    latinName: 'Scorpius',
    symbol: '♏',
    dateRange: '23 октября — 21 ноября',
    element: 'Вода',
    rulingPlanet: 'Плутон',
    majorArcanaId: 13, // Смерть
    minorSuit: 'cups',
    recommendedSpreadId: 'celtic',
    shadowSigns: ['taurus', 'leo'],
    strengths: ['Проницательность', 'Глубина'],
    weaknesses: ['Подозрительность', 'Скрытность'],
    constellationSummary:
      'Выразительная дуга звёзд со сверхгигантом Антарес в сердце — созвездие глубоких трансформаций, честности и обновления.',
    archetypeNote:
      'Аркан Смерть в союзе со Скорпионом означает не конец, а смелое сбрасывание отжившего ради подлинной силы.',
    stars: [
      { x: 22, y: 26, magnitude: 2 },
      { x: 28, y: 42, magnitude: 2 },
      { x: 42, y: 42, name: 'Антарес', magnitude: 1 },
      { x: 54, y: 54, magnitude: 2 },
      { x: 64, y: 74, magnitude: 2 },
      { x: 78, y: 78, name: 'Шаула', magnitude: 1 },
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
    name: 'Стрелец',
    latinName: 'Sagittarius',
    symbol: '♐',
    dateRange: '22 ноября — 21 декабря',
    element: 'Огонь',
    rulingPlanet: 'Юпитер',
    majorArcanaId: 14, // Умеренность
    minorSuit: 'wands',
    recommendedSpreadId: 'time',
    shadowSigns: ['gemini', 'virgo'],
    strengths: ['Широта взгляда', 'Оптимизм'],
    weaknesses: ['Поспешность', 'Прямолинейность'],
    constellationSummary:
      'Созвездие на фоне центра Млечного Пути с астеризмом «Чайник» и звездой Каус Аустралис — устремлённость за горизонт.',
    archetypeNote:
      'Умеренность соединяет огонь Стрельца с алхимией смысла: умение целиться далеко, сохраняя внутренний баланс.',
    stars: [
      { x: 52, y: 24, name: 'Нунки', magnitude: 1 },
      { x: 34, y: 42, magnitude: 2 },
      { x: 68, y: 44, magnitude: 2 },
      { x: 26, y: 72, magnitude: 2 },
      { x: 50, y: 76, name: 'Каус Аустралис', magnitude: 1 },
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
    name: 'Козерог',
    latinName: 'Capricornus',
    symbol: '♑',
    dateRange: '22 декабря — 19 января',
    element: 'Земля',
    rulingPlanet: 'Сатурн',
    majorArcanaId: 15, // Дьявол
    minorSuit: 'pentacles',
    recommendedSpreadId: 'career',
    shadowSigns: ['cancer', 'libra'],
    strengths: ['Выдержка', 'Стратегия'],
    weaknesses: ['Жёсткость', 'Трудоголизм'],
    constellationSummary:
      'Крупный небесный треугольник со звёздами Денеб Альджеди и Дабих — символ амбиций, выдержки и восхождения к вершине.',
    archetypeNote:
      'В классическом Таро Аркан XV учит Козерога осознавать свои истинные амбиции и освобождаться от лишних оков.',
    stars: [
      { x: 20, y: 34, name: 'Альджеди', magnitude: 2 },
      { x: 48, y: 46, magnitude: 3 },
      { x: 80, y: 30, name: 'Денеб Альджеди', magnitude: 1 },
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
    name: 'Водолей',
    latinName: 'Aquarius',
    symbol: '♒',
    dateRange: '20 января — 18 февраля',
    element: 'Воздух',
    rulingPlanet: 'Уран',
    majorArcanaId: 17, // Звезда
    minorSuit: 'swords',
    recommendedSpreadId: 'time',
    shadowSigns: ['leo', 'taurus'],
    strengths: ['Оригинальность', 'Независимость'],
    weaknesses: ['Отстранённость', 'Уход в мысли'],
    constellationSummary:
      'Просторное созвездие со звёздами Садальсууд и Садальмелик — небесный сосуд, изливающий чистый поток обновления.',
    archetypeNote:
      'Аркан Звезда дарит Водолею вдохновение, ясность будущего и веру в собственный нестандартный путь.',
    stars: [
      { x: 26, y: 32, name: 'Садальмелик', magnitude: 1 },
      { x: 48, y: 26, name: 'Садальсууд', magnitude: 1 },
      { x: 56, y: 48, magnitude: 2 },
      { x: 40, y: 66, magnitude: 2 },
      { x: 74, y: 62, name: 'Скат', magnitude: 2 },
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
    name: 'Рыбы',
    latinName: 'Pisces',
    symbol: '♓',
    dateRange: '19 февраля — 20 марта',
    element: 'Вода',
    rulingPlanet: 'Нептун',
    majorArcanaId: 18, // Луна
    minorSuit: 'cups',
    recommendedSpreadId: 'love',
    shadowSigns: ['virgo', 'sagittarius'],
    strengths: ['Интуиция', 'Тонкость'],
    weaknesses: ['Иллюзии', 'Распыление'],
    constellationSummary:
      'Две нити звёзд, соединённые узлом Альриша — знак глубокого воображения, снов и тонкого чувствования мира.',
    archetypeNote:
      'Аркан Луна помогает Рыбам доверять тонкой интуиции и различать правду за пеленой образов.',
    stars: [
      { x: 22, y: 28, magnitude: 2 },
      { x: 34, y: 44, magnitude: 2 },
      { x: 50, y: 66, name: 'Альриша', magnitude: 1 },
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

const DAILY_FOCUS_POOL = [
  'Сегодня лучше опираться на спокойный ритм и не форсировать события — важный знак проявится в деталях.',
  'День благоприятен для честного разговора с собой и расстановки приоритетов без лишнего шума.',
  'Удачный момент, чтобы завершить отложенное дело и освободить место для нового цикла.',
  'Твоя интуиция сегодня точнее любых расчётов — доверься первому ясному импульсу.',
  'Хороший день для укрепления опоры: маленькие, но последовательные шаги принесут заметный результат.',
  'Не торопись принимать окончательное решение сгоряча — взгляни на ситуацию с высоты нескольких недель.',
  'Внимание к мелочам поможет увидеть скрытую возможность там, где раньше казалось, что путь закрыт.',
  'Энергия дня поддерживает творческий подход и выход за рамки привычного сценария.',
] as const;

const DAILY_LOVE_POOL = [
  'В отношениях ценится тёплое присутствие и искренний интерес без недосказанностей.',
  'Сделай шаг навстречу через мягкий вопрос — партнёр или близкий человек сейчас открыт к диалогу.',
  'Позволь себе чуть больше спонтанности: совместная прогулка или знак внимания снимет накопившуюся дистанцию.',
  'Хороший день, чтобы прислушаться к собственным границам и бережно обозначить, что для тебя важно.',
  'Старые воспоминания или случайное сообщение могут напомнить о незавершённой эмоциональной теме.',
  'Спокойная честность сегодня сближает сильнее, чем красивые, но размытые обещания.',
] as const;

const DAILY_WORK_POOL = [
  'Сосредоточься на одной ключевой задаче вместо распыления на десятки мелких дел.',
  'Переговоры и переписка пройдут продуктивнее, если заранее сформулировать чёткую цель.',
  'Практичный пересмотр планов и ресурсов поможет избежать лишних трат энергии.',
  'Не бойся предложить нестандартное решение — свежий взгляд будет замечен.',
  'Подходящее время для наведения порядка в документах, бюджете и рабочих договорённостях.',
  'Сотрудничество с человеком другой стихии даст неожиданно сильный результат.',
] as const;

const DAILY_AFFIRMATION_POOL = [
  'Я вижу главное за суетой и выбираю ясный шаг.',
  'Моё спокойствие задаёт верный ритм сегодняшнему дню.',
  'Я доверяю своему опыту и остаюсь открытым новым ответам.',
  'Внутри меня достаточно опоры, чтобы пройти любые перемены.',
  'Я действую вовремя, бережно и в согласии с собой.',
  'Каждый выбор сегодня ведёт меня к большей внутренней ясности.',
] as const;

const DAILY_CHALLENGE_POOL = [
  'Впереди возможны проверки на терпение — держи фокус на главном.',
  'Не принимай чужую спешку на свой счёт и сохраняй спокойный темп.',
  'Избегай резких слов в первой половине дня — ясность придёт ближе к вечеру.',
  'Лучше один раз уточнить детали, чем потом переделывать с нуля.',
  'Прислушайся к сигналам усталости и вовремя переключи внимание.',
  'Скрытая деталь проявится сама, если не подталкивать события силой.',
] as const;

function getDayOfYear(date: Date): number {
  const start = new Date(date.getFullYear(), 0, 0);
  const diff = date.getTime() - start.getTime();
  return Math.floor(diff / (1000 * 60 * 60 * 24));
}

export function getDailyHoroscope(signId: ZodiacSignId, now = new Date()): DailyHoroscopeReading {
  const sign = getZodiacSignById(signId);
  const signIdx = ZODIAC_SIGNS.findIndex((item) => item.id === sign.id);
  const daySeed = getDayOfYear(now) + now.getFullYear() * 13;

  const focusLine = DAILY_FOCUS_POOL[(daySeed + signIdx * 3) % DAILY_FOCUS_POOL.length];
  const loveLine = DAILY_LOVE_POOL[(daySeed + signIdx * 5) % DAILY_LOVE_POOL.length];
  const workLine = DAILY_WORK_POOL[(daySeed + signIdx * 7) % DAILY_WORK_POOL.length];
  const affirmation =
    DAILY_AFFIRMATION_POOL[(daySeed + signIdx * 2) % DAILY_AFFIRMATION_POOL.length];
  const challengeWarning =
    DAILY_CHALLENGE_POOL[(daySeed + signIdx * 4) % DAILY_CHALLENGE_POOL.length];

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
): DailyRitualGuidance {
  const sign = getZodiacSignById(signId);
  const daySeed = getDayOfYear(now) + ZODIAC_SIGNS.findIndex((s) => s.id === signId);

  const tipsByElement = {
    Огонь: {
      tipTitle: 'Укроти темп перед рывком',
      tipBody:
        'Твоя стихия даёт быстрый импульс, но сегодня выигрывает тот, кто сначала выверяет направление, а затем действует.',
    },
    Земля: {
      tipTitle: 'Опора в простых вещах',
      tipBody:
        'Заземлись через порядок вокруг и неторопливый разговор: практический шаг принесёт больше покоя, чем долгие раздумья.',
    },
    Воздух: {
      tipTitle: 'Выпиши лишний шум',
      tipBody:
        'Когда мыслей слишком много, перенеси три главные задачи на бумагу — сразу станет видно, где твоя настоящая цель.',
    },
    Вода: {
      tipTitle: 'Береги личные границы',
      tipBody:
        'Сегодня ты особенно чутко считываешь чужие настроения. Оставляй пятнадцать минут тишины между встречами.',
    },
  }[sign.element];

  const doOptions = [
    'Зафиксировать одну главную задачу утра',
    'Ответить искренне на важный личный вопрос',
    'Пройтись на свежем воздухе без экрана',
    'Разобрать один отложенный финансовый или рабочий вопрос',
    'Поблагодарить себя за уже пройденный шаг',
  ];

  const dontOptions = [
    'Спорить из упрямства ради последней реплики',
    'Принимать крупные финансовые решения на эмоциях',
    'Обещать лишнее, чтобы просто избежать паузы',
    'Откладывать отдых, когда внимание уже рассеялось',
    'Сравнивать свой темп пути с чужим расписанием',
  ];

  return {
    tipTitle: tipsByElement.tipTitle,
    tipBody: tipsByElement.tipBody,
    ritualTitle: `Практика на ${lunar.lunarDay}-й лунный день (${lunar.phaseName})`,
    ritualSteps: [
      'Зажги свечу или налей тёплый чай и отложи телефон на 5 минут.',
      `Сделай три медленных вдоха и мысленно назови фокус дня для знака ${sign.name}.`,
      'Запиши одну честную мысль в заметку или вытяни карту дня для подтверждения.',
    ],
    doList: [
      doOptions[daySeed % doOptions.length],
      doOptions[(daySeed + 1) % doOptions.length],
      doOptions[(daySeed + 3) % doOptions.length],
    ],
    dontList: [
      dontOptions[daySeed % dontOptions.length],
      dontOptions[(daySeed + 2) % dontOptions.length],
      dontOptions[(daySeed + 4) % dontOptions.length],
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
    headline: 'Знаки складываются в твою пользу',
    detail: 'Если ты уже чувствуешь внутреннее согласие — делай первый шаг без лишних сомнений.',
  },
  {
    tone: 'yes',
    headline: 'Да, путь открыт',
    detail: 'Поддержка придёт через неожиданный разговор или деталь, на которую ты раньше не опирался.',
  },
  {
    tone: 'yes',
    headline: 'Смело выбирай движение вперёд',
    detail: 'Сейчас удачный момент проявить инициативу и обозначить свою позицию ясно.',
  },
  {
    tone: 'neutral',
    headline: 'Ответ зависит от твоей искренности',
    detail: 'Убери попытку понравиться или угадать чужие ожидания — тогда правильный вариант станет очевиден.',
  },
  {
    tone: 'neutral',
    headline: 'Присмотрись к деталям ещё день',
    detail: 'Ситуация в процессе перестройки: скоро проявится новый факт, который упростит выбор.',
  },
  {
    tone: 'wait',
    headline: 'Не торопи события сейчас',
    detail: 'Пауза убережёт от лишних трат сил. Вернись к этому вопросу после спокойного сна.',
  },
  {
    tone: 'wait',
    headline: 'Время пересмотреть формулировку',
    detail: 'Возможно, за этим вопросом скрывается другое, более важное для тебя желание.',
  },
  {
    tone: 'yes',
    headline: 'Шанс выше, чем кажется',
    detail: 'Доверься опыту и не обесценивай собственные навыки — опора уже у тебя в руках.',
  },
];

export function getLunarPhaseInfo(now = new Date()): LunarPhaseInfo {
  // Known astronomical new moon epoch: Jan 11 2024 11:57 UTC
  const synodicMonth = 29.53058867;
  const knownNewMoonMs = Date.UTC(2024, 0, 11, 11, 57, 0);
  const daysSince = (now.getTime() - knownNewMoonMs) / (1000 * 60 * 60 * 24);
  const cyclePos = ((daysSince % synodicMonth) + synodicMonth) % synodicMonth;
  const phaseRatio = cyclePos / synodicMonth;
  const lunarDay = Math.min(30, Math.max(1, Math.floor(cyclePos) + 1));
  const illuminationPercent = Math.round(((1 - Math.cos(phaseRatio * Math.PI * 2)) / 2) * 100);

  if (phaseRatio < 0.04 || phaseRatio >= 0.96) {
    return {
      phaseName: 'Новолуние',
      illuminationPercent,
      lunarDay,
      phaseRatio,
      tarotAdvice:
        'Точка тишины и намерения. Лучше всего задавать один ясный вопрос о новом этапе и не торопить действия.',
      recommendedSpreadId: 'question',
    };
  }
  if (phaseRatio < 0.22) {
    return {
      phaseName: 'Растущий серп',
      illuminationPercent,
      lunarDay,
      phaseRatio,
      tarotAdvice:
        'Время первых шагов и набора импульса. Карты хорошо показывают ресурсы и точки роста.',
      recommendedSpreadId: 'career',
    };
  }
  if (phaseRatio < 0.28) {
    return {
      phaseName: 'Первая четверть',
      illuminationPercent,
      lunarDay,
      phaseRatio,
      tarotAdvice:
        'Фаза проверки решений на прочность. Сделай расклад на выбор пути или преодоление преград.',
      recommendedSpreadId: 'time',
    };
  }
  if (phaseRatio < 0.46) {
    return {
      phaseName: 'Растущая Луна',
      illuminationPercent,
      lunarDay,
      phaseRatio,
      tarotAdvice:
        'Энергия усиливается: благоприятны расклады на развитие отношений, финансов и активных проектов.',
      recommendedSpreadId: 'love',
    };
  }
  if (phaseRatio < 0.54) {
    return {
      phaseName: 'Полнолуние',
      illuminationPercent,
      lunarDay,
      phaseRatio,
      tarotAdvice:
        'Пик ясности и эмоций. Тайное выходит на поверхность — лучшее время для глубокого Кельтского креста.',
      recommendedSpreadId: 'celtic',
    };
  }
  if (phaseRatio < 0.72) {
    return {
      phaseName: 'Убывающая Луна',
      illuminationPercent,
      lunarDay,
      phaseRatio,
      tarotAdvice:
        'Время осмысления опыта и мягкого отпускания лишнего. Карта дня поможет отделить важное от суеты.',
      recommendedSpreadId: 'daily',
    };
  }
  if (phaseRatio < 0.78) {
    return {
      phaseName: 'Последняя четверть',
      illuminationPercent,
      lunarDay,
      phaseRatio,
      tarotAdvice:
        'Пора подвести итоги цикла и прояснить недосказанные вопросы в делах или отношениях.',
      recommendedSpreadId: 'question',
    };
  }
  return {
    phaseName: 'Старая Луна',
    illuminationPercent,
    lunarDay,
    phaseRatio,
    tarotAdvice:
      'Завершение лунного цикла: берегите силы, завершайте начатое и наблюдайте за знаками без спешки.',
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
