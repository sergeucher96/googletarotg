import { cardMeanings } from '../data/cardMeanings';
import { ArrowRight, Gem, SlidersHorizontal, Sparkles, User } from 'lucide-react';
import { useMemo, useState } from 'react';
import TarotCardVisual from '../components/TarotCardVisual';
import DailyInsightModal, { type DailyGuidanceSection } from '../components/DailyInsightModal';
import MagicBallModal from '../components/MagicBallModal';
import QuickSetupModal from '../components/QuickSetupModal';
import {
  CardCornerWave,
  HoroscopeSunCrescentEmblem,
  NatalChartOrbitalEmblem,
} from '../components/ReferenceEmblems';
import {
  calculateBirthArcana,
  getDailyHoroscope,
  getDailyRitualGuidance,
  getLunarPhaseInfo,
  getZodiacSignById,
} from '../data/astrology';
import {
  DAILY_EMBLEM_IMAGE,
  HERO_BANNER_IMAGE,
  MAGIC_BALL_IMAGE,
  RITUAL_CANDLE_IMAGE,
  RITUAL_DO_DONTS_IMAGE,
  RITUAL_TIPS_IMAGE,
  SPREADS_STILL_LIFE_IMAGE,
  getCardById,
} from '../data/cards';
import { formatRussianDate, getTodayIsoDate } from '../services/deckService';
import { useNavigationStore } from '../store/useNavigationStore';
import { useTarotStore } from '../store/useTarotStore';

export default function HomePage() {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [activeGuidance, setActiveGuidance] = useState<DailyGuidanceSection | null>(null);
  const [isMagicBallOpen, setIsMagicBallOpen] = useState(false);
  const [isQuickSetupOpen, setIsQuickSetupOpen] = useState(false);

  const navigateToTab = useNavigationStore((s) => s.navigateToTab);
  const openSpread = useNavigationStore((s) => s.openSpread);
  const openAstrology = useNavigationStore((s) => s.openAstrology);

  const userName = useTarotStore((s) => s.userName);
  const zodiacSign = useTarotStore((s) => s.zodiacSign);
  const birthDate = useTarotStore((s) => s.birthDate);
  const getTodayDailyCard = useTarotStore((s) => s.getTodayDailyCard);

  const todayIso = getTodayIsoDate();
  const dailyCardState = useTarotStore((s) => s.dailyCard);
  const savedDaily = dailyCardState && dailyCardState.date === todayIso ? dailyCardState : getTodayDailyCard();
  const dailyCard = savedDaily ? getCardById(savedDaily.cardId) : undefined;
  const horoscope = useMemo(() => getDailyHoroscope(zodiacSign), [zodiacSign]);
  const lunar = useMemo(() => getLunarPhaseInfo(), []);
  const ritualGuidance = useMemo(
    () => getDailyRitualGuidance(zodiacSign, lunar),
    [zodiacSign, lunar],
  );

  const shadowSignA = getZodiacSignById(horoscope.sign.shadowSigns[0]);
  const shadowSignB = getZodiacSignById(horoscope.sign.shadowSigns[1]);

  const birthProfile = useMemo(
    () => (birthDate ? calculateBirthArcana(birthDate) : null),
    [birthDate],
  );
  const personalArcana = birthProfile
    ? getCardById(birthProfile.personalityArcanaId)
    : undefined;

  const markImageFailed = (key: string) => {
    setFailedImages((prev) => ({ ...prev, [key]: true }));
  };

  const quickStoryCards: ReadonlyArray<{
    id: string;
    label: string;
    sublabel?: string;
    image: string;
    onClick: () => void;
  }> = [
    {
      id: 'daily-card',
      label: 'Карта дня',
      sublabel: dailyCard ? dailyCard.name : undefined,
      image: HERO_BANNER_IMAGE,
      onClick: () => openSpread('daily'),
    },
    {
      id: 'daily-tips',
      label: 'Совет дня',
      image: RITUAL_TIPS_IMAGE,
      onClick: () => setActiveGuidance('tips'),
    },
    {
      id: 'rituals',
      label: 'Ритуалы',
      image: RITUAL_CANDLE_IMAGE,
      onClick: () => setActiveGuidance('rituals'),
    },
    {
      id: 'do-donts',
      label: 'Можно и нельзя',
      image: RITUAL_DO_DONTS_IMAGE,
      onClick: () => setActiveGuidance('do-donts'),
    },
  ];

  return (
      <div className="mx-auto flex max-w-4xl flex-col gap-4 pb-4 sm:gap-5">
      <div className="relative hidden overflow-hidden rounded-3xl border border-[#d9bd91]/50 bg-[#0b2136] p-5 shadow-[0_10px_40px_rgba(0,0,0,0.35)] sm:p-6">
        <img
          src={HERO_BANNER_IMAGE}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-35"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#061321]/85 via-[#061321]/55 to-transparent" />
        <div className="relative z-10">
        {savedDaily && dailyCard ? (
          <div className="flex items-center gap-4">
            <TarotCardVisual card={dailyCard} isReversed={savedDaily.isReversed} size="sm" />
            <div>
              <p className="text-sm text-[#e6ca86]">Карта дня</p>
              <p className="font-display text-xl font-semibold text-[#f0e5d2]">{dailyCard.name}</p>
              <p className="mt-1 text-xs text-[#9cb1c0]">
                {savedDaily.isReversed ? 'Перевёрнутая' : 'Прямая'} · {cardMeanings[dailyCard.id]?.general?.slice(0, 80)}
              </p>
            </div>
          </div>
        ) : (
          <div className="text-center">
            <p className="text-sm text-[#e6ca86]">Готов к сегодняшнему раскладу?</p>
            <button
              onClick={() => openSpread('daily')}
              className="mt-2 inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-[#d9bd91] px-5 py-2 text-xs font-semibold text-[#061321] hover:bg-[#ead5a9]"
            >
              Вытянуть карту дня
            </button>
          </div>
        )}
        </div>
      </div>
      {/* Top Personal Greeting Bar (Reference Header Row) */}
      <div className="order-first flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => setIsQuickSetupOpen(true)}
          title="Настроить имя, знак зодиака или дату рождения"
          className="group flex min-h-[40px] items-center gap-2.5 text-left transition-colors"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#1d4862] bg-[#0b2136] text-[#e6ca86] transition-colors group-hover:border-[#4ec6bc]">
            <User className="h-4 w-4" />
          </span>
          <div>
            <p className="font-display text-lg font-semibold text-[#e6ca86] transition-colors group-hover:text-[#f5dfa6] sm:text-2xl">
              Привет, {userName}
            </p>
            <p className="font-mono-nums text-[11px] text-[#8ea5b6]">
              {horoscope.sign.symbol} {horoscope.sign.name} · {formatRussianDate(todayIso)}
            </p>
          </div>
        </button>

        <button
          type="button"
          onClick={() => openAstrology('horoscope')}
          aria-label="Открыть астрологию и Клуб Аркана Плюс"
          className="inline-flex min-h-[38px] items-center gap-2 rounded-xl border border-[#1d4862] bg-[#0b2136] px-3 py-1.5 text-xs font-medium text-[#e6ca86] transition-colors hover:border-[#4ec6bc]/70 hover:bg-[#0f2b45]"
        >
          <Gem className="h-4 w-4 fill-[#e6ca86]/20 text-[#e6ca86]" />
          <span className="hidden sm:inline">Аркана Плюс</span>
        </button>
      </div>

      <section aria-label="Главные разделы" className="space-y-3">
        <button
          type="button"
          onClick={() => openSpread('daily')}
          className="group relative flex min-h-[120px] w-full items-end overflow-hidden rounded-3xl border border-[#d9bd91]/50 bg-[#0b2136] text-left shadow-[0_10px_40px_rgba(0,0,0,0.35)] transition-transform duration-200 hover:-translate-y-0.5 sm:min-h-[140px]"
        >
          <img
            src={DAILY_EMBLEM_IMAGE}
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-50 transition-transform duration-500 group-hover:scale-105"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05111d]/95 via-[#05111d]/45 to-transparent" />
          <div className="relative z-10 flex w-full items-end justify-between gap-3 p-4 sm:p-5">
            <div className="min-w-0">
              <p className="font-display text-2xl font-semibold text-[#f0e5d2]">Карта дня</p>
              <p className="mt-0.5 truncate text-xs text-[#d7e3ea] sm:text-sm">
                {savedDaily && dailyCard
                  ? `${dailyCard.name} · ${savedDaily.isReversed ? 'перевёрнута' : 'прямая'}`
                  : 'Вытянуть карту на сегодня'}
              </p>
            </div>
            {savedDaily && dailyCard ? (
              <TarotCardVisual card={dailyCard} isReversed={savedDaily.isReversed} size="sm" />
            ) : (
              <span className="inline-flex min-h-[36px] shrink-0 items-center rounded-xl bg-[#d9bd91] px-3 py-1.5 text-xs font-semibold text-[#061321]">
                Открыть
              </span>
            )}
          </div>
        </button>

        <button
          type="button"
          onClick={() => openAstrology('horoscope')}
          className="group relative flex min-h-[120px] w-full items-end overflow-hidden rounded-3xl border border-[#18405a] bg-[#0b2136] text-left shadow-[0_10px_40px_rgba(0,0,0,0.35)] transition-transform duration-200 hover:-translate-y-0.5 sm:min-h-[140px]"
        >
          <img
            src={HERO_BANNER_IMAGE}
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-45 transition-transform duration-500 group-hover:scale-105"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05111d]/95 via-[#05111d]/45 to-transparent" />
          <div className="relative z-10 w-full p-4 sm:p-5">
            <p className="font-display text-2xl font-semibold text-[#f0e5d2]">Гороскоп</p>
            <p className="mt-0.5 truncate text-xs text-[#d7e3ea] sm:text-sm">
              {horoscope.sign.symbol} {horoscope.sign.name} · {horoscope.focusLine}
            </p>
          </div>
        </button>

        <button
          type="button"
          onClick={() => navigateToTab('spreads')}
          className="group relative flex min-h-[120px] w-full items-end overflow-hidden rounded-3xl border border-[#18405a] bg-[#0b2136] text-left shadow-[0_10px_40px_rgba(0,0,0,0.35)] transition-transform duration-200 hover:-translate-y-0.5 sm:min-h-[140px]"
        >
          <img
            src={SPREADS_STILL_LIFE_IMAGE}
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-45 transition-transform duration-500 group-hover:scale-105"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05111d]/95 via-[#05111d]/45 to-transparent" />
          <div className="relative z-10 flex w-full items-end justify-between gap-3 p-4 sm:p-5">
            <div className="min-w-0">
              <p className="font-display text-2xl font-semibold text-[#f0e5d2]">Все расклады</p>
              <p className="mt-0.5 truncate text-xs text-[#d7e3ea] sm:text-sm">
                Любовь, вопрос, карьера, время и Кельтский крест
              </p>
            </div>
            <span className="inline-flex min-h-[36px] shrink-0 items-center rounded-xl bg-[#d9bd91] px-3 py-1.5 text-xs font-semibold text-[#061321]">
              Открыть
            </span>
          </div>
        </button>
      </section>

      {/* Row 1: 4 Framed Visual Daily Story Cards */}
      <section aria-label="Ежедневные практики" className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3">
        {quickStoryCards.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={item.onClick}
            className="group relative flex h-28 items-end overflow-hidden rounded-3xl border-[1.5px] border-[#4ec6bc]/80 bg-[#0b2136] p-3 text-left shadow-[0_8px_24px_rgba(0,0,0,0.3)] transition-transform duration-200 hover:-translate-y-0.5 hover:border-[#78dfd6] sm:h-36 sm:p-3.5"
          >
            {!failedImages[item.id] ? (
              <img
                src={item.image}
                alt={item.label}
                referrerPolicy="no-referrer"
                onError={() => markImageFailed(item.id)}
                className="pointer-events-none absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
            ) : (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[#0f2c44] to-[#061321]"
              >
                <Sparkles className="h-5 w-5 text-[#4ec6bc]/60" />
              </div>
            )}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05111d]/95 via-[#05111d]/35 to-transparent"
            />

            <div className="relative z-10 min-w-0">
              {item.sublabel && (
                <p className="truncate text-[10px] font-medium text-[#e6ca86] sm:text-[11px]">
                  {item.sublabel}
                </p>
              )}
              <p className="truncate text-xs font-medium text-[#eaf0f4] sm:text-sm">
                {item.label}
              </p>
            </div>
          </button>
        ))}
      </section>

      {/* Row 2: Hero Horoscope Card (Reference Centerpiece) */}
      <section className="relative overflow-hidden rounded-3xl border border-[#18405a] bg-gradient-to-br from-[#0e2942] via-[#0b2136] to-[#061321] p-4 shadow-[0_10px_40px_rgba(0,0,0,0.35)] sm:p-6">
        <CardCornerWave />

        <div className="relative z-10 space-y-4">
          <div className="flex items-start gap-3.5 sm:items-center sm:gap-5">
            <HoroscopeSunCrescentEmblem className="h-14 w-14 shrink-0 sm:h-20 sm:w-20" />

            <div className="min-w-0 flex-1 space-y-1">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-baseline gap-2">
                  <h1 className="font-display text-xl font-semibold tracking-wider text-[#e6ca86] sm:text-3xl">
                    ГОРОСКОП
                  </h1>
                  <span className="text-xs font-medium text-[#8ea5b6]">
                    {horoscope.sign.symbol} {horoscope.sign.name}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setIsQuickSetupOpen(true)}
                  className="inline-flex min-h-[32px] items-center gap-1.5 rounded-lg border border-[#1d4862] bg-[#071726] px-2.5 py-1 text-[11px] font-medium text-[#9cb1c0] transition-colors hover:border-[#4ec6bc]/70 hover:text-[#eef7f9]"
                >
                  <SlidersHorizontal className="h-3 w-3 text-[#4ec6bc]" />
                  {birthDate ? 'Настроить' : 'Выбрать знак'}
                </button>
              </div>

              <p className="max-w-xl text-xs leading-relaxed text-[#d7e3ea] sm:text-sm">
                {horoscope.focusLine}
              </p>
            </div>
          </div>

          {/* 3-Column Insight Strip: Shadow Signs / Strengths / Weaknesses */}
          <div className="grid grid-cols-2 gap-3 border-t border-[#18405a]/75 pt-3.5 sm:grid-cols-3 sm:gap-4">
            <div className="col-span-2 space-y-0.5 sm:col-span-1">
              <p className="text-xs font-medium text-[#8ea5b6]">Теневые знаки</p>
              <p className="text-[11px] text-[#7591a3]">С кем сегодня бережнее</p>
              <p className="text-sm font-medium text-[#d7e3ea] sm:text-base">
                <span title={shadowSignA.name}>{shadowSignA.symbol}</span>{' '}
                <span title={shadowSignB.name}>{shadowSignB.symbol}</span>
                <span className="ml-2 text-xs text-[#9cb1c0]">
                  {shadowSignA.name}, {shadowSignB.name}
                </span>
              </p>
            </div>

            <div className="space-y-0.5">
              <p className="text-xs font-semibold text-[#66c97a]">Сильные стороны</p>
              <p className="text-[11px] text-[#7591a3]">Опора дня</p>
              <p className="text-xs leading-relaxed text-[#d7e3ea]">
                {horoscope.sign.strengths[0]}
                <br />
                {horoscope.sign.strengths[1]}
              </p>
            </div>

            <div className="space-y-0.5">
              <p className="text-xs font-semibold text-[#d87a7a]">Слабые стороны</p>
              <p className="text-[11px] text-[#7591a3]">Зона внимания</p>
              <p className="text-xs leading-relaxed text-[#d7e3ea]">
                {horoscope.sign.weaknesses[0]}
                <br />
                {horoscope.sign.weaknesses[1]}
              </p>
            </div>
          </div>

          <div className="space-y-2.5 pt-0.5">
            <p className="text-xs text-[#9cb1c0] sm:text-sm">{horoscope.challengeWarning}</p>

            <button
              type="button"
              onClick={() => openAstrology('horoscope')}
              className="inline-flex min-h-[42px] w-full items-center justify-center rounded-xl bg-[#195364] px-5 py-2 text-xs font-semibold text-[#eef7f9] transition-colors hover:bg-[#21677b] sm:text-sm"
            >
              Больше звёздных инсайтов
            </button>
          </div>
        </div>
      </section>

      <button
        type="button"
        onClick={() => navigateToTab('spreads')}
        className="group relative hidden min-h-[72px] w-full items-center justify-between gap-3 overflow-hidden rounded-3xl border border-[#d9bd91]/50 bg-gradient-to-r from-[#12324a] to-[#0b2136] p-4 text-left shadow-[0_10px_30px_rgba(0,0,0,0.3)] transition-transform duration-200 hover:-translate-y-0.5 sm:p-5"
      >
        <div>
          <p className="font-display text-lg font-semibold text-[#f0e5d2] sm:text-xl">Все расклады</p>
          <p className="text-xs text-[#9cb1c0] sm:text-sm">Карта дня, любовь, вопрос, карьера и Кельтский крест</p>
        </div>
        <span className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-xl bg-[#d9bd91] px-4 py-2 text-xs font-semibold text-[#061321] transition-colors group-hover:bg-[#ead5a9]">
          Открыть
          <ArrowRight className="h-4 w-4" />
        </span>
      </button>

      {/* Row 3: Readings Section (Tarot + Magic Ball) */}
      <section className="space-y-3">
        <div className="flex items-baseline justify-between gap-4 border-b border-[#18405a] pb-2">
          <h2 className="font-display text-lg font-medium text-[#d7e3ea] sm:text-2xl">
            Гадания
          </h2>
          <button
            type="button"
            onClick={() => navigateToTab('spreads')}
            className="inline-flex min-h-[34px] items-center gap-1 text-xs font-medium text-[#e6ca86] transition-colors hover:text-[#f5dfa6]"
          >
            Все 6 раскладов
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-2.5 sm:gap-4">
          {/* Card 1: TAROT */}
          <article className="relative flex flex-col justify-between gap-3 overflow-hidden rounded-2xl border border-[#18405a] bg-[#0b2136] p-3.5 sm:gap-4 sm:p-5">
            <CardCornerWave />

            <div className="relative z-10 space-y-2.5">
              <div>
                <h3 className="font-display text-lg font-semibold tracking-wider text-[#e6ca86] sm:text-2xl">
                  ТАРО
                </h3>
                <p className="truncate text-[11px] text-[#8ea5b6] sm:text-xs">
                  78 Арканов и веер
                </p>
              </div>

              <div className="aspect-[4/3] w-full overflow-hidden rounded-xl border border-[#18405a] bg-[#071726] sm:aspect-[16/10]">
                {!failedImages.tarot ? (
                  <img
                    src={SPREADS_STILL_LIFE_IMAGE}
                    alt="Колода карт Таро с золотым тиснением"
                    referrerPolicy="no-referrer"
                    onError={() => markImageFailed('tarot')}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-xs text-[#8ea5b6]">
                    Колода Таро
                  </div>
                )}
              </div>
            </div>

            <button
              type="button"
              onClick={() => navigateToTab('spreads')}
              className="relative z-10 inline-flex min-h-[40px] w-full items-center justify-center rounded-xl bg-[#195364] px-3 py-2 text-xs font-semibold text-[#eef7f9] transition-colors hover:bg-[#21677b] sm:text-sm"
            >
              Сделать расклад
            </button>
          </article>

          {/* Card 2: MAGIC BALL */}
          <article className="relative flex flex-col justify-between gap-3 overflow-hidden rounded-2xl border border-[#18405a] bg-[#0b2136] p-3.5 sm:gap-4 sm:p-5">
            <CardCornerWave />

            <div className="relative z-10 space-y-2.5">
              <div>
                <h3 className="font-display text-lg font-semibold tracking-wider text-[#e6ca86] sm:text-2xl">
                  ШАР СУДЬЫ
                </h3>
                <p className="truncate text-[11px] text-[#8ea5b6] sm:text-xs">
                  Быстрый знак на вопрос
                </p>
              </div>

              <div className="aspect-[4/3] w-full overflow-hidden rounded-xl border border-[#18405a] bg-[#071726] sm:aspect-[16/10]">
                {!failedImages['magic-ball'] ? (
                  <img
                    src={MAGIC_BALL_IMAGE}
                    alt="Магический хрустальный шар на латунной подставке"
                    referrerPolicy="no-referrer"
                    onError={() => markImageFailed('magic-ball')}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-xs text-[#8ea5b6]">
                    Шар судьбы
                  </div>
                )}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsMagicBallOpen(true)}
              className="relative z-10 inline-flex min-h-[40px] w-full items-center justify-center rounded-xl bg-[#195364] px-3 py-2 text-xs font-semibold text-[#eef7f9] transition-colors hover:bg-[#21677b] sm:text-sm"
            >
              Задать вопрос
            </button>
          </article>
        </div>
      </section>

      {/* Row 4: NATAL CHART Card */}
      <section className="relative overflow-hidden rounded-2xl border border-[#18405a] bg-[#0b2136] p-4 sm:p-5">
        <CardCornerWave />

        <div className="relative z-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3.5 sm:gap-4">
            <NatalChartOrbitalEmblem className="h-14 w-14 shrink-0 sm:h-16 sm:w-16" />

            <div className="min-w-0 space-y-1">
              <h2 className="font-display text-xl font-semibold tracking-wider text-[#e6ca86] sm:text-2xl">
                НАТАЛЬНАЯ КАРТА
              </h2>
              <p className="max-w-xl text-xs leading-relaxed text-[#b9ccd6] sm:text-sm">
                {birthProfile && personalArcana
                  ? `Твой астрокод: ${horoscope.sign.symbol} ${horoscope.sign.name} · Аркан личности «${personalArcana.name}» · ${lunar.lunarDay}-й лунный день (${lunar.phaseName}).`
                  : `Персональный расчёт знака, созвездия и личных Арканов по дате рождения.`}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => openAstrology('birth-arcana')}
            className="inline-flex min-h-[40px] shrink-0 items-center justify-center gap-2 rounded-xl bg-[#195364] px-5 py-2 text-xs font-semibold text-[#eef7f9] transition-colors hover:bg-[#21677b] sm:text-sm"
          >
            {birthProfile ? 'Открыть карту' : 'Рассчитать'}
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </section>

      <DailyInsightModal
        activeSection={activeGuidance}
        onSelectSection={setActiveGuidance}
        onClose={() => setActiveGuidance(null)}
        onOpenDailyCard={() => openSpread('daily')}
        sign={horoscope.sign}
        lunar={lunar}
        guidance={ritualGuidance}
      />

      <MagicBallModal
        isOpen={isMagicBallOpen}
        onClose={() => setIsMagicBallOpen(false)}
        onOpenTarotQuestion={() => openSpread('question')}
      />

      <QuickSetupModal
        isOpen={isQuickSetupOpen}
        onClose={() => setIsQuickSetupOpen(false)}
      />
    </div>
  );
}
