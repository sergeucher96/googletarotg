export const zodiacTextEn: Record<
  string,
  {
    name: string;
    latinName: string;
    dateRange: string;
    element: string;
    rulingPlanet: string;
    strengths: [string, string];
    weaknesses: [string, string];
    constellationSummary: string;
    archetypeNote: string;
  }
> = {
  aries: {
    name: 'Aries',
    latinName: 'Aries',
    dateRange: 'March 21 – April 19',
    element: 'Fire',
    rulingPlanet: 'Mars',
    strengths: ['Determination', 'Directness'],
    weaknesses: ['Impulsiveness', 'Impatience'],
    constellationSummary:
      'A northern constellation led by the bright star Hamal — symbol of the pioneer, clear will, and decisive impulse.',
    archetypeNote:
      'The Emperor arcana gives Aries the ability to turn bold impulse into stable order and personal leadership.',
  },
  taurus: {
    name: 'Taurus',
    latinName: 'Taurus',
    dateRange: 'April 20 – May 20',
    element: 'Earth',
    rulingPlanet: 'Venus',
    strengths: ['Persuasiveness', 'Logic'],
    weaknesses: ['Stubbornness', 'Anxiety'],
    constellationSummary:
      'An ancient zodiac constellation with the orange giant Aldebaran and the Pleiades cluster — keeper of values and earthly support.',
    archetypeNote:
      'The Hierophant connects Taurus with deep wisdom, fidelity to principles, and calm creation.',
  },
  gemini: {
    name: 'Gemini',
    latinName: 'Gemini',
    dateRange: 'May 21 – June 20',
    element: 'Air',
    rulingPlanet: 'Mercury',
    strengths: ['Mental Flexibility', 'Charm'],
    weaknesses: ['Distractibility', 'Doubt'],
    constellationSummary:
      'Two parallel chains of stars crowned by Castor and Pollux — a celestial sign of dialogue, choice, and lively exchange of ideas.',
    archetypeNote:
      'The Lovers arcana reflects Gemini\'s ability to unite opposites and make a conscious choice with both heart and mind.',
  },
  cancer: {
    name: 'Cancer',
    latinName: 'Cancer',
    dateRange: 'June 21 – July 22',
    element: 'Water',
    rulingPlanet: 'Moon',
    strengths: ['Empathy', 'Resilience'],
    weaknesses: ['Touchiness', 'Withdrawal'],
    constellationSummary:
      'A quiet constellation with the Beehive Cluster at its center — symbol of inner protection, intuitive memory, and movement under the Moon\'s mantle.',
    archetypeNote:
      'The Chariot reveals Cancer\'s hidden strength: gentleness of feeling combined with incredible determination.',
  },
  leo: {
    name: 'Leo',
    latinName: 'Leo',
    dateRange: 'July 23 – August 22',
    element: 'Fire',
    rulingPlanet: 'Sun',
    strengths: ['Generosity', 'Charisma'],
    weaknesses: ['Pride', 'Dramatization'],
    constellationSummary:
      'The Sickle and Triangle of the constellation led by the royal star Regulus and Denebola — an image of dignity, warmth, and generosity.',
    archetypeNote:
      'The Strength arcana reveals Leo\'s true nature: not pressure, but calm confidence and nobility of spirit.',
  },
  virgo: {
    name: 'Virgo',
    latinName: 'Virgo',
    dateRange: 'August 23 – September 22',
    element: 'Earth',
    rulingPlanet: 'Mercury',
    strengths: ['Precision', 'Observation'],
    weaknesses: ['Perfectionism', 'Self-Criticism'],
    constellationSummary:
      'One of the largest constellations in the sky with the blue-white star Spica — a sign of clarity, discernment of detail, and quiet mastery.',
    archetypeNote:
      'The Hermit symbolizes Virgo\'s ability to see the essence of things without fuss and illuminate the path with precise knowledge.',
  },
  libra: {
    name: 'Libra',
    latinName: 'Libra',
    dateRange: 'September 23 – October 22',
    element: 'Air',
    rulingPlanet: 'Venus',
    strengths: ['Diplomacy', 'Sense of Balance'],
    weaknesses: ['Indecisiveness', 'Dependence on Others\' Opinions'],
    constellationSummary:
      'A quadrilateral of stars with Zubenelgenubi and Zubeneschamali — the only inanimate constellation of the Zodiac, a benchmark of equilibrium.',
    archetypeNote:
      'The Justice arcana reflects Libra\'s gift for weighing motives, restoring harmony, and acting with integrity.',
  },
  scorpio: {
    name: 'Scorpio',
    latinName: 'Scorpius',
    dateRange: 'October 23 – November 21',
    element: 'Water',
    rulingPlanet: 'Pluto',
    strengths: ['Insight', 'Depth'],
    weaknesses: ['Suspicion', 'Secretiveness'],
    constellationSummary:
      'An expressive arc of stars with the supergiant Antares at its heart — a constellation of deep transformations, honesty, and renewal.',
    archetypeNote:
      'The Death arcana allied with Scorpio means not an end, but the courageous shedding of the outlived for the sake of true power.',
  },
  sagittarius: {
    name: 'Sagittarius',
    latinName: 'Sagittarius',
    dateRange: 'November 22 – December 21',
    element: 'Fire',
    rulingPlanet: 'Jupiter',
    strengths: ['Broad Perspective', 'Optimism'],
    weaknesses: ['Hastiness', 'Bluntness'],
    constellationSummary:
      'A constellation against the background of the Milky Way center with the "Teapot" asterism and the star Kaus Australis — aspiration beyond the horizon.',
    archetypeNote:
      'Temperance unites Sagittarius\'s fire with the alchemy of meaning: the ability to aim far while maintaining inner balance.',
  },
  capricorn: {
    name: 'Capricorn',
    latinName: 'Capricornus',
    dateRange: 'December 22 – January 19',
    element: 'Earth',
    rulingPlanet: 'Saturn',
    strengths: ['Endurance', 'Strategy'],
    weaknesses: ['Rigidity', 'Workaholism'],
    constellationSummary:
      'A large celestial triangle with the stars Deneb Algedi and Dabih — a symbol of ambition, endurance, and ascent to the summit.',
    archetypeNote:
      'In classic Tarot, Arcana XV teaches Capricorn to recognize true ambitions and free themselves from unnecessary shackles.',
  },
  aquarius: {
    name: 'Aquarius',
    latinName: 'Aquarius',
    dateRange: 'January 20 – February 18',
    element: 'Air',
    rulingPlanet: 'Uranus',
    strengths: ['Originality', 'Independence'],
    weaknesses: ['Detachment', 'Retreating into Thoughts'],
    constellationSummary:
      'A spacious constellation with the stars Sadalsuud and Sadalmelik — a celestial vessel pouring forth a pure stream of renewal.',
    archetypeNote:
      'The Star arcana grants Aquarius inspiration, clarity of the future, and faith in their own unconventional path.',
  },
  pisces: {
    name: 'Pisces',
    latinName: 'Pisces',
    dateRange: 'February 19 – March 20',
    element: 'Water',
    rulingPlanet: 'Neptune',
    strengths: ['Intuition', 'Subtlety'],
    weaknesses: ['Illusions', 'Scattered Focus'],
    constellationSummary:
      'Two threads of stars joined by the knot of Alrescha — a sign of deep imagination, dreams, and subtle sensing of the world.',
    archetypeNote:
      'The Moon arcana helps Pisces trust their subtle intuition and discern truth behind the veil of images.',
  },
};

export const elementLabelsEn = {
  fire: 'Fire',
  earth: 'Earth',
  air: 'Air',
  water: 'Water',
} as const;

export const dailyPoolsEn = {
  focus: [
    'Today it\'s better to rely on a calm rhythm and not force events — an important sign will show in the details.',
    'The day favors an honest conversation with yourself and setting priorities without unnecessary noise.',
    'A good moment to finish a postponed matter and free up space for a new cycle.',
    'Your intuition is more accurate than any calculation today — trust the first clear impulse.',
    'A good day to strengthen your foundation: small but consistent steps will bring a noticeable result.',
    'Don\'t rush to make a final decision in the heat of the moment — look at the situation from the height of several weeks.',
    'Attention to detail will help you see a hidden opportunity where the path previously seemed closed.',
    'The day\'s energy supports a creative approach and stepping outside the usual scenario.',
  ],
  love: [
    'In relationships, warm presence and sincere interest without things left unsaid are valued.',
    'Take a step closer through a gentle question — your partner or loved one is open to dialogue right now.',
    'Allow yourself a bit more spontaneity: a joint walk or a gesture of attention will dissolve accumulated distance.',
    'A good day to listen to your own boundaries and gently define what matters to you.',
    'Old memories or a random message may remind you of an unfinished emotional matter.',
    'Calm honesty brings you closer today more than beautiful but vague promises.',
  ],
  work: [
    'Focus on one key task instead of scattering across dozens of small ones.',
    'Negotiations and correspondence will go more productively if you formulate a clear goal in advance.',
    'A practical review of plans and resources will help avoid unnecessary energy expenditure.',
    'Don\'t be afraid to propose an unconventional solution — a fresh perspective will be noticed.',
    'A suitable time to bring order to documents, budget, and work agreements.',
    'Collaboration with someone of a different element will yield an unexpectedly strong result.',
  ],
  affirmation: [
    'I see the essential beyond the bustle and choose a clear step.',
    'My calm sets the right rhythm for today.',
    'I trust my experience and remain open to new answers.',
    'There is enough support within me to endure any change.',
    'I act in time, with care, and in agreement with myself.',
    'Every choice today leads me to greater inner clarity.',
  ],
  challenge: [
    'Tests of patience may lie ahead — keep your focus on the main thing.',
    'Don\'t take someone else\'s rush personally and maintain your own calm pace.',
    'Avoid harsh words in the first half of the day — clarity will come closer to evening.',
    'Better to clarify details once than to redo from scratch later.',
    'Listen to fatigue signals and switch attention in time.',
    'A hidden detail will reveal itself if you don\'t force events.',
  ],
} as const;

export const ritualTipsEn: Record<
  'fire' | 'earth' | 'air' | 'water',
  { tipTitle: string; tipBody: string }
> = {
  fire: {
    tipTitle: 'Tame the Tempo Before the Leap',
    tipBody:
      'Your element gives a quick impulse, but today the one who first verifies the direction and then acts wins.',
  },
  earth: {
    tipTitle: 'Support in Simple Things',
    tipBody:
      'Ground yourself through order around you and an unhurried conversation: a practical step will bring more peace than long deliberation.',
  },
  air: {
    tipTitle: 'Write Down the Excess Noise',
    tipBody:
      'When there are too many thoughts, transfer your three main tasks to paper — your true goal will immediately become visible.',
  },
  water: {
    tipTitle: 'Guard Your Personal Boundaries',
    tipBody:
      'Today you are especially sensitive to others\' moods. Leave fifteen minutes of silence between meetings.',
  },
};

export const doDontEn = {
  do: [
    'Set one main morning task',
    'Answer an important personal question honestly',
    'Walk in fresh air without a screen',
    'Sort out one postponed financial or work matter',
    'Thank yourself for the step you\'ve already taken',
  ],
  dont: [
    'Argue out of stubbornness for the last word',
    'Make major financial decisions on emotions',
    'Promise extra just to avoid a pause',
    'Postpone rest when attention has already scattered',
    'Compare your path\'s pace with someone else\'s schedule',
  ],
} as const;

export const magicBallEn: {
  tone: 'yes' | 'neutral' | 'wait';
  headline: string;
  detail: string;
}[] = [
  {
    tone: 'yes',
    headline: 'The Signs Align in Your Favor',
    detail: 'If you already feel inner agreement — take the first step without unnecessary doubts.',
  },
  {
    tone: 'yes',
    headline: 'Yes, the Path Is Open',
    detail: 'Support will come through an unexpected conversation or a detail you haven\'t relied on before.',
  },
  {
    tone: 'yes',
    headline: 'Boldly Choose to Move Forward',
    detail: 'Now is a favorable moment to show initiative and state your position clearly.',
  },
  {
    tone: 'neutral',
    headline: 'The Answer Depends on Your Sincerity',
    detail: 'Remove the attempt to please or guess others\' expectations — then the right option will become obvious.',
  },
  {
    tone: 'neutral',
    headline: 'Look at the Details for One More Day',
    detail: 'The situation is in the process of restructuring: soon a new fact will emerge that simplifies the choice.',
  },
  {
    tone: 'wait',
    headline: 'Don\'t Rush Events Right Now',
    detail: 'A pause will save you from unnecessary effort. Return to this question after a calm sleep.',
  },
  {
    tone: 'wait',
    headline: 'Time to Reconsider the Formulation',
    detail: 'Perhaps another, more important desire for you is hidden behind this question.',
  },
  {
    tone: 'yes',
    headline: 'The Chance Is Higher Than It Seems',
    detail: 'Trust your experience and don\'t undervalue your own skills — the support is already in your hands.',
  },
];

export const lunarPhasesEn: {
  maxRatio: number;
  phaseName: string;
  tarotAdvice: string;
}[] = [
  {
    maxRatio: 0.04,
    phaseName: 'New Moon',
    tarotAdvice:
      'A point of silence and intention. Best to ask one clear question about a new stage and not rush actions.',
  },
  {
    maxRatio: 0.22,
    phaseName: 'Waxing Crescent',
    tarotAdvice:
      'Time for first steps and gathering momentum. Cards show resources and growth points well.',
  },
  {
    maxRatio: 0.28,
    phaseName: 'First Quarter',
    tarotAdvice:
      'A phase of testing decisions for strength. Do a spread on path choice or overcoming obstacles.',
  },
  {
    maxRatio: 0.46,
    phaseName: 'Waxing Gibbous',
    tarotAdvice:
      'Energy is increasing: spreads for development of relationships, finances, and active projects are favored.',
  },
  {
    maxRatio: 0.54,
    phaseName: 'Full Moon',
    tarotAdvice:
      'Peak clarity and emotions. The hidden comes to the surface — the best time for a deep Celtic Cross.',
  },
  {
    maxRatio: 0.72,
    phaseName: 'Waning Gibbous',
    tarotAdvice:
      'Time for reflecting on experience and gently letting go of the unnecessary. A card of the day will help separate the important from the bustle.',
  },
  {
    maxRatio: 0.78,
    phaseName: 'Last Quarter',
    tarotAdvice:
      'Time to sum up the cycle and clarify unspoken matters in business or relationships.',
  },
  {
    maxRatio: 1,
    phaseName: 'Waning Crescent',
    tarotAdvice:
      'Completion of the lunar cycle: conserve energy, finish what was started, and observe signs without haste.',
  },
];