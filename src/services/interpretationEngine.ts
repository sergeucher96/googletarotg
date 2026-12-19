import { cardMeanings as cardMeaningsRu } from '../data/cardMeanings';
import { cardMeaningsEn } from '../data/locales/cardMeanings.en';
import { cardMeaningsEs } from '../data/locales/cardMeanings.es';
import { cardThemes } from '../data/cardThemes';
import { getSpreadById } from '../data/spreads';
import type {
  CardMeaning,
  CardTheme,
  InterpretationSection,
  ResolvedSpreadCard,
  SpreadDefinition,
  SpreadReadingResult,
  SuitType,
} from '../types/tarot';

type Lang = 'ru' | 'en' | 'es';

const MEANINGS_BY_LANG: Record<Lang, Record<number, CardMeaning>> = {
  ru: cardMeaningsRu,
  en: cardMeaningsEn,
  es: cardMeaningsEs,
};

function meaningsFor(lang: Lang): Record<number, CardMeaning> {
  return MEANINGS_BY_LANG[lang];
}

export const THEME_LABELS: Record<Lang, Partial<Record<CardTheme, string>>> = {
  ru: {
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
  },
  en: {
    new_beginning: 'new beginning',
    attraction: 'attraction',
    passion: 'passion',
    mutuality: 'mutuality',
    trust: 'trust',
    commitment: 'serious intentions',
    stability: 'stability',
    harmony: 'harmony',
    communication: 'communication',
    honesty: 'honesty',
    conflict: 'conflict',
    jealousy: 'jealousy',
    dependency: 'emotional dependency',
    manipulation: 'manipulation',
    secrecy: 'secrets and unsaid',
    uncertainty: 'uncertainty',
    fear: 'fears',
    distance: 'distance',
    loneliness: 'loneliness',
    nostalgia: 'memories of the past',
    reconciliation: 'reconciliation',
    separation: 'separation',
    change: 'change',
    ending: 'ending of the previous stage',
    growth: 'growth',
    patience: 'patience',
    emotional_maturity: 'emotional maturity',
    independence: 'independence',
    shared_future: 'shared future',
    choice: 'important choice',
    imbalance: 'imbalance',
    healing: 'healing',
    control: 'control',
    balance: 'balance',
    competition: 'competition',
    responsibility: 'responsibility',
    romance: 'romance',
  },
  es: {
    new_beginning: 'nuevo comienzo',
    attraction: 'atracción',
    passion: 'pasión',
    mutuality: 'mutualidad',
    trust: 'confianza',
    commitment: 'seriedad de intenciones',
    stability: 'estabilidad',
    harmony: 'armonía',
    communication: 'comunicación',
    honesty: 'honestidad',
    conflict: 'conflicto',
    jealousy: 'celos',
    dependency: 'dependencia emocional',
    manipulation: 'manipulación',
    secrecy: 'secretos y cosas no dichas',
    uncertainty: 'incertidumbre',
    fear: 'miedos',
    distance: 'distancia',
    loneliness: 'soledad',
    nostalgia: 'recuerdos del pasado',
    reconciliation: 'reconciliación',
    separation: 'separación',
    change: 'cambio',
    ending: 'final de la etapa anterior',
    growth: 'crecimiento',
    patience: 'paciencia',
    emotional_maturity: 'madurez emocional',
    independence: 'independencia',
    shared_future: 'futuro compartido',
    choice: 'elección importante',
    imbalance: 'desequilibrio',
    healing: 'sanación',
    control: 'control',
    balance: 'equilibrio',
    competition: 'competencia',
    responsibility: 'responsabilidad',
    romance: 'romance',
  },
};

interface TransitionRule {
  from: CardTheme[];
  to: CardTheme[];
  text: Record<Lang, string>;
}

const TRANSITION_RULES: readonly TransitionRule[] = [
  {
    from: ['distance', 'loneliness'],
    to: ['communication', 'mutuality', 'attraction'],
    text: {
      ru: 'Последовательность карт показывает возможный переход от отдаления к контакту и сближению. Для этого потребуется готовность обеих сторон проявить инициативу.',
      en: 'The card sequence shows a possible transition from distance to contact and closeness. Both sides must be willing to show initiative.',
      es: 'La secuencia de cartas muestra una posible transición de la distancia al contacto y la cercanía. Ambas partes deben estar dispuestas a mostrar iniciativa.',
    },
  },
  {
    from: ['conflict', 'competition'],
    to: ['reconciliation', 'harmony', 'communication'],
    text: {
      ru: 'Напряжение может постепенно смениться стремлением к примирению. Ключевую роль здесь способны сыграть спокойный разговор и готовность услышать друг друга.',
      en: 'Tension may gradually give way to a desire for reconciliation. A calm conversation and willingness to listen to each other can play a key role here.',
      es: 'La tensión puede dar paso gradualmente al deseo de reconciliación. Una conversación tranquila y la disposición a escucharse mutuamente pueden desempeñar un papel clave.',
    },
  },
  {
    from: ['uncertainty', 'secrecy', 'fear'],
    to: ['honesty', 'communication', 'trust'],
    text: {
      ru: 'Карты символически показывают движение от сомнений и недосказанности к большей ясности. Открытость может помочь разобраться в ситуации.',
      en: 'The cards symbolically show movement from doubt and unsaid things to greater clarity. Openness can help sort out the situation.',
      es: 'Las cartas muestran simbólicamente el movimiento de la duda y lo no dicho hacia una mayor claridad. La apertura puede ayudar a clarificar la situación.',
    },
  },
  {
    from: ['ending', 'separation'],
    to: ['new_beginning', 'growth', 'change'],
    text: {
      ru: 'Завершение прежнего этапа может освободить место для нового развития. Иногда перемены требуют совершенно другого подхода.',
      en: 'The end of the previous stage can free up space for new development. Sometimes changes require a completely different approach.',
      es: 'El final de la etapa anterior puede liberar espacio para un nuevo desarrollo. A veces los cambios requieren un enfoque completamente diferente.',
    },
  },
  {
    from: ['dependency', 'jealousy', 'control'],
    to: ['independence', 'trust', 'emotional_maturity'],
    text: {
      ru: 'Здесь прослеживается переход от напряжённой привязанности или контроля к большей самостоятельности и зрелости.',
      en: 'A transition from tense attachment or control to greater independence and maturity is traced here.',
      es: 'Se traza una transición de apego tenso o control a una mayor independencia y madurez.',
    },
  },
  {
    from: ['attraction', 'passion', 'romance'],
    to: ['commitment', 'stability', 'shared_future'],
    text: {
      ru: 'Первоначальное притяжение может перерасти в стремление к более устойчивой связи, если чувства подкреплены реальными поступками.',
      en: 'Initial attraction can grow into a desire for a more stable connection if feelings are backed by real actions.',
      es: 'La atracción inicial puede convertirse en el deseo de una conexión más estable si los sentimientos están respaldados por acciones reales.',
    },
  },
  {
    from: ['imbalance'],
    to: ['balance', 'harmony', 'mutuality'],
    text: {
      ru: 'Нарушение равновесия способно смениться более взаимным взаимодействием, когда вклад в ситуацию исходит с обеих сторон.',
      en: 'Imbalance can give way to more mutual interaction when contribution comes from both sides.',
      es: 'El desequilibrio puede dar paso a una interacción más mutua cuando la contribución proviene de ambos lados.',
    },
  },
  {
    from: ['nostalgia'],
    to: ['reconciliation', 'communication', 'new_beginning'],
    text: {
      ru: 'Воспоминания о прошлом могут подтолкнуть к возобновлению общения или переосмыслению прежней истории.',
      en: 'Memories of the past can push toward resuming communication or rethinking the previous story.',
      es: 'Los recuerdos del pasado pueden impulsar a reanudar la comunicación o repensar la historia anterior.',
    },
  },
  {
    from: ['fear', 'uncertainty'],
    to: ['patience', 'healing', 'stability'],
    text: {
      ru: 'Путь от тревоги к спокойствию требует времени. Неопределённость не обязательно разрешать немедленно.',
      en: 'The path from anxiety to calm takes time. Uncertainty does not necessarily need to be resolved immediately.',
      es: 'El camino de la ansiedad a la calma lleva tiempo. La incertidumbre no necesariamente debe resolverse de inmediato.',
    },
  },
];

const SUIT_DESCRIPTIONS: Record<SuitType, Record<'love' | 'career' | 'default', Record<Lang, string>>> = {
  wands: {
    love: {
      ru: 'Преобладают Жезлы. На первый план выходят страсть, инициатива, желание действовать и энергия отношений.',
      en: 'Wands dominate. Passion, initiative, desire to act, and relationship energy come to the fore.',
      es: 'Dominan los Bastos. Pasión, iniciativa, deseo de actuar y energía de las relaciones salen a primer plano.',
    },
    career: {
      ru: 'Преобладают Жезлы. На первый план выходят предприимчивость, амбиции и готовность действовать.',
      en: 'Wands dominate. Enterprise, ambition, and readiness to act come to the fore.',
      es: 'Dominan los Bastos. Emprendimiento, ambición y disposición a actuar salen a primer plano.',
    },
    default: {
      ru: 'Преобладают Жезлы. Главными темами становятся энергия, инициатива и стремление к переменам.',
      en: 'Wands dominate. The main themes become energy, initiative, and striving for change.',
      es: 'Dominan los Bastos. Los temas principales son energía, iniciativa y el deseo de cambio.',
    },
  },
  cups: {
    love: {
      ru: 'Преобладают Кубки. Главная тема — чувства, эмоциональная близость и потребность в понимании.',
      en: 'Cups dominate. The main theme is feelings, emotional closeness, and the need for understanding.',
      es: 'Dominan las Copas. El tema principal son los sentimientos, la cercanía emocional y la necesidad de comprensión.',
    },
    career: {
      ru: 'Преобладают Кубки. Стоит обратить внимание на удовлетворённость делом, отношения в команде и эмоциональный комфорт.',
      en: 'Cups dominate. Pay attention to job satisfaction, team relationships, and emotional comfort.',
      es: 'Dominan las Copas. Presta atención a la satisfacción laboral, las relaciones en el equipo y la comodidad emocional.',
    },
    default: {
      ru: 'Преобладают Кубки. Важную роль играют чувства, внутренние переживания и интуиция.',
      en: 'Cups dominate. Feelings, inner experiences, and intuition play an important role.',
      es: 'Dominan las Copas. Los sentimientos, las experiencias internas y la intuición juegan un papel importante.',
    },
  },
  swords: {
    love: {
      ru: 'Преобладают Мечи. Особое значение имеют мысли, откровенные разговоры, сомнения и возможные противоречия.',
      en: 'Swords dominate. Thoughts, frank conversations, doubts, and possible contradictions are especially important.',
      es: 'Dominan las Espadas. Los pensamientos, las conversaciones francas, las dudas y las posibles contradicciones son especialmente importantes.',
    },
    career: {
      ru: 'Преобладают Мечи. Большое значение имеют анализ, взвешенные решения, переговоры и точность.',
      en: 'Swords dominate. Analysis, balanced decisions, negotiations, and accuracy are of great importance.',
      es: 'Dominan las Espadas. El análisis, las decisiones equilibradas, las negociaciones y la precisión son de gran importancia.',
    },
    default: {
      ru: 'Преобладают Мечи. На первый план выходят анализ обстоятельств, выбор и необходимость ясности.',
      en: 'Swords dominate. Analysis of circumstances, choice, and the need for clarity come to the fore.',
      es: 'Dominan las Espadas. El análisis de las circunstancias, la elección y la necesidad de claridad salen a primer plano.',
    },
  },
  pentacles: {
    love: {
      ru: 'Преобладают Пентакли. В центре внимания стабильность, доверие, поступки и реальные перспективы.',
      en: 'Pentacles dominate. Stability, trust, actions, and real prospects are at the center of attention.',
      es: 'Dominan los Oros. Estabilidad, confianza, acciones y perspectivas reales están en el centro de atención.',
    },
    career: {
      ru: 'Преобладают Пентакли. Центральными темами становятся материальная устойчивость, практические навыки и долгосрочный результат.',
      en: 'Pentacles dominate. Material stability, practical skills, and long-term results become central themes.',
      es: 'Dominan los Oros. La estabilidad material, las habilidades prácticas y los resultados a largo plazo se convierten en temas centrales.',
    },
    default: {
      ru: 'Преобладают Пентакли. Основное внимание уделено практическим делам, стабильности и последовательности.',
      en: 'Pentacles dominate. The main attention is paid to practical matters, stability, and consistency.',
      es: 'Dominan los Oros. La atención principal se presta a los asuntos prácticos, la estabilidad y la coherencia.',
    },
  },
};

function getOrientationLabel(card: ResolvedSpreadCard, lang: Lang): string {
  return card.isReversed
    ? lang === 'ru'
      ? 'в перевёрнутом положении'
      : lang === 'es'
        ? 'en posición girada'
        : 'reversed'
    : lang === 'ru'
      ? 'в прямом положении'
      : lang === 'es'
        ? 'en posición derecha'
        : 'upright';
}

export function getCardOrientationText(card: ResolvedSpreadCard, lang: Lang): string {
  const meaning = meaningsFor(lang)[card.card.id];
  if (!meaning) return lang === 'ru' ? 'Значение этой карты пока отсутствует в базе.' : lang === 'es' ? 'El significado de esta carta aún no está en la base.' : 'The meaning of this card is not yet in the database.';
  return card.isReversed ? meaning.reversed : meaning.upright;
}

export function getCardGeneralText(card: ResolvedSpreadCard, lang: Lang): string {
  const meaning = meaningsFor(lang)[card.card.id];
  if (!meaning) return lang === 'ru' ? 'Значение этой карты пока отсутствует в базе.' : lang === 'es' ? 'El significado de esta carta aún no está en la base.' : 'The meaning of this card is not yet in the database.';
  return meaning.general;
}

function getLovePositionText(card: ResolvedSpreadCard, lang: Lang): string {
  const meaning = meaningsFor(lang)[card.card.id];
  if (!meaning) return `${card.card.name}: ${lang === 'ru' ? 'значение отсутствует в базе.' : lang === 'es' ? 'el significado no está en la base.' : 'meaning not in database.'}`;
  const orientation = card.isReversed ? meaning.reversed : meaning.upright;
  return `${card.card.name} ${getOrientationLabel(card, lang)}. ${meaning.love} ${orientation}`;
}

function getSuitAnalysis(
  cards: readonly ResolvedSpreadCard[],
  context: 'love' | 'career' | 'default',
  lang: Lang,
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
    return SUIT_DESCRIPTIONS[dominantSuit].default[lang];
  }

  return SUIT_DESCRIPTIONS[dominantSuit][context][lang];
}

function getMajorArcanaAnalysis(cards: readonly ResolvedSpreadCard[], lang: Lang): string {
  const majorCount = cards.filter((item) => item.card.arcana === 'major').length;
  const total = cards.length;

  if (majorCount === total) {
    return lang === 'ru'
      ? 'Все карты относятся к Старшим Арканам. Символически это подчёркивает особую значимость происходящего и важность принимаемых решений.'
      : lang === 'es'
        ? 'Todas las cartas pertenecen a los Arcanos Mayores. Simbólicamente esto resalta el especial significado de lo que ocurre y la importancia de las decisiones tomadas.'
        : 'All cards belong to Major Arcana. Symbolically this emphasizes the special significance of what is happening and the importance of decisions made.';
  }
  if (majorCount >= Math.ceil(total * 0.5)) {
    return lang === 'ru'
      ? `В раскладе ${majorCount} Старших Аркана. Это выделяет ключевые жизненные темы, заметно влияющие на общую картину.`
      : lang === 'es'
        ? `En la tirada hay ${majorCount} Arcanos Mayores. Esto resalta los temas clave de la vida que influyen notablemente en el panorama general.`
        : `The spread has ${majorCount} Major Arcana. This highlights key life themes that noticeably affect the overall picture.`;
  }
  if (majorCount >= 1) {
    return lang === 'ru'
      ? 'Старшие Арканы в раскладе расставляют смысловые акценты среди повседневных событий.'
      : lang === 'es'
        ? 'Los Arcanos Mayores en la tirada establecen acentos semánticos entre los eventos cotidianos.'
        : 'Major Arcana in the spread place semantic accents among everyday events.';
  }
  return lang === 'ru'
    ? 'Расклад состоит из Младших Арканов — внимание сосредоточено на повседневных действиях, решениях и конкретных обстоятельствах.'
    : lang === 'es'
      ? 'La tirada consiste en Arcanos Menores — la atención se centra en las acciones, decisiones y circunstancias cotidianas concretas.'
      : 'The spread consists of Minor Arcana — attention is focused on everyday actions, decisions, and specific circumstances.';
}

function getReversedAnalysis(cards: readonly ResolvedSpreadCard[], lang: Lang): string {
  const reversedCount = cards.filter((item) => item.isReversed).length;
  const total = cards.length;

  if (reversedCount === total) {
    return lang === 'ru'
      ? 'Все карты перевёрнуты. Стоит уделить внимание внутренним противоречиям, невысказанным сомнениям и ситуациям, требующим переосмысления.'
      : lang === 'es'
        ? 'Todas las cartas están invertidas. Vale la pena prestar atención a contradicciones internas, dudas no expresadas y situaciones que requieren replanteamiento.'
        : 'All cards are reversed. Pay attention to internal contradictions, unspoken doubts, and situations requiring rethinking.';
  }
  if (reversedCount >= Math.ceil(total * 0.5)) {
    return lang === 'ru'
      ? 'Большинство карт перевёрнуты. Сейчас важнее разобраться с внутренними переживаниями и препятствиями, чем торопить события.'
      : lang === 'es'
        ? 'La mayoría de las cartas están invertidas. Ahora es más importante entender las experiencias internas y los obstáculos que apresurar los eventos.'
        : 'Most cards are reversed. It is more important now to understand inner experiences and obstacles than to rush events.';
  }
  if (reversedCount >= 1) {
    return lang === 'ru'
      ? `Перевёрнутых карт: ${reversedCount} из ${total}. Они указывают на области, где возможны задержки или требуется дополнительная внимательность.`
      : lang === 'es'
        ? `Cartas invertidas: ${reversedCount} de ${total}. Indican áreas donde pueden haber demoras o se requiere atención adicional.`
        : `Reversed cards: ${reversedCount} of ${total}. They point to areas where delays may occur or extra attention is needed.`;
  }
  return lang === 'ru'
    ? 'Все карты легли прямо — их символические темы проявляются открыто и ясно.'
    : lang === 'es'
      ? 'Todas las cayeron derechas — sus temas simbólicos se manifiestan abierta y claramente.'
      : 'All cards are upright — their symbolic themes manifest openly and clearly.';
}

function getPairAnalysis(first: ResolvedSpreadCard, second: ResolvedSpreadCard, lang: Lang): string[] {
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
      .map((theme) => THEME_LABELS[lang][theme])
      .filter((label): label is string => Boolean(label))
      .join(', ');

    if (first.isReversed || second.isReversed) {
      paragraphs.push(
        lang === 'ru'
          ? `В обеих картах повторяется тема: ${names}. Перевёрнутое положение одной из них указывает на внутреннее сопротивление или задержки в этой сфере.`
          : lang === 'es'
            ? `En ambas cartas se repite el tema: ${names}. La posición invertida de una de ellas indica resistencia interna o demoras en este ámbito.`
            : `The theme ${names} repeats in both cards. The reversed position of one indicates inner resistance or delays in this sphere.`,
      );
    } else {
      paragraphs.push(
        lang === 'ru'
          ? `Обе карты подчёркивают тему «${names}», усиливая её значение в текущей ситуации.`
          : lang === 'es'
            ? `Ambas cartas enfatizan el tema «${names}», intensificando su significado en la situación actual.`
            : `Both cards emphasize the theme “${names}”, enhancing its meaning in the current situation.`,
      );
    }
  }

  if (transition) {
    paragraphs.push(
      first.isReversed || second.isReversed
        ? lang === 'ru'
          ? `${transition.text.ru} Однако перевёрнутое положение одной из карт говорит о том, что путь потребует терпения.`
          : lang === 'es'
            ? `${transition.text.es} Sin embargo, la posición invertida de una de las cartas indica que el camino requerirá paciencia.`
            : `${transition.text.en} However, the reversed position of one of the cards indicates that the path will require patience.`
        : transition.text[lang],
    );
  }

  if (paragraphs.length === 0) {
    paragraphs.push(
      lang === 'ru'
        ? `Карты «${first.card.name}» и «${second.card.name}» раскрывают разные грани ситуации: первая задаёт исходный контекст, а вторая показывает условия, способные его изменить.`
        : lang === 'es'
          ? `Las cartas «${first.card.name}» y «${second.card.name}» revelan diferentes aspectos de la situación: la primera establece el contexto inicial y la segunda muestra condiciones que pueden cambiarlo.`
          : `The cards “${first.card.name}” and “${second.card.name}” reveal different facets of the situation: the first sets the initial context, and the second shows conditions that can change it.`,
    );
  }

  return paragraphs;
}

function getProfileAnalysis(cards: readonly ResolvedSpreadCard[], lang: Lang): string {
  const positiveCount = cards.filter((item) => cardThemes[item.card.id]?.positive).length;
  const challengingCount = cards.filter((item) => cardThemes[item.card.id]?.challenging).length;

  if (positiveCount >= 2 && challengingCount >= 2) {
    return lang === 'ru'
      ? 'В раскладе сочетаются поддерживающие и напряжённые темы: перспективы для развития соседствуют с вопросами, которые нельзя игнорировать.'
      : lang === 'es'
        ? 'En la tirada se combinan temas de apoyo y tensos: las perspectivas de desarrollo coexisten con preguntas que no se pueden ignorar.'
        : 'The spread combines supportive and tense themes: development prospects coexist with issues that cannot be ignored.';
  }
  if (challengingCount >= 2) {
    return lang === 'ru'
      ? 'В раскладе преобладают непростые темы. Сейчас особенно важно сохранять личные границы и не принимать поспешных решений под влиянием эмоций.'
      : lang === 'es'
        ? 'En la tirada predominan los temas difíciles. Ahora es especialmente importante mantener los límites personales y no tomar decisiones apresuradas bajo la influencia de las emociones.'
        : 'The spread predominantly features difficult themes. It is especially important now to maintain personal boundaries and not make hasty decisions under emotional influence.';
  }
  if (positiveCount >= 2) {
    return lang === 'ru'
      ? 'В раскладе преобладают поддерживающие темы — это благоприятный символический фон для взаимопонимания и постепенного развития.'
      : lang === 'es'
        ? 'En la tirada predominan los temas de apoyo — es un trasfondo simbólico favorable para la comprensión mutua y el desarrollo gradual.'
        : 'The spread predominantly features supportive themes — a favorable symbolic background for mutual understanding and gradual development.';
  }
  return lang === 'ru'
    ? 'Карты отражают сочетание разных обстоятельств. Итог во многом зависит от твоих осознанных шагов.'
    : lang === 'es'
      ? 'Las cartas reflejan una combinación de diferentes circunstancias. El resultado depende en gran medida de tus pasos conscientes.'
      : 'The cards reflect a combination of different circumstances. The outcome largely depends on your conscious steps.';
}

function generateLoveReading(cards: readonly ResolvedSpreadCard[], lang: Lang): SpreadReadingResult {
  const [current, hidden, future] = cards;

  return {
    heading: lang === 'ru' ? 'Что говорят карты вместе' : lang === 'es' ? 'Lo que dicen las cartas juntas' : 'What the cards say together',
    subheading: lang === 'ru' ? 'Соединим значения трёх карт и посмотрим, какую историю они рассказывают.' : lang === 'es' ? 'Conectemos los significados de las tres cartas y veamos qué historia cuentan.' : 'Let us join the meanings of three cards and see what story they tell.',
    sections: [
      {
        id: 'overall',
        title: lang === 'ru' ? 'Общая картина' : lang === 'es' ? 'Panorama general' : 'Overall picture',
        paragraphs: [
          lang === 'ru'
            ? 'Расклад рассматривает отношения как последовательность трёх связанных этапов: нынешнее положение, скрытые обстоятельства и возможное направление развития.'
            : lang === 'es'
              ? 'La tirada considera las relaciones como una secuencia de tres etapas vinculadas: la situación actual, las circunstancias ocultas y el posible desarrollo.'
              : 'The spread considers relationships as a sequence of three linked stages: current situation, hidden circumstances, and possible direction of development.',
          getSuitAnalysis(cards, 'love', lang),
          getMajorArcanaAnalysis(cards, lang),
          getReversedAnalysis(cards, lang),
          getProfileAnalysis(cards, lang),
        ],
      },
      {
        id: 'hidden',
        title: lang === 'ru' ? 'Скрытая сторона' : lang === 'es' ? 'Lado oculto' : 'Hidden side',
        paragraphs: [
          lang === 'ru' ? `Вторая карта — «${hidden.card.name}».` : lang === `es` ? `La segunda carta — «${hidden.card.name}».` : `The second card — “${hidden.card.name}”.`,
          getLovePositionText(hidden, lang),
          ...getPairAnalysis(current, hidden, lang),
        ],
      },
      {
        id: 'development',
        title: lang === 'ru' ? 'Возможное развитие' : lang === 'es' ? 'Desarrollo posible' : 'Possible development',
        paragraphs: [
          lang === 'ru' ? `Третья карта — «${future.card.name}».` : lang === `es` ? `La tercera carta — «${future.card.name}».` : `The third card — “${future.card.name}”.`,
          getLovePositionText(future, lang),
          ...getPairAnalysis(hidden, future, lang),
          lang === 'ru'
            ? 'Это символическое направление, а не обещание конкретного события. Реальное развитие зависит от поступков и диалога.'
            : lang === 'es'
              ? 'Esto es una dirección simbólica, no una promesa de un evento específico. El desarrollo real depende de las acciones y el diálogo.'
              : 'This is a symbolic direction, not a promise of a specific event. Real development depends on actions and dialogue.',
        ],
      },
      {
        id: 'advice',
        title: lang === 'ru' ? 'Главный совет' : lang === 'es' ? 'Consejo principal' : 'Main advice',
        isAdvice: true,
        paragraphs: [
          lang === 'ru' ? `«${current.card.name}»: ${meaningsFor(lang)[current.card.id]?.love ?? ''}` : lang === 'es' ? `«${current.card.name}»: ${meaningsFor(lang)[current.card.id]?.love ?? ''}` : `“${current.card.name}”: ${meaningsFor(lang)[current.card.id]?.love ?? ''}`,
          lang === 'ru' ? `«${hidden.card.name}»: ${meaningsFor(lang)[hidden.card.id]?.love ?? ''}` : lang === 'es' ? `«${hidden.card.name}»: ${meaningsFor(lang)[hidden.card.id]?.love ?? ''}` : `“${hidden.card.name}”: ${meaningsFor(lang)[hidden.card.id]?.love ?? ''}`,
          lang === 'ru' ? `«${future.card.name}»: ${meaningsFor(lang)[future.card.id]?.love ?? ''}` : lang === 'es' ? `«${future.card.name}»: ${meaningsFor(lang)[future.card.id]?.love ?? ''}` : `“${future.card.name}”: ${meaningsFor(lang)[future.card.id]?.love ?? ''}`,
          lang === 'ru'
            ? 'Используй расклад как повод прояснить собственные ожидания, обратить внимание на реальные поступки и при необходимости поговорить открыто.'
            : lang === 'es'
              ? 'Usa la tirada como pretexto para aclarar tus propias expectativas, prestar atención a las acciones reales y, si es necesario, hablar abiertamente.'
              : 'Use the spread as an opportunity to clarify your own expectations, pay attention to real actions, and if necessary talk openly.',
        ],
      },
    ],
  };
}

function generateQuestionReading(
  cards: readonly ResolvedSpreadCard[],
  question: string,
  lang: Lang,
): SpreadReadingResult {
  const [situation, hidden, outcome] = cards;

  return {
    heading: lang === 'ru' ? 'Что говорят карты вместе' : lang === 'es' ? 'Lo que dicen las cartas juntas' : 'What the cards say together',
    subheading: lang === 'ru' ? 'Рассмотрим твой вопрос через сочетание трёх карт и их положений.' : lang === 'es' ? 'Consideremos tu pregunta a través de la combinación de tres cartas y sus posiciones.' : 'Let us consider your question through the combination of three cards and their positions.',
    sections: [
      {
        id: 'overall',
        title: lang === 'ru' ? 'Общая картина' : lang === 'es' ? 'Panorama general' : 'Overall picture',
        paragraphs: [
          question
            ? lang === 'ru'
              ? `Твой вопрос: «${question}»`
              : lang === 'es'
                ? `Tu pregunta: «${question}»`
                : `Your question: “${question}”`
            : lang === 'ru'
              ? 'Фокус расклада — поиск ясности в волнующей ситуации.'
              : lang === 'es'
                ? 'El enfoque de la tirada es buscar claridad en la situación que te preocupa.'
                : 'The focus of the spread is seeking clarity in the troubling situation.',
          lang === 'ru'
            ? `В основе лежит карта «${situation.card.name}», дополненная скрытыми факторами карты «${hidden.card.name}» и вектором карты «${outcome.card.name}».`
            : lang === 'es'
              ? `En la base está la carta «${situation.card.name}», complementada por los factores ocultos de la carta «${hidden.card.name}» y el vector de la carta «${outcome.card.name}».`
              : `The basis is the card “${situation.card.name}”, supplemented by hidden factors of the card “${hidden.card.name}” and the vector of the card “${outcome.card.name}”.`,
          getSuitAnalysis(cards, 'default', lang),
          getMajorArcanaAnalysis(cards, lang),
          getReversedAnalysis(cards, lang),
        ],
      },
      {
        id: 'answer',
        title: lang === 'ru' ? 'Возможный ответ' : lang === 'es' ? 'Respuesta posible' : 'Possible answer',
        paragraphs: [
          lang === 'ru'
            ? `Ключевая карта ответа — «${outcome.card.name}» (${getOrientationLabel(outcome, lang)}).`
            : lang === 'es'
              ? `La carta clave de respuesta — «${outcome.card.name}» (${getOrientationLabel(outcome, lang)}).`
              : `The key answer card — “${outcome.card.name}” (${getOrientationLabel(outcome, lang)}).`,
          getCardGeneralText(outcome, lang),
          getCardOrientationText(outcome, lang),
        ],
      },
      {
        id: 'advice',
        title: lang === 'ru' ? 'На что обратить внимание' : lang === 'es' ? 'En qué prestar atención' : 'What to pay attention to',
        isAdvice: true,
        paragraphs: [
          lang === 'ru'
            ? `Основа («${situation.card.name}»): ${getCardOrientationText(situation, lang)}`
            : lang === 'es'
              ? `Base («${situation.card.name}»): ${getCardOrientationText(situation, lang)}`
              : `Foundation (“${situation.card.name}”): ${getCardOrientationText(situation, lang)}`,
          lang === 'ru'
            ? `Скрытый фактор («${hidden.card.name}»): ${getCardOrientationText(hidden, lang)}`
            : lang === 'es'
              ? `Factor oculto («${hidden.card.name}»): ${getCardOrientationText(hidden, lang)}`
              : `Hidden factor (“${hidden.card.name}”): ${getCardOrientationText(hidden, lang)}`,
          lang === 'ru'
            ? `Вектор («${outcome.card.name}»): ${getCardOrientationText(outcome, lang)}`
            : lang === 'es'
              ? `Vector («${outcome.card.name}»): ${getCardOrientationText(outcome, lang)}`
              : `Vector (“${outcome.card.name}”): ${getCardOrientationText(outcome, lang)}`,
          lang === 'ru'
            ? 'Используй расклад как свежий взгляд на задачу — окончательное решение всегда остаётся за тобой.'
            : lang === 'es'
              ? 'Usa la tirada como una visión fresca de la tarea — la decisión final siempre permanece contigo.'
              : 'Use the spread as a fresh look at the task — the final decision always remains yours.',
        ],
      },
    ],
  };
}

function generatePositionalReading(
  spread: SpreadDefinition,
  cards: readonly ResolvedSpreadCard[],
  context: 'career' | 'default',
  lang: Lang,
): SpreadReadingResult {
  const sections: InterpretationSection[] = [
    {
      id: 'overall',
      title: lang === 'ru' ? 'Общая картина' : lang === 'es' ? 'Panorama general' : 'Overall picture',
      paragraphs: [
        spread.description,
        getSuitAnalysis(cards, context, lang),
        getMajorArcanaAnalysis(cards, lang),
        getReversedAnalysis(cards, lang),
      ],
    },
    ...spread.positions.map((pos, index) => {
      const selected = cards[index];
      const meaning = meaningsFor(lang)[selected.card.id];
      const paragraphs = [
        lang === 'ru'
          ? `${selected.card.name} (${getOrientationLabel(selected, lang)}).`
          : lang === 'es'
            ? `${selected.card.name} (${getOrientationLabel(selected, lang)}).`
            : `${selected.card.name} (${getOrientationLabel(selected, lang)}).`,
        context === 'career' && meaning?.career ? meaning.career : getCardGeneralText(selected, lang),
        getCardOrientationText(selected, lang),
      ];
      if (pos.advice) {
        paragraphs.push(lang === 'ru' ? `Практический ориентир: ${pos.advice}` : lang === 'es' ? `Referencia práctica: ${pos.advice}` : `Practical guideline: ${pos.advice}`);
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
    heading: lang === 'ru' ? `${spread.title}: разбор расклада` : lang === 'es' ? `${spread.title}: análisis de la tirada` : `${spread.title}: spread analysis`,
    subheading: lang === 'ru' ? `Подробное толкование всех ${spread.cardCount} позиций и общего баланса карт.` : lang === 'es' ? `Interpretación detallada de todas las ${spread.cardCount} posiciones y el equilibrio general de las cartas.` : `Detailed interpretation of all ${spread.cardCount} positions and overall card balance.`,
    sections,
  };
}

export function generateSpreadInterpretation(
  spreadId: SpreadDefinition['id'],
  cards: readonly ResolvedSpreadCard[],
  question = '',
  lang: Lang = 'en',
): SpreadReadingResult {
  const spread = getSpreadById(spreadId);
  if (cards.length !== spread.cardCount) {
    throw new Error(
      lang === 'ru'
        ? `Для расклада «${spread.title}» необходимо ровно ${spread.cardCount} карт.`
        : lang === 'es'
          ? `Para la tirada «${spread.title}» se necesitan exactamente ${spread.cardCount} cartas.`
          : `The spread “${spread.title}” requires exactly ${spread.cardCount} cards.`,
    );
  }

  switch (spreadId) {
    case 'love':
      return generateLoveReading(cards, lang);
    case 'question':
      return generateQuestionReading(cards, question.trim(), lang);
    case 'career':
      return generatePositionalReading(spread, cards, 'career', lang);
    case 'time':
    case 'celtic':
      return generatePositionalReading(spread, cards, 'default', lang);
  }
}
