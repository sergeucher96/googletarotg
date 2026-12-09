import { cardMeanings } from '../data/cardMeanings';
import { cardThemes } from '../data/cardThemes';
import { getSpreadById } from '../data/spreads';
import type {
  CardTheme,
  InterpretationSection,
  ResolvedSpreadCard,
  SpreadDefinition,
  SpreadReadingResult,
  SuitType,
} from '../types/tarot';

export const THEME_LABELS: Partial<Record<CardTheme, string>> = {
  new_beginning: 'новое начало',
  attraction: 'притяжение',
  passion: 'страсть',
  mutuality: 'взаимность',
  trust: 'доверие',
  commitment: 'серьёзность намерений',
  stability: 'стабильность',
  harmony: 'гармония',
  communication: 'общение',
  honesty: 'честность',
  conflict: 'конфликт',
  jealousy: 'ревность',
  dependency: 'эмоциональная зависимость',
  manipulation: 'манипуляции',
  secrecy: 'тайны и недосказанность',
  uncertainty: 'неопределённость',
  fear: 'страхи',
  distance: 'дистанция',
  loneliness: 'одиночество',
  nostalgia: 'воспоминания о прошлом',
  reconciliation: 'примирение',
  separation: 'расставание',
  change: 'перемены',
  ending: 'завершение прежнего этапа',
  growth: 'развитие',
  patience: 'терпение',
  emotional_maturity: 'эмоциональная зрелость',
  independence: 'независимость',
  shared_future: 'совместное будущее',
  choice: 'важный выбор',
  imbalance: 'нарушение равновесия',
  healing: 'восстановление',
  control: 'контроль',
  balance: 'равновесие',
  competition: 'соперничество',
  responsibility: 'ответственность',
  romance: 'романтика',
};

interface TransitionRule {
  from: CardTheme[];
  to: CardTheme[];
  text: string;
}

const TRANSITION_RULES: readonly TransitionRule[] = [
  {
    from: ['distance', 'loneliness'],
    to: ['communication', 'mutuality', 'attraction'],
    text: 'Последовательность карт показывает возможный переход от отдаления к контакту и сближению. Для этого потребуется готовность обеих сторон проявить инициативу.',
  },
  {
    from: ['conflict', 'competition'],
    to: ['reconciliation', 'harmony', 'communication'],
    text: 'Напряжение может постепенно смениться стремлением к примирению. Ключевую роль здесь способны сыграть спокойный разговор и готовность услышать друг друга.',
  },
  {
    from: ['uncertainty', 'secrecy', 'fear'],
    to: ['honesty', 'communication', 'trust'],
    text: 'Карты символически показывают движение от сомнений и недосказанности к большей ясности. Открытость может помочь разобраться в ситуации.',
  },
  {
    from: ['ending', 'separation'],
    to: ['new_beginning', 'growth', 'change'],
    text: 'Завершение прежнего этапа может освободить место для нового развития. Иногда перемены требуют совершенно другого подхода.',
  },
  {
    from: ['dependency', 'jealousy', 'control'],
    to: ['independence', 'trust', 'emotional_maturity'],
    text: 'Здесь прослеживается переход от напряжённой привязанности или контроля к большей самостоятельности и зрелости.',
  },
  {
    from: ['attraction', 'passion', 'romance'],
    to: ['commitment', 'stability', 'shared_future'],
    text: 'Первоначальное притяжение может перерасти в стремление к более устойчивой связи, если чувства подкреплены реальными поступками.',
  },
  {
    from: ['imbalance'],
    to: ['balance', 'harmony', 'mutuality'],
    text: 'Нарушение равновесия способно смениться более взаимным взаимодействием, когда вклад в ситуацию исходит с обеих сторон.',
  },
  {
    from: ['nostalgia'],
    to: ['reconciliation', 'communication', 'new_beginning'],
    text: 'Воспоминания о прошлом могут подтолкнуть к возобновлению общения или переосмыслению прежней истории.',
  },
  {
    from: ['fear', 'uncertainty'],
    to: ['patience', 'healing', 'stability'],
    text: 'Путь от тревоги к спокойствию требует времени. Неопределённость не обязательно разрешать немедленно.',
  },
];

const SUIT_DESCRIPTIONS: Record<SuitType, Record<'love' | 'career' | 'default', string>> = {
  wands: {
    love: 'Преобладают Жезлы. На первый план выходят страсть, инициатива, желание действовать и энергия отношений.',
    career: 'Преобладают Жезлы. На первый план выходят предприимчивость, амбиции и готовность действовать.',
    default: 'Преобладают Жезлы. Главными темами становятся энергия, инициатива и стремление к переменам.',
  },
  cups: {
    love: 'Преобладают Кубки. Главная тема — чувства, эмоциональная близость и потребность в понимании.',
    career: 'Преобладают Кубки. Стоит обратить внимание на удовлетворённость делом, отношения в команде и эмоциональный комфорт.',
    default: 'Преобладают Кубки. Важную роль играют чувства, внутренние переживания и интуиция.',
  },
  swords: {
    love: 'Преобладают Мечи. Особое значение имеют мысли, откровенные разговоры, сомнения и возможные противоречия.',
    career: 'Преобладают Мечи. Большое значение имеют анализ, взвешенные решения, переговоры и точность.',
    default: 'Преобладают Мечи. На первый план выходят анализ обстоятельств, выбор и необходимость ясности.',
  },
  pentacles: {
    love: 'Преобладают Пентакли. В центре внимания стабильность, доверие, поступки и реальные перспективы.',
    career: 'Преобладают Пентакли. Центральными темами становятся материальная устойчивость, практические навыки и долгосрочный результат.',
    default: 'Преобладают Пентакли. Основное внимание уделено практическим делам, стабильности и последовательности.',
  },
};

function getOrientationLabel(card: ResolvedSpreadCard): string {
  return card.isReversed ? 'в перевёрнутом положении' : 'в прямом положении';
}

export function getCardOrientationText(card: ResolvedSpreadCard): string {
  const meaning = cardMeanings[card.card.id];
  if (!meaning) return 'Значение этой карты пока отсутствует в базе.';
  return card.isReversed ? meaning.reversed : meaning.upright;
}

export function getCardGeneralText(card: ResolvedSpreadCard): string {
  return cardMeanings[card.card.id]?.general ?? 'Значение этой карты пока отсутствует в базе.';
}

function getLovePositionText(card: ResolvedSpreadCard): string {
  const meaning = cardMeanings[card.card.id];
  if (!meaning) return `${card.card.name}: значение отсутствует в базе.`;
  const orientation = card.isReversed ? meaning.reversed : meaning.upright;
  return `${card.card.name} ${getOrientationLabel(card)}. ${meaning.love} ${orientation}`;
}

function getSuitAnalysis(
  cards: readonly ResolvedSpreadCard[],
  context: 'love' | 'career' | 'default',
): string {
  const counts: Record<SuitType, number> = {
    wands: 0,
    cups: 0,
    swords: 0,
    pentacles: 0,
  };

  for (const { card } of cards) {
    if (card.suit) {
      counts[card.suit] += 1;
    }
  }

  const sorted = (Object.entries(counts) as Array<[SuitType, number]>).sort((a, b) => b[1] - a[1]);
  const [dominantSuit, dominantCount] = sorted[0];

  if (dominantCount < 2) {
    return 'В раскладе нет явного преобладания одной масти. Ситуацию стоит рассматривать комплексно: через чувства, мысли, поступки и реальные обстоятельства.';
  }

  return SUIT_DESCRIPTIONS[dominantSuit][context];
}

function getMajorArcanaAnalysis(cards: readonly ResolvedSpreadCard[]): string {
  const majorCount = cards.filter((item) => item.card.arcana === 'major').length;
  const total = cards.length;

  if (majorCount === total) {
    return 'Все карты относятся к Старшим Арканам. Символически это подчёркивает особую значимость происходящего и важность принимаемых решений.';
  }
  if (majorCount >= Math.ceil(total * 0.5)) {
    return `В раскладе ${majorCount} Старших Аркана. Это выделяет ключевые жизненные темы, заметно влияющие на общую картину.`;
  }
  if (majorCount >= 1) {
    return 'Старшие Арканы в раскладе расставляют смысловые акценты среди повседневных событий.';
  }
  return 'Расклад состоит из Младших Арканов — внимание сосредоточено на повседневных действиях, решениях и конкретных обстоятельствах.';
}

function getReversedAnalysis(cards: readonly ResolvedSpreadCard[]): string {
  const reversedCount = cards.filter((item) => item.isReversed).length;
  const total = cards.length;

  if (reversedCount === total) {
    return 'Все карты перевёрнуты. Стоит уделить внимание внутренним противоречиям, невысказанным сомнениям и ситуациям, требующим переосмысления.';
  }
  if (reversedCount >= Math.ceil(total * 0.5)) {
    return 'Большинство карт перевёрнуты. Сейчас важнее разобраться с внутренними переживаниями и препятствиями, чем торопить события.';
  }
  if (reversedCount >= 1) {
    return `Перевёрнутых карт: ${reversedCount} из ${total}. Они указывают на области, где возможны задержки или требуется дополнительная внимательность.`;
  }
  return 'Все карты легли прямо — их символические темы проявляются открыто и ясно.';
}

function getPairAnalysis(first: ResolvedSpreadCard, second: ResolvedSpreadCard): string[] {
  const firstThemes = cardThemes[first.card.id]?.themes ?? [];
  const secondThemes = cardThemes[second.card.id]?.themes ?? [];
  const shared = firstThemes.filter((theme) => secondThemes.includes(theme));

  const transition = TRANSITION_RULES.find(
    (rule) =>
      rule.from.some((theme) => firstThemes.includes(theme)) &&
      rule.to.some((theme) => secondThemes.includes(theme)),
  );

  const paragraphs: string[] = [];

  if (shared.length > 0) {
    const names = shared
      .map((theme) => THEME_LABELS[theme])
      .filter((label): label is string => Boolean(label))
      .join(', ');

    if (first.isReversed || second.isReversed) {
      paragraphs.push(
        `В обеих картах повторяется тема: ${names}. Перевёрнутое положение одной из них указывает на внутреннее сопротивление или задержки в этой сфере.`,
      );
    } else {
      paragraphs.push(
        `Обе карты подчёркивают тему «${names}», усиливая её значение в текущей ситуации.`,
      );
    }
  }

  if (transition) {
    paragraphs.push(
      first.isReversed || second.isReversed
        ? `${transition.text} Однако перевёрнутое положение одной из карт говорит о том, что путь потребует терпения.`
        : transition.text,
    );
  }

  if (paragraphs.length === 0) {
    paragraphs.push(
      `Карты «${first.card.name}» и «${second.card.name}» раскрывают разные грани ситуации: первая задаёт исходный контекст, а вторая показывает условия, способные его изменить.`,
    );
  }

  return paragraphs;
}

function getProfileAnalysis(cards: readonly ResolvedSpreadCard[]): string {
  const positiveCount = cards.filter((item) => cardThemes[item.card.id]?.positive).length;
  const challengingCount = cards.filter((item) => cardThemes[item.card.id]?.challenging).length;

  if (positiveCount >= 2 && challengingCount >= 2) {
    return 'В раскладе сочетаются поддерживающие и напряжённые темы: перспективы для развития соседствуют с вопросами, которые нельзя игнорировать.';
  }
  if (challengingCount >= 2) {
    return 'В раскладе преобладают непростые темы. Сейчас особенно важно сохранять личные границы и не принимать поспешных решений под влиянием эмоций.';
  }
  if (positiveCount >= 2) {
    return 'В раскладе преобладают поддерживающие темы — это благоприятный символический фон для взаимопонимания и постепенного развития.';
  }
  return 'Карты отражают сочетание разных обстоятельств. Итог во многом зависит от твоих осознанных шагов.';
}

function generateLoveReading(cards: readonly ResolvedSpreadCard[]): SpreadReadingResult {
  const [current, hidden, future] = cards;

  return {
    heading: 'Что говорят карты вместе',
    subheading: 'Соединим значения трёх карт и посмотрим, какую историю они рассказывают.',
    sections: [
      {
        id: 'overall',
        title: 'Общая картина',
        paragraphs: [
          'Расклад рассматривает отношения как последовательность трёх связанных этапов: нынешнее положение, скрытые обстоятельства и возможное направление развития.',
          getSuitAnalysis(cards, 'love'),
          getMajorArcanaAnalysis(cards),
          getReversedAnalysis(cards),
          getProfileAnalysis(cards),
        ],
      },
      {
        id: 'hidden',
        title: 'Скрытая сторона',
        paragraphs: [
          `Вторая карта — «${hidden.card.name}».`,
          getLovePositionText(hidden),
          ...getPairAnalysis(current, hidden),
        ],
      },
      {
        id: 'development',
        title: 'Возможное развитие',
        paragraphs: [
          `Третья карта — «${future.card.name}».`,
          getLovePositionText(future),
          ...getPairAnalysis(hidden, future),
          'Это символическое направление, а не обещание конкретного события. Реальное развитие зависит от поступков и диалога.',
        ],
      },
      {
        id: 'advice',
        title: 'Главный совет',
        isAdvice: true,
        paragraphs: [
          `«${current.card.name}»: ${cardMeanings[current.card.id]?.love ?? ''}`,
          `«${hidden.card.name}»: ${cardMeanings[hidden.card.id]?.love ?? ''}`,
          `«${future.card.name}»: ${cardMeanings[future.card.id]?.love ?? ''}`,
          'Используй расклад как повод прояснить собственные ожидания, обратить внимание на реальные поступки и при необходимости поговорить открыто.',
        ],
      },
    ],
  };
}

function generateQuestionReading(
  cards: readonly ResolvedSpreadCard[],
  question: string,
): SpreadReadingResult {
  const [situation, hidden, outcome] = cards;

  return {
    heading: 'Что говорят карты вместе',
    subheading: 'Рассмотрим твой вопрос через сочетание трёх карт и их положений.',
    sections: [
      {
        id: 'overall',
        title: 'Общая картина',
        paragraphs: [
          question ? `Твой вопрос: «${question}»` : 'Фокус расклада — поиск ясности в волнующей ситуации.',
          `В основе лежит карта «${situation.card.name}», дополненная скрытыми факторами карты «${hidden.card.name}» и вектором карты «${outcome.card.name}».`,
          getSuitAnalysis(cards, 'default'),
          getMajorArcanaAnalysis(cards),
          getReversedAnalysis(cards),
        ],
      },
      {
        id: 'answer',
        title: 'Возможный ответ',
        paragraphs: [
          `Ключевая карта ответа — «${outcome.card.name}» (${getOrientationLabel(outcome)}).`,
          getCardGeneralText(outcome),
          getCardOrientationText(outcome),
        ],
      },
      {
        id: 'advice',
        title: 'На что обратить внимание',
        isAdvice: true,
        paragraphs: [
          `Основа («${situation.card.name}»): ${getCardOrientationText(situation)}`,
          `Скрытый фактор («${hidden.card.name}»): ${getCardOrientationText(hidden)}`,
          `Вектор («${outcome.card.name}»): ${getCardOrientationText(outcome)}`,
          'Используй расклад как свежий взгляд на задачу — окончательное решение всегда остаётся за тобой.',
        ],
      },
    ],
  };
}

function generatePositionalReading(
  spread: SpreadDefinition,
  cards: readonly ResolvedSpreadCard[],
  context: 'career' | 'default',
): SpreadReadingResult {
  const sections: InterpretationSection[] = [
    {
      id: 'overall',
      title: 'Общая картина',
      paragraphs: [
        spread.description,
        getSuitAnalysis(cards, context),
        getMajorArcanaAnalysis(cards),
        getReversedAnalysis(cards),
      ],
    },
    ...spread.positions.map((pos, index) => {
      const selected = cards[index];
      const meaning = cardMeanings[selected.card.id];
      const paragraphs = [
        `${selected.card.name} (${getOrientationLabel(selected)}).`,
        context === 'career' && meaning?.career ? meaning.career : getCardGeneralText(selected),
        getCardOrientationText(selected),
      ];
      if (pos.advice) {
        paragraphs.push(`Практический ориентир: ${pos.advice}`);
      }
      return {
        id: pos.id,
        title: `${pos.title} — ${selected.card.name}`,
        paragraphs,
        isAdvice: index === spread.positions.length - 1,
      };
    }),
  ];

  return {
    heading: `${spread.title}: разбор расклада`,
    subheading: `Подробное толкование всех ${spread.cardCount} позиций и общего баланса карт.`,
    sections,
  };
}

export function generateSpreadInterpretation(
  spreadId: SpreadDefinition['id'],
  cards: readonly ResolvedSpreadCard[],
  question = '',
): SpreadReadingResult {
  const spread = getSpreadById(spreadId);
  if (cards.length !== spread.cardCount) {
    throw new Error(`Для расклада «${spread.title}» необходимо ровно ${spread.cardCount} карт.`);
  }

  switch (spreadId) {
    case 'love':
      return generateLoveReading(cards);
    case 'question':
      return generateQuestionReading(cards, question.trim());
    case 'career':
      return generatePositionalReading(spread, cards, 'career');
    case 'time':
    case 'celtic':
      return generatePositionalReading(spread, cards, 'default');
  }
}
