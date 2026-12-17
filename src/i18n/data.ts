import type { CardMeaning, SpreadDefinition, TarotCard } from '../types/tarot';

import { cardMeanings as cardMeaningsRu } from '../data/cardMeanings';
import { tarotCards } from '../data/cards';
import { ZODIAC_SIGNS, type MagicBallPrediction } from '../data/astrology';
import { SPREAD_DEFINITIONS as spreadsRu } from '../data/spreads';
import { cardMeaningsEn } from '../data/locales/cardMeanings.en';
import { cardMeaningsEs } from '../data/locales/cardMeanings.es';
import { cardNamesEn } from '../data/locales/cardNames.en';
import { cardNamesEs } from '../data/locales/cardNames.es';
import { spreadsEn } from '../data/locales/spreads.en';
import { spreadsEs } from '../data/locales/spreads.es';
import { zodiacTextEn } from '../data/locales/astrology.en';
import { zodiacTextEs } from '../data/locales/astrology.es';
import { elementLabelsEn } from '../data/locales/astrology.en';
import { elementLabelsEs } from '../data/locales/astrology.es';
import { dailyPoolsEn } from '../data/locales/astrology.en';
import { dailyPoolsEs } from '../data/locales/astrology.es';
import { ritualTipsEn } from '../data/locales/astrology.en';
import { ritualTipsEs } from '../data/locales/astrology.es';
import { doDontEn } from '../data/locales/astrology.en';
import { doDontEs } from '../data/locales/astrology.es';
import { magicBallEn } from '../data/locales/astrology.en';
import { magicBallEs } from '../data/locales/astrology.es';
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
  ru: Object.fromEntries(tarotCards.map((c) => [c.id, c.name])) as Record<number, string>,
  en: cardNamesEn,
  es: cardNamesEs,
};

const SPREADS: Record<Lang, readonly SpreadDefinition[]> = {
  ru: spreadsRu,
  en: spreadsEn,
  es: spreadsEs,
};

const RU_ZODIAC_TEXT: Record<string, ZodiacText> = Object.fromEntries(
  ZODIAC_SIGNS.map((s) => [
    s.id,
    {
      name: s.name,
      latinName: s.latinName,
      dateRange: s.dateRange,
      element: s.element,
      rulingPlanet: s.rulingPlanet,
      strengths: s.strengths,
      weaknesses: s.weaknesses,
      constellationSummary: s.constellationSummary,
      archetypeNote: s.archetypeNote,
    },
  ]),
);

const ZODIAC_TEXT: Record<Lang, Record<string, ZodiacText>> = {
  ru: RU_ZODIAC_TEXT,
  en: zodiacTextEn as unknown as Record<string, ZodiacText>,
  es: zodiacTextEs as unknown as Record<string, ZodiacText>,
};

const ELEMENT_LABELS: Record<Lang, Record<string, string>> = {
  ru: { Огонь: 'Огонь', Земля: 'Земля', Воздух: 'Воздух', Вода: 'Вода' },
  en: elementLabelsEn,
  es: elementLabelsEs,
};

const RULING_PLANET_RU: Record<string, string> = {};
ZODIAC_SIGNS.forEach((s) => {
  RULING_PLANET_RU[s.rulingPlanet] = s.rulingPlanet;
});

const RULING_PLANET_EN: Record<string, string> = {
  Марс: 'Mars',
  Венера: 'Venus',
  Меркурий: 'Mercury',
  Луна: 'Moon',
  Солнце: 'Sun',
  Плутон: 'Pluto',
  Юпитер: 'Jupiter',
  Сатурн: 'Saturn',
  Уран: 'Uranus',
  Нептун: 'Neptune',
};

const RULING_PLANET_ES: Record<string, string> = {
  Марс: 'Marte',
  Венера: 'Venus',
  Меркурий: 'Mercurio',
  Луна: 'Luna',
  Солнце: 'Sol',
  Плутон: 'Plutón',
  Юпитер: 'Júpiter',
  Сатурн: 'Saturno',
  Уран: 'Urano',
  Нептун: 'Neptuno',
};

const DAILY_POOLS_RU = {
  focus: [
    'Сегодня лучше опираться на спокойный ритм и не форсировать события — важный знак проявится в деталях.',
    'День благоприятен для честного разговора с собой и расстановки приоритетов без лишнего шума.',
    'Удачный момент, чтобы завершить отложенное дело и освободить место для нового цикла.',
    'Твоя интуиция сегодня точнее любых расчётов — доверься первому ясному импульсу.',
    'Хороший день для укрепления опоры: маленькие, но последовательные шаги принесут заметный результат.',
    'Не торопись принимать окончательное решение сгоряча — взгляни на ситуацию с высоты нескольких недель.',
    'Внимание к мелочам поможет увидеть скрытую возможность там, где раньше казалось, что путь закрыт.',
    'Энергия дня поддерживает творческий подход и выход за рамки привычного сценария.',
  ],
  love: [
    'В отношениях ценится тёплое присутствие и искренний интерес без недосказанностей.',
    'Сделай шаг навстречу через мягкий вопрос — партнёр или близкий человек сейчас открыт к диалогу.',
    'Позволь себе чуть больше спонтанности: совместная прогулка или знак внимания снимет накопившуюся дистанцию.',
    'Хороший день, чтобы прислушаться к собственным границам и бережно обозначить, что для тебя важно.',
    'Старые воспоминания или случайное сообщение могут напомнить о незавершённой эмоциональной теме.',
    'Спокойная честность сегодня сближает сильнее, чем красивые, но размытые обещания.',
  ],
  work: [
    'Сосредоточься на одной ключевой задаче вместо распыления на десятки мелких дел.',
    'Переговоры и переписка пройдут продуктивнее, если заранее сформулировать чёткую цель.',
    'Практичный пересмотр планов и ресурсов поможет избежать лишних трат энергии.',
    'Не бойся предложить нестандартное решение — свежий взгляд будет замечен.',
    'Подходящее время для наведения порядка в документах, бюджете и рабочих договорённостях.',
    'Сотрудничество с человеком другой стихии даст неожиданно сильный результат.',
  ],
  affirmation: [
    'Я вижу главное за суетой и выбираю ясный шаг.',
    'Моё спокойствие задаёт верный ритм сегодняшнему дню.',
    'Я доверяю своему опыту и остаюсь открытым новым ответам.',
    'Внутри меня достаточно опоры, чтобы пройти любые перемены.',
    'Я действую вовремя, бережно и в согласии с собой.',
    'Каждый выбор сегодня ведёт меня к большей внутренней ясности.',
  ],
  challenge: [
    'Впереди возможны проверки на терпение — держи фокус на главном.',
    'Не принимай чужую спешку на свой счёт и сохраняй спокойный темп.',
    'Избегай резких слов в первой половине дня — ясность придёт ближе к вечеру.',
    'Лучше один раз уточнить детали, чем потом переделывать с нуля.',
    'Прислушайся к сигналам усталости и вовремя переключи внимание.',
    'Скрытая деталь проявится сама, если не подталкивать события силой.',
  ],
} as const;

const RITUAL_TIPS_RU: Record<string, { tipTitle: string; tipBody: string }> = {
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
};

const DO_DONT_RU = {
  do: [
    'Зафиксировать одну главную задачу утра',
    'Ответить искренне на важный личный вопрос',
    'Пройтись на свежем воздухе без экрана',
    'Разобрать один отложенный финансовый или рабочий вопрос',
    'Поблагодарить себя за уже пройденный шаг',
  ],
  dont: [
    'Спорить из упрямства ради последней реплики',
    'Принимать крупные финансовые решения на эмоциях',
    'Обещать лишнее, чтобы просто избежать паузы',
    'Откладывать отдых, когда внимание уже рассеялось',
    'Сравнивать свой темп пути с чужим расписанием',
  ],
} as const;

const MAGIC_BALL_RU: MagicBallPrediction[] = [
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
] as const;

const LUNAR_PHASES_RU = [
  {
    maxRatio: 0.04,
    phaseName: 'Новолуние',
    tarotAdvice: 'Точка тишины и намерения. Лучше всего задавать один ясный вопрос о новом этапе и не торопить действия.',
  },
  {
    maxRatio: 0.22,
    phaseName: 'Растущий серп',
    tarotAdvice: 'Время первых шагов и набора импульса. Карты хорошо показывают ресурсы и точки роста.',
  },
  {
    maxRatio: 0.28,
    phaseName: 'Первая четверть',
    tarotAdvice: 'Фаза проверки решений на прочность. Сделай расклад на выбор пути или преодоление преград.',
  },
  {
    maxRatio: 0.46,
    phaseName: 'Растущая Луна',
    tarotAdvice: 'Энергия усиливается: благоприятны расклады на развитие отношений, финансов и активных проектов.',
  },
  {
    maxRatio: 0.54,
    phaseName: 'Полнолуние',
    tarotAdvice: 'Пик ясности и эмоций. Тайное выходит на поверхность — лучшее время для глубокого Кельтского креста.',
  },
  {
    maxRatio: 0.72,
    phaseName: 'Убывающая Луна',
    tarotAdvice: 'Время осмысления опыта и мягкого отпускания лишнего. Карта дня поможет отделить важное от суеты.',
  },
  {
    maxRatio: 0.78,
    phaseName: 'Последняя четверть',
    tarotAdvice: 'Пора подвести итоги цикла и прояснить недосказанные вопросы в делах или отношениях.',
  },
  {
    maxRatio: 1,
    phaseName: 'Старая Луна',
    tarotAdvice: 'Завершение лунного цикла: берегите силы, завершайте начатое и наблюдайте за знаками без спешки.',
  },
] as const;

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
  const language = getLanguage();
  if (language === 'ru') return { wands: 'Жезлы', cups: 'Кубки', swords: 'Мечи', pentacles: 'Пентакли' };
  if (language === 'es') return { wands: 'Bastos', cups: 'Copas', swords: 'Espadas', pentacles: 'Oros' };
  return { wands: 'Wands', cups: 'Cups', swords: 'Swords', pentacles: 'Pentacles' };
}

export function localizedZodiacText(id: string) {
  return ZODIAC_TEXT[getLanguage()][id] ?? RU_ZODIAC_TEXT[id];
}

export function localizedElementLabel(element: string) {
  return ELEMENT_LABELS[getLanguage()][element] ?? element;
}

export function localizedRulingPlanet(planet: string) {
  const language = getLanguage();
  if (language === 'ru') return RULING_PLANET_RU[planet] ?? planet;
  if (language === 'es') return RULING_PLANET_ES[planet] ?? planet;
  return RULING_PLANET_EN[planet] ?? planet;
}

export function localizedDailyPools() {
  const language = getLanguage();
  if (language === 'es') return dailyPoolsEs;
  if (language === 'en') return dailyPoolsEn;
  return DAILY_POOLS_RU;
}

export function localizedRitualTips() {
  const language = getLanguage();
  if (language === 'es') return ritualTipsEs;
  if (language === 'en') return ritualTipsEn;
  return RITUAL_TIPS_RU;
}

export function localizedDoDont() {
  const language = getLanguage();
  if (language === 'es') return doDontEs;
  if (language === 'en') return doDontEn;
  return DO_DONT_RU;
}

export function localizedMagicBall() {
  const language = getLanguage();
  if (language === 'es') return magicBallEs;
  if (language === 'en') return magicBallEn;
  return MAGIC_BALL_RU;
}

export function localizedLunarPhases() {
  const language = getLanguage();
  if (language === 'es') return lunarPhasesEs;
  if (language === 'en') return lunarPhasesEn;
  return LUNAR_PHASES_RU;
}