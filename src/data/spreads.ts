import type { SpreadDefinition } from '../types/tarot';

export const SPREAD_DEFINITIONS: readonly SpreadDefinition[] = [
  {
    id: 'love',
    number: '01',
    title: 'Любовь и отношения',
    subtitle: 'Расклад на отношения',
    description: 'Чувства, скрытые ожидания и возможное направление развития связи.',
    category: 'love',
    categoryLabel: 'Отношения',
    cardCount: 3,
    requiresQuestion: false,
    positions: [
      {
        id: 'current',
        title: 'Что происходит сейчас',
        description: 'Текущее состояние отношений, ваши чувства и связь друг с другом.',
      },
      {
        id: 'hidden',
        title: 'Чувства и скрытые обстоятельства',
        description: 'Эмоции, намерения и то, что остаётся невысказанным.',
      },
      {
        id: 'development',
        title: 'Развитие отношений',
        description: 'Возможное направление развития отношений и совет карт.',
      },
    ],
  },
  {
    id: 'question',
    number: '02',
    title: 'Ответ на вопрос',
    subtitle: 'Личный вопрос',
    description: 'Сформулируй волнующую ситуацию и рассмотри её с трёх разных сторон.',
    category: 'question',
    categoryLabel: 'Личный вопрос',
    cardCount: 3,
    requiresQuestion: true,
    questionPlaceholder: 'Например: стоит ли мне соглашаться на новое предложение?',
    positions: [
      {
        id: 'situation',
        title: 'Суть ситуации',
        description: 'Что сейчас происходит и какая тема лежит в основе твоего вопроса.',
      },
      {
        id: 'hidden',
        title: 'Скрытые обстоятельства',
        description: 'На что стоит обратить внимание и что пока может оставаться незамеченным.',
      },
      {
        id: 'outcome',
        title: 'Возможный ответ',
        description: 'Куда может привести ситуация и какой подход стоит рассмотреть.',
      },
    ],
  },
  {
    id: 'career',
    number: '03',
    title: 'Деньги и карьера',
    subtitle: 'Профессиональный разбор',
    description: 'Текущие ресурсы, скрытые препятствия, перспективы и практический вектор.',
    category: 'career',
    categoryLabel: 'Финансы и карьера',
    cardCount: 5,
    requiresQuestion: false,
    positions: [
      {
        id: 'financial',
        title: 'Финансовая ситуация',
        description: 'Текущее положение дел, доходы, расходы и отношение к деньгам.',
      },
      {
        id: 'resources',
        title: 'Твои ресурсы',
        description: 'Навыки, способности и возможности, которые могут помочь добиться успеха.',
      },
      {
        id: 'obstacles',
        title: 'Препятствия',
        description: 'Что мешает развитию и на какие риски стоит обратить внимание.',
      },
      {
        id: 'prospects',
        title: 'Перспективы',
        description: 'Возможное направление развития карьеры и финансов.',
      },
      {
        id: 'advice',
        title: 'Главный совет',
        description: 'На чём стоит сосредоточиться и какой подход выбрать.',
      },
    ],
  },
  {
    id: 'time',
    number: '04',
    title: 'Путь во времени',
    subtitle: 'Линия времени',
    description: 'Проследи связь между прошлым опытом, настоящим моментом и будущим.',
    category: 'growth',
    categoryLabel: 'Развитие и время',
    cardCount: 5,
    requiresQuestion: false,
    positions: [
      {
        id: 'past',
        title: 'Прошлое',
        description: 'Какие события и решения привели тебя к нынешней ситуации.',
      },
      {
        id: 'present',
        title: 'Настоящее',
        description: 'Что происходит в твоей жизни сейчас и какие силы влияют на ситуацию.',
      },
      {
        id: 'nearFuture',
        title: 'Ближайшее будущее',
        description: 'Какие тенденции могут проявиться в ближайшее время.',
      },
      {
        id: 'distantFuture',
        title: 'Отдалённое будущее',
        description: 'К чему может привести нынешний путь и выбранное направление.',
      },
      {
        id: 'advice',
        title: 'Главный совет',
        description: 'На что стоит обратить внимание, чтобы двигаться осознаннее.',
      },
    ],
  },
  {
    id: 'celtic',
    number: '05',
    title: 'Большой расклад',
    subtitle: 'Кельтский крест',
    description: 'Глубокий анализ ситуации со всех сторон: мотивы, окружение, страхи и итог.',
    category: 'growth',
    categoryLabel: 'Глубокий анализ',
    cardCount: 10,
    requiresQuestion: false,
    positions: [
      {
        id: 'essence',
        title: 'Суть ситуации',
        description: 'Что происходит в жизни сейчас. Центральная энергия ситуации.',
        advice: 'Посмотри на ситуацию такой, какая она есть, не пытаясь приукрасить факты.',
      },
      {
        id: 'obstacle',
        title: 'Главная преграда',
        description: 'Что мешает развитию ситуации и какие противоречия стоят на пути.',
        advice: 'Определи препятствие и подумай, что конкретно можно сделать для его преодоления.',
      },
      {
        id: 'conscious',
        title: 'Осознанные мысли',
        description: 'О чём ты думаешь, чего хочешь и к чему сознательно стремишься.',
        advice: 'Отдели собственные желания от ожиданий окружающих.',
      },
      {
        id: 'subconscious',
        title: 'Подсознательные мотивы',
        description: 'Скрытые чувства, внутренние установки и неочевидные причины.',
        advice: 'Прислушайся к своим настоящим чувствам, даже если они противоречат логике.',
      },
      {
        id: 'past',
        title: 'Прошлое',
        description: 'События прошлого, которые повлияли на нынешнюю ситуацию.',
        advice: 'Используй прошлый опыт как урок, но не позволяй ему удерживать тебя на месте.',
      },
      {
        id: 'nearFuture',
        title: 'Ближайшее будущее',
        description: 'Какие события и тенденции могут проявиться в ближайшее время.',
        advice: 'Будь внимателен к возможностям и решениям, которые появятся перед тобой.',
      },
      {
        id: 'self',
        title: 'Позиция самого человека',
        description: 'Твоё отношение к происходящему, поведение и собственная роль.',
        advice: 'Подумай, какие действия находятся под твоим контролем и за что ты отвечаешь.',
      },
      {
        id: 'environment',
        title: 'Влияние окружения',
        description: 'Как другие люди и внешние обстоятельства влияют на ситуацию.',
        advice: 'Оцени, кто действительно помогает тебе, а чьё влияние стоит ограничить.',
      },
      {
        id: 'hopesFears',
        title: 'Надежды и страхи',
        description: 'Чего ты желаешь больше всего и чего опасаешься в глубине души.',
        advice: 'Не позволяй страхам принимать решения вместо тебя.',
      },
      {
        id: 'outcome',
        title: 'Вероятный итог',
        description: 'К чему может привести текущий ход событий при сохранении курса.',
        advice: 'Воспринимай итог как возможный сценарий, а не как неизбежную судьбу.',
      },
    ],
  },
];

const SPREAD_MAP = new Map(SPREAD_DEFINITIONS.map((spread) => [spread.id, spread]));

export function getSpreadById(id: SpreadDefinition['id']): SpreadDefinition {
  const spread = SPREAD_MAP.get(id);
  if (!spread) {
    throw new Error(`Unknown spread id: ${id}`);
  }
  return spread;
}
