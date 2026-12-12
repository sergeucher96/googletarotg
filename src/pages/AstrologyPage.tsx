import { ArrowRight, Calendar, Check, Compass, Moon, Sparkles, Star, X } from 'lucide-react';
import { useMemo, useState, useEffect } from 'react';
import ConstellationMap from '../components/ConstellationMap';
import LunarCalendar from '../components/LunarCalendar';
import FlipCard from '../components/FlipCard';
import {
  ZODIAC_SIGNS,
  calculateBirthArcana,
  formatIsoToRussianDate,
  getDailyHoroscope,
  getLunarPhaseInfo,
  getZodiacSignById,
  parseRussianBirthDateToIso,
} from '../data/astrology';
import { SUIT_LABELS, getCardById } from '../data/cards';
import { cardMeanings } from '../data/cardMeanings';
import { formatRussianDate, getTodayIsoDate } from '../services/deckService';
import { useNavigationStore } from '../store/useNavigationStore';
import { useTarotStore } from '../store/useTarotStore';
import type { AstrologySection, ZodiacSignId } from '../types/tarot';

const SECTION_TABS: ReadonlyArray<{ id: AstrologySection; label: string }> = [
  { id: 'horoscope', label: 'Гороскоп дня' },
  { id: 'constellations', label: 'Созвездия и Арканы' },
  { id: 'birth-arcana', label: 'Аркан по дате' },
  { id: 'synastry', label: 'Синастрия' },
];

export function LunarDisc({ phaseRatio }: { phaseRatio: number }) {
  // Visual moon disc approximation using dark shadow overlap
  const offset = (phaseRatio <= 0.5 ? 0.5 - phaseRatio : phaseRatio - 0.5) * 44;
  const waxing = phaseRatio <= 0.5;
  return (
    <svg viewBox="0 0 48 48" className="h-12 w-12 shrink-0" aria-hidden="true">
      <circle cx="24" cy="24" r="19" fill="#0e2942" stroke="#5f4f3c" strokeWidth="1.2" />
      <mask id="lunar-mask">
        <circle cx="24" cy="24" r="18" fill="#ffffff" />
      </mask>
      <g mask="url(#lunar-mask)">
        <circle cx="24" cy="24" r="18" fill="#ead5a9" fillOpacity="0.92" />
        <circle
          cx={waxing ? 24 - (22 - offset) : 24 + (22 - offset)}
          cy="24"
          r="18.5"
          fill="#091d30"
        />
      </g>
    </svg>
  );
}

export default function AstrologyPage() {
  const astrologySection = useNavigationStore((s) => s.astrologySection);
  const setAstrologySection = useNavigationStore((s) => s.setAstrologySection);
  const selectedConstellationId = useNavigationStore((s) => s.selectedConstellationId);
  const setSelectedConstellationId = useNavigationStore((s) => s.setSelectedConstellationId);
  const openCardInDeck = useNavigationStore((s) => s.openCardInDeck);
  const openSpread = useNavigationStore((s) => s.openSpread);

  const zodiacSign = useTarotStore((s) => s.zodiacSign);
  const setZodiacSign = useTarotStore((s) => s.setZodiacSign);
  const birthDate = useTarotStore((s) => s.birthDate);
  const setBirthDate = useTarotStore((s) => s.setBirthDate);
  const plusInterestRecorded = useTarotStore((s) => s.plusInterestRecorded);
  const togglePlusInterest = useTarotStore((s) => s.togglePlusInterest);

  const [typingBirthInput, setTypingBirthInput] = useState<string | null>(null);
  const [birthDateError, setBirthDateError] = useState<string | null>(null);
  const [synA, setSynA] = useState<ZodiacSignId>(ZODIAC_SIGNS[0].id);
  const [synB, setSynB] = useState<ZodiacSignId>(ZODIAC_SIGNS[1].id);

  const draftBirthInput =
    typingBirthInput ?? (birthDate ? formatIsoToRussianDate(birthDate) : '14.05.1996');

  const todayIso = getTodayIsoDate();
  const lunar = useMemo(() => getLunarPhaseInfo(), []);
  const horoscope = useMemo(() => getDailyHoroscope(zodiacSign), [zodiacSign]);
  const [customHoroscope, setCustomHoroscope] = useState<string | null>(null);
  useEffect(() => {
    const today = new Date().toISOString().slice(0, 10);
    fetch(`https://tgtaro-roan.vercel.app/api/horoscope?date=${today}&sign=${zodiacSign}`)
      .then((r) => r.json())
      .then((d) => setCustomHoroscope(d.text))
      .catch(() => {});
  }, [zodiacSign]);
  const horoscopeCard = getCardById(horoscope.cardId);

  const activeConstellationId: ZodiacSignId = selectedConstellationId ?? zodiacSign;
  const activeConstellation = useMemo(
    () => getZodiacSignById(activeConstellationId),
    [activeConstellationId],
  );
  const constellationCard = getCardById(activeConstellation.majorArcanaId);

  const parsedDraftIso = useMemo(
    () => parseRussianBirthDateToIso(draftBirthInput),
    [draftBirthInput],
  );
  const effectiveBirthDate = parsedDraftIso ?? birthDate ?? '1996-05-14';
  const birthProfile = useMemo(
    () => calculateBirthArcana(effectiveBirthDate),
    [effectiveBirthDate],
  );

  const handleBirthDateChange = (raw: string) => {
    const digits = raw.replace(/\D/g, '').slice(0, 8);
    let formatted = digits;
    if (digits.length > 4) {
      formatted = `${digits.slice(0, 2)}.${digits.slice(2, 4)}.${digits.slice(4)}`;
    } else if (digits.length > 2) {
      formatted = `${digits.slice(0, 2)}.${digits.slice(2)}`;
    }

    if (digits.length === 0) {
      setTypingBirthInput('');
      setBirthDateError(null);
      setBirthDate(null);
      return;
    }

    if (digits.length === 8) {
      const iso = parseRussianBirthDateToIso(formatted);
      if (iso) {
        setTypingBirthInput(null);
        setBirthDateError(null);
        setBirthDate(iso);
      } else {
        setTypingBirthInput(formatted);
        setBirthDateError('Проверь дату: нужен формат ДД.ММ.ГГГГ');
      }
    } else {
      setTypingBirthInput(formatted);
      setBirthDateError(null);
    }
  };

  return (
    <section className="space-y-6 pb-6">
      <header className="space-y-2 border-b border-[#18405a] pb-4">
        <p className="text-xs font-medium tracking-wider text-[#d9bd91]">
          Астрология и система Таро
        </p>
        <h1 className="font-display text-balance text-2xl font-semibold text-[#f0e5d2] sm:text-3xl">
          Гороскоп, созвездия и личные Арканы
        </h1>
        <p className="max-w-2xl text-xs leading-relaxed text-[#9cb1c0] sm:text-sm">
          Соедини ритм небесных циклов с символикой Таро: ежедневный астропрогноз по знаку, карта звёздных соответствий и расчёт Арканов по дате рождения.
        </p>
      </header>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          role="tablist"
          aria-label="Разделы астрологии"
          className="flex flex-wrap gap-1 rounded-xl border border-[#18405a] bg-[#0b2136] p-1"
        >
          {SECTION_TABS.map((tab) => {
            const isActive = astrologySection === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setAstrologySection(tab.id)}
                className={`min-h-[38px] shrink-0 whitespace-nowrap rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  isActive
                    ? 'bg-[#d9bd91] font-semibold text-[#061321]'
                    : 'text-[#9cb1c0] hover:text-[#f0e5d2]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <span className="font-mono-nums text-xs text-[#8ea5b6]">
          {formatRussianDate(todayIso)} · {lunar.lunarDay}-й лунный день
        </span>
      </div>

      {astrologySection === 'horoscope' && (
        <div className="space-y-5">
          {/* 12 Zodiac Sign Quick Selector */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between gap-4">
              <p className="text-xs font-medium text-[#d9bd91]">Выбери свой знак зодиака</p>
              <span className="text-xs text-[#8ea5b6]">{horoscope.sign.dateRange}</span>
            </div>

            <div className="grid grid-cols-3 gap-1.5 sm:grid-cols-4 md:grid-cols-6 sm:gap-2">
              {ZODIAC_SIGNS.map((sign) => {
                const isSelected = zodiacSign === sign.id;
                return (
                  <button
                    key={sign.id}
                    type="button"
                    onClick={() => setZodiacSign(sign.id)}
                    aria-pressed={isSelected}
                    className={`flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border px-2.5 py-1.5 text-xs font-medium transition-colors ${
                      isSelected
                        ? 'border-[#d9bd91] bg-[#d9bd91]/15 font-semibold text-[#d9bd91]'
                        : 'border-[#18405a] bg-[#0b2136] text-[#b9ccd6] hover:border-[#4ec6bc]/55 hover:text-[#f0e5d2]'
                    }`}
                  >
                    <span aria-hidden="true" className="text-sm">
                      {sign.symbol}
                    </span>
                    <span className="truncate">{sign.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Daily Horoscope + Resonant Card */}
          <div className="grid items-center gap-6 rounded-2xl border border-[#18405a] bg-[#0b2136] p-4 sm:p-6 lg:grid-cols-[auto_1fr]">
            <div className="flex flex-col items-center gap-3">
              {horoscopeCard && (
                <FlipCard
                  card={horoscopeCard}
                  isFlipped
                  size="md"
                  onClick={() => openCardInDeck(horoscopeCard.id)}
                  title={`Открыть карту «${horoscopeCard.name}»`}
                />
              )}
              <span className="text-xs text-[#9b91a4]">Карта резонанса дня</span>
            </div>

            <div className="space-y-5">
              <div className="space-y-1 border-b border-[#18405a] pb-4">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#9b91a4]">
                  <span className="text-[#d9bd91]">
                    {horoscope.sign.symbol} {horoscope.sign.name}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>Стихия: {horoscope.sign.element}</span>
                  <span aria-hidden="true">·</span>
                  <span>Управитель: {horoscope.sign.rulingPlanet}</span>
                </div>
                <h2 className="font-display text-2xl font-semibold text-[#f0e5d2] sm:text-3xl">
                  Астропрогноз на сегодня{horoscopeCard ? ` и «${horoscopeCard.name}»` : ''}
                </h2>
              </div>

              <div className="space-y-4 text-sm leading-relaxed">
                <p className="text-[#e6deec]">{customHoroscope || horoscope.focusLine}</p>

                <div className="grid gap-4 border-t border-[#18405a] pt-4 sm:grid-cols-2">
                  <div>
                    <p className="text-xs font-semibold text-[#d9bd91]">Любовь и близкие</p>
                    <p className="mt-1 text-[#b8aec0]">{horoscope.loveLine}</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#d9bd91]">Дела и финансы</p>
                    <p className="mt-1 text-[#b8aec0]">{horoscope.workLine}</p>
                  </div>
                </div>

                <p className="font-display border-t border-[#18405a] pt-4 text-lg italic text-[#d9bd91]">
                  «{horoscope.affirmation}»
                </p>
              </div>

              <div className="flex flex-wrap gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => openSpread(horoscope.sign.recommendedSpreadId)}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#d9bd91] px-5 py-2.5 text-sm font-semibold text-[#061321] transition-colors hover:bg-[#ead5a9]"
                >
                  Сделать тематический расклад
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setAstrologySection('constellations')}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#1e4d69] px-4 py-2.5 text-xs font-medium text-[#f0e5d2] transition-colors hover:border-[#d9bd91]/50 hover:text-[#d9bd91]"
                >
                  <Star className="h-3.5 w-3.5" />
                  Созвездие и Аркан знака
                </button>
              </div>
            </div>
          </div>

          {/* Real Lunar Cycle Module */}
          <div className="flex flex-col justify-between gap-6 rounded-2xl border border-[#18405a] bg-[#0b2136] p-6 sm:flex-row sm:items-center sm:p-7">
            <div className="flex items-start gap-5">
              <LunarDisc phaseRatio={lunar.phaseRatio} />
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#9b91a4]">
                  <span className="font-medium text-[#d9bd91]">Лунный цикл</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono-nums">Освещённость {lunar.illuminationPercent}%</span>
                </div>
                <h3 className="font-display text-2xl font-semibold text-[#f0e5d2]">
                  {lunar.phaseName}
                </h3>
                <p className="max-w-xl text-sm leading-relaxed text-[#a89eb0]">
                  {lunar.tarotAdvice}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => openSpread(lunar.recommendedSpreadId)}
              className="inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-xl border border-[#1e4d69] bg-[#071726] px-4 py-2.5 text-xs font-semibold text-[#f0e5d2] transition-colors hover:border-[#d9bd91]/60 hover:text-[#d9bd91]"
            >
              <Moon className="h-3.5 w-3.5 text-[#d9bd91]" />
              Расклад по фазе Луны
            </button>
          </div>
        </div>
      )}

      {astrologySection === 'horoscope' && <LunarCalendar />}

      {astrologySection === 'constellations' && (
        <div className="space-y-8">
          <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-6">
            {ZODIAC_SIGNS.map((sign) => {
              const isSelected = activeConstellation.id === sign.id;
              const linkedCard = getCardById(sign.majorArcanaId);
              return (
                <button
                  key={sign.id}
                  type="button"
                  onClick={() => setSelectedConstellationId(sign.id)}
                  className={`flex min-h-[60px] flex-col items-start justify-center rounded-xl border px-3 py-2 text-left transition-colors ${
                    isSelected
                      ? 'border-[#d9bd91] bg-[#d9bd91]/15'
                      : 'border-[#18405a] bg-[#0b2136] hover:border-[#d9bd91]/45'
                  }`}
                >
                  <span
                    className={`text-xs font-semibold ${
                      isSelected ? 'text-[#d9bd91]' : 'text-[#f0e5d2]'
                    }`}
                  >
                    {sign.symbol} {sign.name}
                  </span>
                  <span className="w-full truncate text-[11px] text-[#9b91a4]">
                    {linkedCard?.name}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="grid items-center gap-8 rounded-2xl border border-[#18405a] bg-[#0b2136] p-6 sm:p-8 lg:grid-cols-[300px_1fr]">
            <ConstellationMap sign={activeConstellation} className="aspect-square w-full" />

            <div className="space-y-6">
              <div className="space-y-2 border-b border-[#18405a] pb-4">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#9b91a4]">
                  <span className="text-[#d9bd91]">
                    {activeConstellation.symbol} {activeConstellation.latinName}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{activeConstellation.dateRange}</span>
                  <span aria-hidden="true">·</span>
                  <span>Масть стихии: {SUIT_LABELS[activeConstellation.minorSuit]}</span>
                </div>
                <h2 className="font-display text-3xl font-semibold text-[#f0e5d2]">
                  Созвездие {activeConstellation.name}
                </h2>
              </div>

              <div className="space-y-4 text-sm leading-relaxed">
                <p className="text-[#d7cedf]">{activeConstellation.constellationSummary}</p>
                <p className="text-[#b8aec0]">{activeConstellation.archetypeNote}</p>
              </div>

              {constellationCard && (
                <div className="flex flex-col gap-5 border-t border-[#18405a] pt-5 sm:flex-row sm:items-center">
                  <FlipCard
                    card={constellationCard}
                    isFlipped
                    size="sm"
                    onClick={() => openCardInDeck(constellationCard.id)}
                    title={`Открыть Аркан «${constellationCard.name}»`}
                  />
                  <div className="space-y-2">
                    <p className="text-xs font-medium text-[#d9bd91]">
                      Связанный Старший Аркан · {constellationCard.romanNumeral}
                    </p>
                    <h3 className="font-display text-2xl font-semibold text-[#f0e5d2]">
                      {constellationCard.name}
                    </h3>
                    <p className="text-xs leading-relaxed text-[#a89eb0]">
                      {cardMeanings[constellationCard.id]?.general}
                    </p>
                    <div className="flex flex-wrap gap-3 pt-1">
                      <button
                        type="button"
                        onClick={() => openCardInDeck(constellationCard.id)}
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[#d9bd91] px-4 py-2 text-xs font-semibold text-[#061321] transition-colors hover:bg-[#ead5a9]"
                      >
                        Изучить Аркан
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => openSpread(activeConstellation.recommendedSpreadId)}
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[#1e4d69] px-4 py-2 text-xs font-medium text-[#f0e5d2] transition-colors hover:border-[#d9bd91]/50 hover:text-[#d9bd91]"
                      >
                        <Compass className="h-3.5 w-3.5" />
                        Расклад созвездия
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {astrologySection === 'birth-arcana' && (
        <div className="space-y-8">
          <div className="flex flex-col justify-between gap-5 rounded-2xl border border-[#18405a] bg-[#0b2136] p-6 sm:flex-row sm:items-end sm:p-7">
            <div className="space-y-1.5">
              <p className="text-xs font-medium text-[#d9bd91]">Нумерология Таро</p>
              <h2 className="font-display text-2xl font-semibold text-[#f0e5d2] sm:text-3xl">
                Личные Арканы по дате рождения
              </h2>
              <p className="max-w-xl text-sm text-[#a89eb0]">
                Выбери дату рождения — система вычислит три ключевых Старших Аркана и автоматически определит твой знак зодиака.
              </p>
            </div>

            <div className="w-full sm:w-64">
              <label
                htmlFor="birth-date-input"
                className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-[#d9bd91]"
              >
                <Calendar className="h-3.5 w-3.5" />
                Дата рождения (ДД.ММ.ГГГГ)
              </label>
              <div className="relative flex items-center">
                <input
                  id="birth-date-input"
                  type="text"
                  inputMode="numeric"
                  value={draftBirthInput}
                  onChange={(event) => handleBirthDateChange(event.target.value)}
                  placeholder="ДД.ММ.ГГГГ"
                  aria-invalid={Boolean(birthDateError)}
                  className={`font-mono-nums min-h-[44px] w-full rounded-xl border bg-[#071726] pr-9 pl-3.5 py-2 text-sm text-[#f0e5d2] placeholder:font-sans placeholder:text-[#6b8698] focus:outline-none ${
                    birthDateError
                      ? 'border-red-400/70 focus:border-red-400'
                      : 'border-[#1e4d69] focus:border-[#4ec6bc]'
                  }`}
                />
                {draftBirthInput && (
                  <button
                    type="button"
                    onClick={() => handleBirthDateChange('')}
                    aria-label="Очистить дату рождения"
                    className="absolute right-2 rounded p-1 text-[#8ea5b6] hover:text-[#f0e5d2]"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
              {birthDateError ? (
                <p className="mt-1 text-xs text-red-300">{birthDateError}</p>
              ) : !birthDate ? (
                <p className="mt-1 text-[11px] text-[#8ea5b6]">
                  Сейчас показан пример — введи свою дату
                </p>
              ) : (
                <p className="mt-1 text-[11px] text-[#4ec6bc]">
                  Сохранено для твоего профиля
                </p>
              )}
            </div>
          </div>

          {birthProfile && (
            <div className="grid gap-5 md:grid-cols-3">
              {[
                {
                  label: 'Аркан личности',
                  caption: 'День рождения: твои природные таланты и сильная сторона',
                  cardId: birthProfile.personalityArcanaId,
                },
                {
                  label: 'Аркан пути',
                  caption: 'Сумма всей даты: главный жизненный вектор и опора',
                  cardId: birthProfile.soulArcanaId,
                },
                {
                  label: `Аркан ${birthProfile.currentYear} года`,
                  caption: 'Энергия этого года: на чём сейчас проще всего расти',
                  cardId: birthProfile.yearArcanaId,
                },
              ].map((item) => {
                const arcanaCard = getCardById(item.cardId);
                const arcanaMeaning = arcanaCard ? cardMeanings[arcanaCard.id] : undefined;
                if (!arcanaCard) return null;

                return (
                  <article
                    key={item.label}
                    className="flex flex-col justify-between rounded-2xl border border-[#18405a] bg-[#0b2136] p-6"
                  >
                    <div className="space-y-4">
                      <div className="space-y-1">
                        <p className="text-xs font-medium text-[#d9bd91]">{item.label}</p>
                        <h3 className="font-display text-2xl font-semibold text-[#f0e5d2]">
                          {arcanaCard.romanNumeral}. {arcanaCard.name}
                        </h3>
                        <p className="text-xs text-[#9b91a4]">{item.caption}</p>
                      </div>

                      <div className="flex justify-center py-2">
                        <FlipCard
                          card={arcanaCard}
                          isFlipped
                          size="sm"
                          onClick={() => openCardInDeck(arcanaCard.id)}
                          title={`Открыть «${arcanaCard.name}» в энциклопедии`}
                        />
                      </div>

                      {arcanaMeaning && (
                        <p className="text-sm leading-relaxed text-[#b8aec0]">
                          {arcanaMeaning.general}
                        </p>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => openCardInDeck(arcanaCard.id)}
                      className="mt-5 inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl border border-[#1e4d69] px-4 py-2 text-xs font-medium text-[#f0e5d2] transition-colors hover:border-[#d9bd91]/50 hover:text-[#d9bd91]"
                    >
                      Подробное значение
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      )}

      {astrologySection === 'synastry' && (
        <div className="space-y-6 rounded-2xl border border-[#18405a] bg-[#0b2136] p-6">
          <h2 className="font-display text-2xl font-semibold text-[#f0e5d2]">Синастрия</h2>
          <div className="flex flex-wrap gap-3">
            <select
              value={synA}
              onChange={(e) => setSynA(e.target.value as ZodiacSignId)}
              className="min-h-[40px] rounded-xl border border-[#1e4d69] bg-[#071726] px-3 text-sm text-[#f0e5d2]"
            >
              {ZODIAC_SIGNS.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.symbol} {s.name}
                </option>
              ))}
            </select>
            <select
              value={synB}
              onChange={(e) => setSynB(e.target.value as ZodiacSignId)}
              className="min-h-[40px] rounded-xl border border-[#1e4d69] bg-[#071726] px-3 text-sm text-[#f0e5d2]"
            >
              {ZODIAC_SIGNS.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.symbol} {s.name}
                </option>
              ))}
            </select>
          </div>
          <p className="text-sm text-[#d7cedf]">
            {ZODIAC_SIGNS.find((s) => s.id === synA)?.element ===
            ZODIAC_SIGNS.find((s) => s.id === synB)?.element
              ? 'Совместимость высокая: одинаковая стихия усиливает понимание.'
              : 'Разные стихии: отношения потребуют адаптации, но дают рост.'}
          </p>
        </div>
      )}

      {/* Clean Membership / Future Monetization Architecture */}
      <section className="rounded-2xl border border-[#1e4d69] bg-gradient-to-br from-[#0e2942] via-[#0b2136] to-[#061321] p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-2xl space-y-2.5">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#d9bd91]">
              <Sparkles className="h-4 w-4" />
              <span>Клуб Аркана Плюс</span>
            </div>
            <h2 className="font-display text-2xl font-semibold text-[#f0e5d2] sm:text-3xl">
              Персональный астро-таро календарь и совместимость
            </h2>
            <p className="text-sm leading-relaxed text-[#b8aec0]">
              Сейчас открыты ежедневный гороскоп, атлас созвездий и расчёт трёх личных Арканов. В расширенном доступе появятся: годовой прогноз по месяцам, синастрия совместимости двух дат и углублённые авторские разборы раскладов.
            </p>
          </div>

          <button
            type="button"
            onClick={togglePlusInterest}
            className={`inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl px-5 py-3 text-sm font-semibold transition-colors ${
              plusInterestRecorded
                ? 'border border-[#d9bd91] bg-[#d9bd91]/15 text-[#d9bd91]'
                : 'bg-[#d9bd91] text-[#061321] hover:bg-[#ead5a9]'
            }`}
          >
            {plusInterestRecorded ? (
              <>
                <Check className="h-4 w-4" />
                Вы в списке раннего доступа
              </>
            ) : (
              'Получить ранний доступ'
            )}
          </button>
        </div>
      </section>
    </section>
  );
}
