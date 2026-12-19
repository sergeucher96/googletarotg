import {
  ArrowRight,
  Calendar,
  Check,
  ChevronRight,
  Clock,
  Download,
  Edit3,
  Heart,
  SlidersHorizontal,
  Sparkles,
  Star,
  X,
} from 'lucide-react';
import { useMemo, useState, useEffect } from 'react';
import { useLanguage, t, SUPPORTED, type Language } from '../i18n';
import TarotCardVisual from '../components/TarotCardVisual';
import {
  calculateBirthArcana,
  formatIsoToRussianDate,
  getDailyHoroscope,
  getZodiacSignByDate,
  getZodiacSignById,
  parseRussianBirthDateToIso,
  ZODIAC_SIGNS,
} from '../data/astrology';
import { getCardById, tarotCards } from '../data/cards';
import { formatRussianDateTime } from '../services/deckService';
import { useNavigationStore } from '../store/useNavigationStore';
import { useTarotStore } from '../store/useTarotStore';
import type { TarotCard } from '../types/tarot';
import { useLocalizedData } from '../i18n/useLocalizedData';

export default function ProfilePage() {
  const userName = useTarotStore((s) => s.userName);
  const setUserName = useTarotStore((s) => s.setUserName);
  const settings = useTarotStore((s) => s.settings);
  const updateSettings = useTarotStore((s) => s.updateSettings);
  const zodiacSign = useTarotStore((s) => s.zodiacSign);
  const birthDate = useTarotStore((s) => s.birthDate);
  const setBirthDate = useTarotStore((s) => s.setBirthDate);
  const streakDays = useTarotStore((s) => s.streakDays);
  const plusInterestRecorded = useTarotStore((s) => s.plusInterestRecorded);
  const favoriteCardIds = useTarotStore((s) => s.favoriteCardIds);
  const toggleFavoriteCard = useTarotStore((s) => s.toggleFavoriteCard);
  const openedCardIds = useTarotStore((s) => s.openedCardIds);
  const history = useTarotStore((s) => s.history);

  const navigateToTab = useNavigationStore((s) => s.navigateToTab);
  const openCardInDeck = useNavigationStore((s) => s.openCardInDeck);
  const openAstrology = useNavigationStore((s) => s.openAstrology);
  const { language, setLanguage } = useLanguage();
  const { zodiacText: getZodiacText, elementLabel: getElementLabel, cards } = useLocalizedData();

  const zodiac = useMemo(() => {
    const sign = getZodiacSignById(zodiacSign);
    const localized = getZodiacText(sign.id);
    return { ...sign, name: localized.name, element: getElementLabel(localized.element), rulingPlanet: localized.rulingPlanet };
  }, [zodiacSign, getZodiacText, getElementLabel]);
  const birthProfile = useMemo(
    () => (birthDate ? calculateBirthArcana(birthDate) : null),
    [birthDate],
  );
  const birthCard = birthProfile ? cards.find((c) => c.id === birthProfile.personalityArcanaId) ?? getCardById(birthProfile.personalityArcanaId) : undefined;
  const soulCard = birthProfile ? cards.find((c) => c.id === birthProfile.soulArcanaId) ?? getCardById(birthProfile.soulArcanaId) : undefined;
  const yearCard = birthProfile ? cards.find((c) => c.id === birthProfile.yearArcanaId) ?? getCardById(birthProfile.yearArcanaId) : undefined;
  const zodiacArcana = cards.find((c) => c.id === zodiac.majorArcanaId) ?? getCardById(zodiac.majorArcanaId);

  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [focusTarget, setFocusTarget] = useState<'name' | 'birthDate'>('name');
  const [draftName, setDraftName] = useState(userName);
  const [draftBirthInput, setDraftBirthInput] = useState(() =>
    birthDate ? formatIsoToRussianDate(birthDate) : '',
  );
  const [birthDateError, setBirthDateError] = useState<string | null>(null);
  const [showSettings, setShowSettings] = useState(false);
  const [selectedShareSign, setSelectedShareSign] = useState(zodiacSign);
  const [referralCount, setReferralCount] = useState(0);

  useEffect(() => {
    const run = () => {
      const tg = (window as any).Telegram?.WebApp;
      const userId = tg?.initDataUnsafe?.user?.id;
      const startParam = tg?.initDataUnsafe?.start_param;
      console.log('referral check', { userId, startParam });
      if (startParam?.startsWith('ref_')) {
        const referrer = startParam.slice(4);
        if (userId && referrer !== String(userId)) {
          fetch('https://tgtaro-roan.vercel.app/api/referral', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ referrer, referee: String(userId) }),
          }).catch(() => {});
        }
      }
      if (userId) {
        fetch(`https://tgtaro-roan.vercel.app/api/referrals?userId=${userId}`)
          .then((r) => r.json())
          .then((d) => setReferralCount(d.count || 0))
          .catch(() => {});
      }
    };
    const tg = (window as any).Telegram?.WebApp;
    tg?.ready?.();
    setTimeout(run, 1000);
  }, []);

  const handleShareHoroscope = () => {
    const sign = getZodiacSignById(selectedShareSign);
    const localizedSign = getZodiacText(sign.id);
    const h = getDailyHoroscope(selectedShareSign);
    const text = encodeURIComponent(
      t('profile.shareText', language, {
        sign: sign.symbol,
        name: localizedSign.name,
        focus: h.focusLine,
        love: h.loveLine,
        work: h.workLine,
      }),
    );
    const tg = (window as any).Telegram?.WebApp;
    const userId = tg?.initDataUnsafe?.user?.id || 'me';
    const url = encodeURIComponent(`https://t.me/tarocheck_bot/app?startapp=ref_${userId}`);
    tg?.openTelegramLink?.(`https://t.me/share/url?url=${url}&text=${text}`);
  };

  const previewIso = useMemo(
    () => parseRussianBirthDateToIso(draftBirthInput),
    [draftBirthInput],
  );
  const previewZodiac = useMemo(
    () => {
      if (!previewIso) return null;
      const sign = getZodiacSignById(getZodiacSignByDate(previewIso));
      const localized = getZodiacText(sign.id);
      return { ...sign, name: localized.name, element: getElementLabel(localized.element) };
    },
    [previewIso, getZodiacText, getElementLabel],
  );

  const localizedSigns = useMemo(
    () =>
      ZODIAC_SIGNS.map((sign) => {
        const localized = getZodiacText(sign.id);
        return { ...sign, name: localized.name, element: getElementLabel(localized.element) };
      }),
    [getZodiacText, getElementLabel],
  );

  const favoriteCards = useMemo(
    () =>
      favoriteCardIds
        .map((id) => getCardById(id))
        .filter((card): card is TarotCard => Boolean(card)),
    [favoriteCardIds],
  );

  const masteryRatio = Math.min(1, openedCardIds.length / tarotCards.length);
  const masteryPercent = Math.round(masteryRatio * 100);
  const ringRadius = 22;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset = ringCircumference * (1 - masteryRatio);

  const openProfileEditor = (target: 'name' | 'birthDate' = 'name') => {
    setDraftName(userName);
    setDraftBirthInput(birthDate ? formatIsoToRussianDate(birthDate) : '');
    setBirthDateError(null);
    setFocusTarget(target);
    setIsEditingProfile(true);
  };

  const handleCancelEdit = () => {
    setDraftName(userName);
    setDraftBirthInput(birthDate ? formatIsoToRussianDate(birthDate) : '');
    setBirthDateError(null);
    setIsEditingProfile(false);
  };

  const handleBirthInputChange = (rawValue: string) => {
    const digits = rawValue.replace(/\D/g, '').slice(0, 8);
    let formatted = digits;
    if (digits.length > 4) {
      formatted = `${digits.slice(0, 2)}.${digits.slice(2, 4)}.${digits.slice(4)}`;
    } else if (digits.length > 2) {
      formatted = `${digits.slice(0, 2)}.${digits.slice(2)}`;
    }

    setDraftBirthInput(formatted);

    if (digits.length === 8) {
      const parsedIso = parseRussianBirthDateToIso(formatted);
      setBirthDateError(parsedIso ? null : t('astrology.birthInvalid', language));
    } else {
      setBirthDateError(null);
    }
  };

  const handleSaveProfile = () => {
    const trimmedName = draftName.trim();
    if (!trimmedName) return;

    const digits = draftBirthInput.replace(/\D/g, '');
    if (digits.length === 0) {
      setBirthDate(null);
    } else if (digits.length < 8) {
      setBirthDateError(t('profile.birthFull', language));
      return;
    } else {
      const parsedIso = parseRussianBirthDateToIso(draftBirthInput);
      if (!parsedIso) {
        setBirthDateError(t('astrology.birthInvalid', language));
        return;
      }
      setBirthDate(parsedIso);
    }

    setUserName(trimmedName);
    setBirthDateError(null);
    setIsEditingProfile(false);
  };

  const handleExportJournal = () => {
    const lines: string[] = [
      t('profile.journalHeader', language, { name: userName }),
      t('profile.journalStudied', language, { opened: openedCardIds.length, total: tarotCards.length }),
      t('profile.journalEntries', language, { count: history.length }),
      '',
    ];

    if (history.length === 0) {
      lines.push(t('profile.journalEmpty', language));
    } else {
      for (const entry of history) {
        lines.push(`## ${entry.spreadTitle} (${formatRussianDateTime(entry.completedAt, language)})`);
        if (entry.question) {
          lines.push(t('profile.journalQuestion', language, { question: entry.question }));
        }
        entry.cards.forEach((drawn, idx) => {
          const card = cards.find((c) => c.id === drawn.cardId) ?? getCardById(drawn.cardId);
          lines.push(
            t('profile.journalCard', language, {
              idx: idx + 1,
              name: card?.name ?? t('deck.noCards', language),
              orientation: drawn.isReversed ? t('common.reversed', language) : t('common.upright', language),
            }),
          );
        });
        if (entry.note?.trim()) {
          lines.push('', t('profile.journalNote', language, { note: entry.note.trim() }));
        }
        lines.push('');
      }
    }

    const blob = new Blob([lines.join('\n')], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `taro-journal-${new Date().toISOString().slice(0, 10)}.md`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <section className="mx-auto max-w-4xl space-y-6 pb-6">
      <header className="space-y-1.5 border-b border-[#18405a] pb-4">
        <p className="text-xs font-medium tracking-wider text-[#d9bd91]">{t('profile.space', language)}</p>
        <h1 className="font-display text-2xl font-semibold text-[#f0e5d2] sm:text-3xl">
          {t('profile.myProfile', language)}
        </h1>
      </header>

      <div className="space-y-5 rounded-2xl border border-[#18405a] bg-[#0b2136] p-4 sm:p-6">
        {isEditingProfile ? (
          <form
            onSubmit={(event) => {
              event.preventDefault();
              handleSaveProfile();
            }}
            onKeyDown={(event) => {
              if (event.key === 'Escape') handleCancelEdit();
            }}
            className="space-y-5"
          >
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="font-display flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#d9bd91]/35 bg-[#071726] text-xl font-semibold text-[#d9bd91]">
                  {(draftName.trim() || userName).slice(0, 1).toUpperCase()}
                </div>
                <div>
                  <h2 className="font-display text-2xl font-semibold text-[#f0e5d2]">
                    {t('profile.editing', language)}
                  </h2>
                  <p className="text-xs text-[#9b91a4]">
                    {t('profile.arcanaNote', language)}
                  </p>
                </div>
              </div>

                <button
                  type="button"
                  onClick={handleCancelEdit}
                  aria-label={t('profile.closeEditor', language)}
                className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-xl border border-[#1e4d69] text-[#a89eb0] transition-colors hover:text-[#f0e5d2]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="grid gap-4 border-t border-[#18405a] pt-5 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label
                  htmlFor="profile-name-input"
                  className="block text-xs font-medium text-[#d9bd91]"
                >
                  {t('profile.name', language)}
                </label>
                <input
                  id="profile-name-input"
                  type="text"
                  value={draftName}
                  maxLength={30}
                  autoFocus={focusTarget === 'name'}
                  onChange={(event) => setDraftName(event.target.value)}
                  placeholder={t('profile.namePlaceholder', language)}
                  className="min-h-[44px] w-full rounded-xl border border-[#1e4d69] bg-[#071726] px-3.5 text-sm text-[#f0e5d2] placeholder:text-[#6e6478] focus:border-[#d9bd91] focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                  <label
                    htmlFor="profile-birth-date"
                    className="flex items-center gap-1.5 text-xs font-medium text-[#d9bd91]"
                  >
                    <Calendar className="h-3.5 w-3.5" />
                    {t('profile.birthDate', language)}
                  </label>
                <div className="relative flex items-center">
                  <input
                    id="profile-birth-date"
                    type="text"
                    inputMode="numeric"
                    autoFocus={focusTarget === 'birthDate'}
                    value={draftBirthInput}
                    onChange={(event) => handleBirthInputChange(event.target.value)}
                    placeholder={t('astrology.birthPlaceholder', language)}
                    aria-invalid={Boolean(birthDateError)}
                    className={`font-mono-nums min-h-[44px] w-full rounded-xl border bg-[#071726] pr-10 pl-3.5 text-sm text-[#f0e5d2] placeholder:font-sans placeholder:text-[#6e6478] focus:outline-none ${
                      birthDateError
                        ? 'border-red-400/70 focus:border-red-400'
                        : 'border-[#1e4d69] focus:border-[#d9bd91]'
                    }`}
                  />
                  {draftBirthInput && (
                    <button
                      type="button"
                      onClick={() => {
                        setDraftBirthInput('');
                        setBirthDateError(null);
                      }}
                      aria-label={t('profile.clearBirthDate', language)}
                      className="absolute right-2 rounded-md p-1.5 text-[#8f8599] hover:text-[#f0e5d2]"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>

                {birthDateError ? (
                  <p className="text-xs text-red-300">{birthDateError}</p>
                ) : previewZodiac ? (
                  <p className="text-xs text-[#a89eb0]">
                    {t('profile.determine', language)}{' '}
                    <span className="font-medium text-[#d9bd91]">
                      {previewZodiac.symbol} {previewZodiac.name}
                    </span>{' '}
                    · {previewZodiac.element}
                  </p>
                ) : (
                  <p className="text-xs text-[#8f8599]">
                    {t('profile.birthDateExample', language)}
                  </p>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-2.5 border-t border-[#18405a] pt-4">
                <button
                  type="button"
                  onClick={handleCancelEdit}
                  className="inline-flex min-h-[42px] items-center rounded-xl border border-[#1e4d69] px-4 py-2 text-xs font-medium text-[#a89eb0] transition-colors hover:text-[#f0e5d2]"
                >
                  {t('common.cancel', language)}
                </button>
                <button
                  type="submit"
                  disabled={!draftName.trim()}
                  className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-[#d9bd91] px-5 py-2 text-xs font-semibold text-[#061321] transition-colors hover:bg-[#ead5a9] disabled:opacity-45"
                >
                  <Check className="h-4 w-4" />
                  {t('common.save', language)}
                </button>
            </div>
          </form>
        ) : (
          <>
            <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
              <div className="flex items-center gap-5">
                <div className="font-display flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-[#d9bd91]/35 bg-[#071726] text-2xl font-semibold text-[#d9bd91]">
                  {userName.slice(0, 1).toUpperCase()}
                </div>

                <div className="space-y-1">
                  <h2 className="font-display text-2xl font-semibold text-[#f0e5d2] sm:text-3xl">
                    {userName}
                  </h2>
                  <p className="text-xs text-[#9b91a4]">
                    {zodiac.symbol} {zodiac.name}
                    {birthDate ? ` · ${formatIsoToRussianDate(birthDate)}` : ''}
                    {streakDays > 0 ? ` · ${t('profile.streak', language, { count: streakDays })}` : ''}
                  </p>
                </div>
              </div>

                <button
                  type="button"
                  onClick={() => openProfileEditor('name')}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-[#1e4d69] px-4 py-2 text-xs font-medium text-[#f0e5d2] transition-colors hover:border-[#d9bd91]/60 hover:text-[#d9bd91]"
                >
                  <Edit3 className="h-3.5 w-3.5" />
                  {t('profile.edit', language)}
                </button>

              <div className="flex items-center gap-2">
                <label className="text-xs text-[#9b91a4] hidden sm:block">{t('profile.language', language)}</label>
                <select
                  value={language}
                  onChange={(event) => setLanguage(event.target.value as Language)}
                  className="min-h-[36px] rounded-xl border border-[#1e4d69] bg-[#071726] px-3 py-1 text-xs font-medium text-[#f0e5d2] transition-colors focus:border-[#4ec6bc] focus:outline-none"
                >
                  {SUPPORTED.map((lang) => (
                    <option key={lang} value={lang}>
                      {lang === 'ru' ? t('profile.languageRu', language) : lang === 'en' ? t('profile.languageEn', language) : t('profile.languageEs', language)}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {birthProfile && birthCard && soulCard && yearCard ? (
              <div className="space-y-4 border-t border-[#18405a] pt-5">
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  <div className="space-y-1">
                    <p className="text-xs text-[#9b91a4]">
                      {t('profile.zodiac', language)}
                    </p>
                    <p className="font-display text-xl font-semibold text-[#f0e5d2]">
                      {zodiac.symbol} {zodiac.name}
                    </p>
                    <p className="text-xs text-[#8f8599]">
                      {zodiac.element} · {zodiac.rulingPlanet}
                    </p>
                  </div>

                  {zodiacArcana && (
                    <button
                      type="button"
                      onClick={() => openCardInDeck(zodiacArcana.id)}
                      className="space-y-1 text-left transition-colors hover:text-[#d9bd91]"
                    >
                      <p className="text-xs text-[#9b91a4]">
                        {t('profile.zodiacCard', language)}
                      </p>
                      <p className="font-display text-xl font-semibold text-[#d9bd91]">
                        {zodiacArcana.romanNumeral}. {zodiacArcana.name}
                      </p>
                      <p className="text-xs text-[#8f8599]">
                        {t('deck.openInDeck', language)}
                      </p>
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => openCardInDeck(birthCard.id)}
                    className="space-y-1 text-left transition-colors hover:text-[#d9bd91]"
                  >
                    <p className="text-xs text-[#9b91a4]">
                      {t('astrology.personality', language)}
                    </p>
                    <p className="font-display text-xl font-semibold text-[#f0e5d2]">
                      {birthCard.romanNumeral}. {birthCard.name}
                    </p>
                    <p className="text-xs text-[#8f8599]">
                      {t('profile.byBirthday', language)}
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => openCardInDeck(soulCard.id)}
                    className="space-y-1 text-left transition-colors hover:text-[#d9bd91]"
                  >
                    <p className="text-xs text-[#9b91a4]">
                      {t('profile.soulPath', language, { year: birthProfile.currentYear })}
                    </p>
                    <p className="font-display text-xl font-semibold text-[#f0e5d2]">
                      {soulCard.name}
                    </p>
                    <p className="text-xs text-[#8f8599]">
                      {t('profile.yearArcana', language, { name: yearCard.name })}
                    </p>
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-1 text-xs">
                <button
                  type="button"
                  onClick={() => openAstrology('horoscope')}
                  className="inline-flex items-center gap-1.5 font-medium text-[#d9bd91] transition-colors hover:text-[#ead5a9]"
                >
                  {t('profile.horoscopeFor', language, { name: zodiac.name })}
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => openAstrology('horoscope', zodiac.id)}
                  className="text-[#9b91a4] transition-colors hover:text-[#f0e5d2]"
                >
                  {t('profile.constellationMap', language)}
                </button>
                </div>
              </div>
            ) : (
              <div className="flex flex-col justify-between gap-3 border-t border-[#18405a] pt-4 sm:flex-row sm:items-center">
                <p className="text-xs text-[#9b91a4]">
                  {t('profile.birthDateHint', language)}
                </p>
                <button
                  type="button"
                  onClick={() => openProfileEditor('birthDate')}
                  className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 self-start rounded-xl border border-[#1e4d69] px-3.5 py-1.5 text-xs font-medium text-[#d9bd91] transition-colors hover:border-[#d9bd91]/60 hover:bg-[#d9bd91]/10 sm:self-auto"
                >
                  <Calendar className="h-3.5 w-3.5" />
                  {t('profile.setBirthDate', language)}
                </button>
              </div>
            )}
          </>
        )}
      </div>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-[#f0e5d2] sm:text-2xl">{t('profile.statistics', language)}</h2>
        <div className="grid grid-cols-3 gap-2.5 sm:gap-4">
          <div className="rounded-2xl border border-[#18405a] bg-[#0b2136] p-3.5 sm:p-5">
            <p className="font-mono-nums text-xl font-semibold text-[#d9bd91] sm:text-3xl">
              {history.length}
            </p>
              <p className="mt-0.5 text-[11px] text-[#8ea5b6] sm:text-xs">
                {t('profile.completedSpreads', language)}
              </p>
          </div>

          <div className="flex items-center justify-between gap-2 rounded-2xl border border-[#18405a] bg-[#0b2136] p-3.5 sm:gap-4 sm:p-5">
            <div className="min-w-0">
              <p className="font-mono-nums text-xl font-semibold text-[#f0e5d2] sm:text-3xl">
                {openedCardIds.length}
                <span className="text-xs font-normal text-[#8ea5b6] sm:text-base">
                  {' '}
                  / {tarotCards.length}
                </span>
              </p>
              <p className="mt-0.5 truncate text-[11px] text-[#8ea5b6] sm:text-xs">
                {t('profile.studiedArcana', language)}
              </p>
            </div>

            <div className="relative hidden h-12 w-12 shrink-0 items-center justify-center sm:flex sm:h-14 sm:w-14">
              <svg className="h-full w-full -rotate-90" viewBox="0 0 56 56" aria-hidden="true">
                <circle
                  cx="28"
                  cy="28"
                  r={ringRadius}
                  fill="none"
                  stroke="#153850"
                  strokeWidth="3.5"
                />
                <circle
                  cx="28"
                  cy="28"
                  r={ringRadius}
                  fill="none"
                  stroke="#d9bd91"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeDasharray={ringCircumference}
                  strokeDashoffset={ringOffset}
                />
              </svg>
              <span className="font-mono-nums absolute text-[11px] font-semibold text-[#d9bd91]">
                {masteryPercent}%
              </span>
            </div>
          </div>

          <div className="rounded-2xl border border-[#18405a] bg-[#0b2136] p-3.5 sm:p-5">
            <p className="font-mono-nums text-xl font-semibold text-[#f0e5d2] sm:text-3xl">
              {favoriteCards.length}
            </p>
            <p className="mt-0.5 text-[11px] text-[#8ea5b6] sm:text-xs">
              {t('profile.favorites', language)}
            </p>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl font-semibold text-[#f0e5d2]">{t('profile.favorites', language)}</h2>

        {favoriteCards.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
            {favoriteCards.map((card) => (
              <div
                key={card.id}
                className="flex items-center justify-between gap-4 rounded-2xl border border-[#18405a] bg-[#0b2136] p-4"
              >
                <button
                  type="button"
                  onClick={() => openCardInDeck(card.id)}
                  className="flex min-w-0 flex-1 items-center gap-3 text-left transition-colors hover:text-[#d9bd91]"
                >
                  <TarotCardVisual card={card} size="xs" />
                  <div className="min-w-0">
                    <p className="font-display truncate text-lg font-semibold text-[#f0e5d2]">
                      {cards.find((c) => c.id === card.id)?.name ?? card.name}
                    </p>
                    <p className="text-xs text-[#9b91a4]">
                      {t('deck.openInDeck', language)}
                    </p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => toggleFavoriteCard(card.id)}
                  aria-label={t('profile.removeFavorite', language, { name: cards.find((c) => c.id === card.id)?.name ?? card.name })}
                  className="inline-flex min-h-[40px] min-w-[40px] shrink-0 items-center justify-center rounded-lg border border-[#1e4d69] text-[#d9bd91] transition-colors hover:border-red-400/40 hover:text-red-200"
                >
                  <Heart className="h-4 w-4 fill-current" />
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-[#18405a] bg-[#0b2136] p-6 text-center">
              <p className="text-sm text-[#a89eb0]">
                {t('profile.noFavorites', language)}
              </p>
          </div>
        )}
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl font-semibold text-[#f0e5d2]">{t('profile.settings', language)}</h2>

        <div className="divide-y divide-[#18405a] overflow-hidden rounded-2xl border border-[#18405a] bg-[#0b2136]">
          <button
            type="button"
            onClick={() => openAstrology('birth-arcana')}
            className="flex min-h-[64px] w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-[#0f2c46]"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#1a4663] bg-[#071726] text-[#d9bd91]">
                <Star className="h-4 w-4" />
              </div>
              <div>
                <p className="text-sm font-semibold text-[#f0e5d2]">
                  {t('profile.birthArcanaTitle', language)}
                </p>
                <p className="text-xs text-[#9b91a4]">
                  {zodiac.symbol} {zodiac.name}
                    {birthDate
                      ? ` · ${t('profile.birthDateLabel', language, { date: formatIsoToRussianDate(birthDate) })}`
                      : ` · ${t('profile.birthDateSet', language)}`}
                </p>
              </div>
            </div>
            <ChevronRight className="h-4 w-4 text-[#9b91a4]" />
          </button>

          <button
            type="button"
            onClick={() => openAstrology('horoscope')}
            className="flex min-h-[64px] w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-[#0f2c46]"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#1a4663] bg-[#071726] text-[#d9bd91]">
                <Sparkles className="h-4 w-4" />
              </div>
              <div>
                <p className="text-sm font-semibold text-[#f0e5d2]">{t('home.arcanaPlus', language)}</p>
                <p className="text-xs text-[#9b91a4]">
                  {plusInterestRecorded
                    ? t('profile.plusAccess', language)
                    : t('profile.plusDesc', language)}
                </p>
              </div>
            </div>
            <ChevronRight className="h-4 w-4 text-[#9b91a4]" />
          </button>

          <button
            type="button"
            onClick={() => navigateToTab('history')}
            className="flex min-h-[64px] w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-[#0f2c46]"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#1a4663] bg-[#071726] text-[#d9bd91]">
                <Clock className="h-4 w-4" />
              </div>
              <div>
                <p className="text-sm font-semibold text-[#f0e5d2]">{t('profile.history', language)}</p>
                <p className="text-xs text-[#9b91a4]">{t('profile.historyDesc', language)}</p>
              </div>
            </div>
            <ChevronRight className="h-4 w-4 text-[#9b91a4]" />
          </button>

          <button
            type="button"
            onClick={handleExportJournal}
            className="flex min-h-[64px] w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-[#0f2c46]"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#1a4663] bg-[#071726] text-[#d9bd91]">
                <Download className="h-4 w-4" />
              </div>
              <div>
                <p className="text-sm font-semibold text-[#f0e5d2]">{t('profile.journalExport', language)}</p>
                <p className="text-xs text-[#9b91a4]">{t('profile.journalExportDesc', language)}</p>
              </div>
            </div>
            <ChevronRight className="h-4 w-4 text-[#9b91a4]" />
          </button>

          <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-[#18405a] bg-[#0b2136] p-4">
            <select
              value={selectedShareSign}
              onChange={(e) => setSelectedShareSign(e.target.value as any)}
              className="min-h-[40px] rounded-xl border border-[#1e4d69] bg-[#071726] px-3 text-sm text-[#f0e5d2]"
            >
              {localizedSigns.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.symbol} {s.name}
                </option>
              ))}
            </select>
              <button
                type="button"
                onClick={handleShareHoroscope}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-[#d9bd91] px-4 py-2 text-xs font-semibold text-[#061321] hover:bg-[#ead5a9]"
              >
                {t('profile.share', language)}
              </button>
          </div>

          <div className="flex items-center justify-between gap-4 bg-[#081a2b] px-5 py-4">
            <div>
              <p className="text-sm font-medium text-[#f0e5d2]">
                {t('profile.referralLink', language)}
              </p>
              <p className="text-xs text-[#9b91a4]">
                {t('profile.invitedCount', language, { count: referralCount })}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setShowSettings((prev) => !prev)}
            aria-expanded={showSettings}
            className="flex min-h-[64px] w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-[#0f2c46]"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#1a4663] bg-[#071726] text-[#d9bd91]">
                <SlidersHorizontal className="h-4 w-4" />
              </div>
              <div>
                <p className="text-sm font-semibold text-[#f0e5d2]">{t('profile.spreadSettings', language)}</p>
                <p className="text-xs text-[#9b91a4]">{t('profile.reversedNote', language)}</p>
              </div>
            </div>
            <ChevronRight
              className={`h-4 w-4 text-[#9b91a4] transition-transform duration-150 ${
                showSettings ? 'rotate-90' : ''
              }`}
            />
          </button>

          {showSettings && (
            <div className="flex items-center justify-between gap-4 bg-[#081a2b] px-5 py-4">
              <div className="space-y-0.5">
                <p className="text-sm font-medium text-[#f0e5d2]">
                  {t('profile.reversedCards', language)}
                </p>
                <p className="text-xs text-[#9b91a4]">
                  {t('profile.reversedDesc', language)}
                </p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={settings.allowReversedCards}
                onClick={() =>
                  updateSettings({ allowReversedCards: !settings.allowReversedCards })
                }
                className={`relative h-7 w-12 shrink-0 rounded-full border transition-colors ${
                  settings.allowReversedCards
                    ? 'border-[#d9bd91] bg-[#d9bd91]'
                    : 'border-[#1e4d69] bg-[#102e4a]'
                }`}
              >
                <span
                  className={`block h-5 w-5 rounded-full transition-transform ${
                    settings.allowReversedCards
                      ? 'translate-x-5.5 bg-[#0f0e14]'
                      : 'translate-x-0.5 bg-[#a89eb0]'
                  }`}
                />
              </button>
            </div>
          )}
        </div>
      </section>
    </section>
  );
}
