import { ArrowRight, Calendar, X } from 'lucide-react';
import { useMemo, useState, useEffect } from 'react';
import { useLanguage, t } from '../i18n';
import ConstellationMap from '../components/ConstellationMap';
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
import { getCardById } from '../data/cards';
import { formatRussianDate, getTodayIsoDate } from '../services/deckService';
import { useNavigationStore } from '../store/useNavigationStore';
import { useTarotStore } from '../store/useTarotStore';
import type { AstrologySection, ZodiacSignId, ZodiacSignProfile } from '../types/tarot';
import { useLocalizedData } from '../i18n/useLocalizedData';

const SECTION_TABS: ReadonlyArray<{ id: AstrologySection; labelKey: string }> = [
  { id: 'horoscope', labelKey: 'astrology.section.horoscope' },
  { id: 'birth-arcana', labelKey: 'astrology.section.birth' },
  { id: 'synastry', labelKey: 'astrology.synastry' },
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

  const zodiacSign = useTarotStore((s) => s.zodiacSign);
  const setZodiacSign = useTarotStore((s) => s.setZodiacSign);
  const birthDate = useTarotStore((s) => s.birthDate);
  const setBirthDate = useTarotStore((s) => s.setBirthDate);

  const [typingBirthInput, setTypingBirthInput] = useState<string | null>(null);
  const [birthDateError, setBirthDateError] = useState<string | null>(null);
  const [synA, setSynA] = useState<ZodiacSignId>(ZODIAC_SIGNS[0].id);
  const [synB, setSynB] = useState<ZodiacSignId>(ZODIAC_SIGNS[1].id);
  const { language } = useLanguage();
  const { meanings, cards, zodiacText: getZodiacText, elementLabel: getElementLabel, suitLabels, dailyPools, lunarPhases } = useLocalizedData();

  const draftBirthInput =
    typingBirthInput ?? (birthDate ? formatIsoToRussianDate(birthDate) : '14.05.1996');

  const todayIso = getTodayIsoDate();
  const lunar = useMemo(() => getLunarPhaseInfo(undefined, lunarPhases), [lunarPhases]);
  const activeConstellationId: ZodiacSignId = selectedConstellationId ?? zodiacSign;
  const activeConstellation = useMemo(() => {
    const sign = getZodiacSignById(activeConstellationId);
    const localized = getZodiacText(sign.id);
    return {
      ...sign,
      name: localized.name,
      element: getElementLabel(localized.element) as ZodiacSignProfile['element'],
      constellationSummary: localized.constellationSummary,
      archetypeNote: localized.archetypeNote,
    };
  }, [activeConstellationId, getZodiacText, getElementLabel]);
  const localizedSigns = useMemo(
    () =>
      ZODIAC_SIGNS.map((sign) => {
        const localized = getZodiacText(sign.id);
        return {
          ...sign,
          name: localized.name,
          element: getElementLabel(localized.element) as ZodiacSignProfile['element'],
        };
      }),
    [getZodiacText, getElementLabel],
  );
  const horoscope = useMemo(
    () =>
      getDailyHoroscope(
        activeConstellationId,
        undefined,
        dailyPools.focus,
        dailyPools.love,
        dailyPools.work,
        dailyPools.affirmation,
        dailyPools.challenge,
      ),
    [activeConstellationId, dailyPools],
  );
  const horoscopeSign = useMemo(
    () => getZodiacText(horoscope.sign.id),
    [horoscope.sign.id, getZodiacText],
  );
  const [customHoroscope, setCustomHoroscope] = useState<string | null>(null);
  useEffect(() => {
    if (language !== 'en') return;
    const today = new Date().toISOString().slice(0, 10);
    fetch(`https://tgtaro-roan.vercel.app/api/horoscope?date=${today}&sign=${activeConstellationId}`)
      .then((r) => r.json())
      .then((d) => setCustomHoroscope(d.text))
      .catch(() => {});
  }, [activeConstellationId, language]);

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
        setBirthDateError(t('astrology.birthInvalid', language));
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
          {t('astrology.title', language)}
        </p>
        <h1 className="font-display text-balance text-2xl font-semibold text-[#f0e5d2] sm:text-3xl">
          {t('astrology.heading', language)}
        </h1>
        <p className="max-w-2xl text-xs leading-relaxed text-[#9cb1c0] sm:text-sm">
          {t('astrology.subtitle', language)}
        </p>
      </header>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          role="tablist"
          aria-label={t('astrology.sectionsLabel', language)}
          className="flex flex-wrap gap-1 rounded-xl border border-[#18405a] bg-[#0b2136] p-1"
        >
          {SECTION_TABS.map((tab) => {
            const isActive =
              tab.id === 'horoscope'
                ? astrologySection === 'horoscope' || astrologySection === 'constellations'
                : astrologySection === tab.id;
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
                {t(tab.labelKey, language)}
              </button>
            );
          })}
        </div>

        <span className="font-mono-nums text-xs text-[#8ea5b6]">
          {formatRussianDate(todayIso, language)} · {lunar.lunarDay} {t('common.day', language)}
        </span>
      </div>

      {(astrologySection === 'horoscope' || astrologySection === 'constellations') && (
        <div className="space-y-5">
          {/* 12 Zodiac Sign Quick Selector */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between gap-4">
              <p className="text-xs font-medium text-[#d9bd91]">{t('astrology.chooseSign', language)}</p>
              <span className="text-xs text-[#8ea5b6]">{horoscope.sign.dateRange}</span>
            </div>

            <div className="grid grid-cols-3 gap-1.5 sm:grid-cols-4 md:grid-cols-6 sm:gap-2">
              {localizedSigns.map((sign) => {
                const isSelected = activeConstellationId === sign.id;
                return (
                  <button
                    key={sign.id}
                    type="button"
                    onClick={() => {
                      setZodiacSign(sign.id);
                      setSelectedConstellationId(sign.id);
                    }}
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

          {/* Constellation + Daily Horoscope */}
          <div className="rounded-2xl border border-[#18405a] bg-gradient-to-br from-[#0e2942] via-[#0b2136] to-[#061321] p-4 sm:p-6">
            <div className="grid items-center gap-6 lg:grid-cols-[300px_1fr]">
              <ConstellationMap sign={activeConstellation} className="aspect-square w-full" />

              <div className="space-y-4">
                <div className="space-y-2 border-b border-[#18405a] pb-4">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#9b91a4]">
                    <span className="text-[#d9bd91]">
                      {activeConstellation.symbol} {activeConstellation.latinName}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{activeConstellation.dateRange}</span>
                    <span aria-hidden="true">·</span>
                    <span>{t('astrology.elementSuit', language)}: {suitLabels[activeConstellation.minorSuit]}</span>
                  </div>
                    <h2 className="font-display text-2xl font-semibold text-[#f0e5d2] sm:text-3xl">
                      {t('astrology.constellationTitle', language, { name: activeConstellation.name })}
                    </h2>
                </div>

                <div className="space-y-3 text-sm leading-relaxed">
                  <p className="text-[#d7cedf]">{activeConstellation.constellationSummary}</p>
                  <p className="text-[#b8aec0]">{activeConstellation.archetypeNote}</p>
                </div>
              </div>
            </div>

            <div className="mt-6 space-y-4 border-t border-[#18405a] pt-5">
              <div className="flex flex-wrap items-end justify-between gap-2 border-b border-[#18405a] pb-4">
                <h2 className="font-display text-2xl font-semibold text-[#f0e5d2] sm:text-3xl">
                  {t('astrology.horoscopeToday', language)}
                </h2>
                <p className="text-xs text-[#9b91a4]">
                  {horoscope.sign.symbol} {horoscopeSign.name} · {t('astrology.elementSuit', language)}: {horoscopeSign.element} ·
                  {t('astrology.support', language)}: {horoscopeSign.rulingPlanet}
                </p>
              </div>

              <div className="space-y-4 text-sm leading-relaxed">
                <p className="text-[#e6deec]">{customHoroscope || horoscope.focusLine}</p>

                <div className="grid gap-4 border-t border-[#18405a] pt-4 sm:grid-cols-2">
                  <div>
                    <p className="text-xs font-semibold text-[#d9bd91]">{t('deck.love', language)}</p>
                    <p className="mt-1 text-[#b8aec0]">{horoscope.loveLine}</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#d9bd91]">{t('deck.career', language)}</p>
                    <p className="mt-1 text-[#b8aec0]">{horoscope.workLine}</p>
                  </div>
                </div>

                <p className="font-display border-t border-[#18405a] pt-4 text-lg italic text-[#d9bd91]">
                  «{horoscope.affirmation}»
                </p>
              </div>

            </div>
          </div>

          {/* Real Lunar Cycle Module */}
          <div className="flex flex-col justify-between gap-6 rounded-2xl border border-[#18405a] bg-[#0b2136] p-6 sm:flex-row sm:items-center sm:p-7">
            <div className="flex items-start gap-5">
              <LunarDisc phaseRatio={lunar.phaseRatio} />
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#9b91a4]">
                  <span className="font-medium text-[#d9bd91]">{t('astrology.lunarDay', language)}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono-nums">{t('astrology.illumination', language, { percent: lunar.illuminationPercent })}</span>
                </div>
                <h3 className="font-display text-2xl font-semibold text-[#f0e5d2]">
                  {lunar.phaseName}
                </h3>
                <p className="max-w-xl text-sm leading-relaxed text-[#a89eb0]">
                  {lunar.tarotAdvice}
                </p>
              </div>
            </div>

          </div>
        </div>
      )}

      {astrologySection === 'birth-arcana' && (
        <div className="space-y-8">
          <div className="flex flex-col justify-between gap-5 rounded-2xl border border-[#18405a] bg-[#0b2136] p-6 sm:flex-row sm:items-end sm:p-7">
            <div className="space-y-1.5">
              <p className="text-xs font-medium text-[#d9bd91]">{t('astrology.birthHeading', language)}</p>
              <h2 className="font-display text-2xl font-semibold text-[#f0e5d2] sm:text-3xl">
                {t('astrology.birthHeading', language)}
              </h2>
              <p className="max-w-xl text-sm text-[#a89eb0]">
                {t('astrology.birthSubtitle', language)}
              </p>
            </div>

            <div className="w-full sm:w-64">
              <label
                htmlFor="birth-date-input"
                className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-[#d9bd91]"
              >
                <Calendar className="h-3.5 w-3.5" />
                {t('astrology.birthDateLabel', language)}
              </label>
              <div className="relative flex items-center">
                <input
                  id="birth-date-input"
                  type="text"
                  inputMode="numeric"
                  value={draftBirthInput}
                  onChange={(event) => handleBirthDateChange(event.target.value)}
                  placeholder={t('astrology.birthPlaceholder', language)}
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
                    aria-label={t('astrology.birthPlaceholder', language)}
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
                  {t('astrology.birthNotCalculated', language)}
                </p>
              ) : (
                <p className="mt-1 text-[11px] text-[#4ec6bc]">
                  {t('astrology.birthCalculated', language)}
                </p>
              )}
            </div>
          </div>

          {birthProfile && (
            <div className="grid gap-5 md:grid-cols-3">
              {[
                {
                  label: t('astrology.personality', language),
                  caption: t('astrology.support', language),
                  cardId: birthProfile.personalityArcanaId,
                },
                {
                  label: t('astrology.soul', language),
                  caption: t('astrology.focus', language),
                  cardId: birthProfile.soulArcanaId,
                },
                {
                  label: `${t('astrology.year', language)} ${birthProfile.currentYear}`,
                  caption: t('astrology.support', language),
                  cardId: birthProfile.yearArcanaId,
                },
              ].map((item) => {
                const arcanaCard = cards.find((c) => c.id === item.cardId) ?? getCardById(item.cardId);
                const arcanaMeaning = arcanaCard ? meanings[arcanaCard.id] : undefined;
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
                          title={t('deck.openInDeck', language)}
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
                      {t('spread.session.advice', language)}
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
          <h2 className="font-display text-2xl font-semibold text-[#f0e5d2]">{t('astrology.synastry', language)}</h2>
          <div className="flex flex-wrap gap-3">
            <select
              value={synA}
              onChange={(e) => setSynA(e.target.value as ZodiacSignId)}
              className="min-h-[40px] rounded-xl border border-[#1e4d69] bg-[#071726] px-3 text-sm text-[#f0e5d2]"
            >
              {localizedSigns.map((s) => (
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
              {localizedSigns.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.symbol} {s.name}
                </option>
              ))}
            </select>
          </div>
          <h2 className="font-display text-2xl font-semibold text-[#f0e5d2]">{t('astrology.synastry', language)}</h2>
          <p className="text-sm text-[#d7cedf]">
            {ZODIAC_SIGNS.find((s) => s.id === synA)?.element ===
            ZODIAC_SIGNS.find((s) => s.id === synB)?.element
              ? t('astrology.compatible', language)
              : t('astrology.adaptation', language)}
          </p>
        </div>
      )}

    </section>
  );
}
