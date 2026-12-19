import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Calendar, Check, User, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { useLanguage, t } from '../i18n';
import {
  ZODIAC_SIGNS,
  formatIsoToRussianDate,
  getZodiacSignByDate,
  getZodiacSignById,
  parseRussianBirthDateToIso,
} from '../data/astrology';
import { useTarotStore } from '../store/useTarotStore';
import type { ZodiacSignId } from '../types/tarot';
import { CardCornerWave } from './ReferenceEmblems';
import { useLocalizedData } from '../i18n/useLocalizedData';

interface QuickSetupModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function QuickSetupModal({ isOpen, onClose }: QuickSetupModalProps) {
  const shouldReduceMotion = useReducedMotion();
  const { language } = useLanguage();

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={t('quicksetup.dialog', language)}
          initial={shouldReduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#030b14]/84 p-3 backdrop-blur-sm sm:p-6"
          onClick={onClose}
        >
          <QuickSetupDialog onClose={onClose} shouldReduceMotion={Boolean(shouldReduceMotion)} />
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}

function QuickSetupDialog({
  onClose,
  shouldReduceMotion,
}: {
  onClose: () => void;
  shouldReduceMotion: boolean;
}) {
  const userName = useTarotStore((s) => s.userName);
  const zodiacSign = useTarotStore((s) => s.zodiacSign);
  const birthDate = useTarotStore((s) => s.birthDate);
  const setUserName = useTarotStore((s) => s.setUserName);
  const setZodiacSign = useTarotStore((s) => s.setZodiacSign);
  const setBirthDate = useTarotStore((s) => s.setBirthDate);
  const { language } = useLanguage();
  const { zodiacText: getZodiacText } = useLocalizedData();

  const [draftName, setDraftName] = useState(userName);
  const [draftBirthInput, setDraftBirthInput] = useState(() =>
    birthDate ? formatIsoToRussianDate(birthDate) : '',
  );
  const [draftZodiac, setDraftZodiac] = useState<ZodiacSignId>(zodiacSign);
  const [birthError, setBirthError] = useState<string | null>(null);

  const parsedPreviewIso = useMemo(
    () => parseRussianBirthDateToIso(draftBirthInput),
    [draftBirthInput],
  );

  const activeSignProfile = useMemo(() => {
    const sign = getZodiacSignById(draftZodiac);
    const localized = getZodiacText(sign.id);
    return { ...sign, name: localized.name };
  }, [draftZodiac, getZodiacText]);

  const handleBirthChange = (raw: string) => {
    const digits = raw.replace(/\D/g, '').slice(0, 8);
    let formatted = digits;
    if (digits.length > 4) {
      formatted = `${digits.slice(0, 2)}.${digits.slice(2, 4)}.${digits.slice(4)}`;
    } else if (digits.length > 2) {
      formatted = `${digits.slice(0, 2)}.${digits.slice(2)}`;
    }

    setDraftBirthInput(formatted);

      if (digits.length === 8) {
        const iso = parseRussianBirthDateToIso(formatted);
        if (iso) {
          setBirthError(null);
          setDraftZodiac(getZodiacSignByDate(iso));
        } else {
          setBirthError(t('astrology.birthInvalid', language));
        }
      } else {
        setBirthError(null);
      }
  };

  const handleSave = () => {
    const trimmed = draftName.trim();
    if (trimmed) {
      setUserName(trimmed);
    }

    const digits = draftBirthInput.replace(/\D/g, '');
    if (digits.length === 0) {
      setBirthDate(null);
      setZodiacSign(draftZodiac);
    } else if (digits.length < 8) {
      setBirthError(t('astrology.birthShort', language));
      return;
    } else {
      const iso = parseRussianBirthDateToIso(draftBirthInput);
      if (!iso) {
        setBirthError(t('astrology.birthCorrect', language));
        return;
      }
      setBirthDate(iso);
    }

    onClose();
  };

  return (
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0, y: 14, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.98 }}
      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
      onClick={(event) => event.stopPropagation()}
      className="relative max-h-[calc(100dvh-1.5rem)] w-full max-w-xl overflow-y-auto overscroll-contain rounded-2xl border border-[#1d4a64] bg-[#0b2136] p-4 shadow-2xl sm:p-6"
    >
      <CardCornerWave />

            <form
              onSubmit={(event) => {
                event.preventDefault();
                handleSave();
              }}
              className="relative z-10 space-y-5"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1">
                <p className="text-xs font-medium text-[#4ec6bc]">{t('quicksetup.eyebrow', language)}</p>
                <h2 className="font-display text-2xl font-semibold text-[#e6ca86] sm:text-3xl">
                  {t('quicksetup.title', language)}
                </h2>
                <p className="text-xs text-[#9cb1c0]">
                  {t('quicksetup.birth', language)}
                </p>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label={t('quicksetup.close', language)}
                  className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-xl border border-[#1d4a64] bg-[#071726] text-[#9cb1c0] transition-colors hover:text-[#eaf0f4]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                    <label
                      htmlFor="quick-setup-name"
                      className="flex items-center gap-1.5 text-xs font-medium text-[#e6ca86]"
                    >
                      <User className="h-3.5 w-3.5" />
                      {t('quicksetup.name', language)}
                    </label>
                    <input
                      id="quick-setup-name"
                      type="text"
                      value={draftName}
                      maxLength={30}
                      onChange={(event) => setDraftName(event.target.value)}
                      placeholder={t('quicksetup.namePlaceholder', language)}
                      className="min-h-[44px] w-full rounded-xl border border-[#1d4a64] bg-[#071726] px-3.5 text-sm text-[#eaf0f4] placeholder:text-[#6b8698] focus:border-[#4ec6bc] focus:outline-none"
                    />
                </div>

                <div className="space-y-1.5">
                    <label
                      htmlFor="quick-setup-birth"
                      className="flex items-center gap-1.5 text-xs font-medium text-[#e6ca86]"
                    >
                      <Calendar className="h-3.5 w-3.5" />
                      {t('quicksetup.birth', language)}
                    </label>
                    <div className="relative flex items-center">
                      <input
                        id="quick-setup-birth"
                        type="text"
                        inputMode="numeric"
                        value={draftBirthInput}
                        onChange={(event) => handleBirthChange(event.target.value)}
                        placeholder={t('quicksetup.placeholder', language)}
                      aria-invalid={Boolean(birthError)}
                      className={`font-mono-nums min-h-[44px] w-full rounded-xl border bg-[#071726] pr-9 pl-3.5 text-sm text-[#eaf0f4] placeholder:font-sans placeholder:text-[#6b8698] focus:outline-none ${
                        birthError
                          ? 'border-red-400/70 focus:border-red-400'
                          : 'border-[#1d4a64] focus:border-[#4ec6bc]'
                      }`}
                    />
                    {draftBirthInput && (
                      <button
                        type="button"
                        onClick={() => {
                          setDraftBirthInput('');
                          setBirthError(null);
                        }}
                        aria-label={t('quicksetup.clearDate', language)}
                        className="absolute right-2 rounded p-1 text-[#8ea5b6] hover:text-[#eaf0f4]"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                  {birthError ? (
                    <p className="text-xs text-red-300">{birthError}</p>
                  ) : parsedPreviewIso ? (
                    <p className="text-xs text-[#4ec6bc]">
                      {t('quicksetup.signDetected', language, { symbol: activeSignProfile.symbol, name: activeSignProfile.name })}
                    </p>
                  ) : (
                    <p className="text-[11px] text-[#8ea5b6]">
                      {t('quicksetup.signHint', language)}
                    </p>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-xs font-medium text-[#9cb1c0]">
                  {t('quicksetup.sign', language)} · <span className="text-[#e6ca86]">{activeSignProfile.symbol} {activeSignProfile.name}</span> ({activeSignProfile.dateRange})
                </p>
                <div className="grid grid-cols-3 gap-1.5 sm:grid-cols-4">
                  {ZODIAC_SIGNS.map((sign) => {
                    const isSelected = draftZodiac === sign.id;
                    const localizedName = getZodiacText(sign.id).name;
                    return (
                      <button
                        key={sign.id}
                        type="button"
                        onClick={() => setDraftZodiac(sign.id)}
                        className={`flex min-h-[40px] items-center gap-1.5 rounded-xl border px-2.5 py-1.5 text-xs font-medium transition-colors ${
                          isSelected
                            ? 'border-[#4ec6bc] bg-[#195364] font-semibold text-[#eef7f9]'
                            : 'border-[#18405a] bg-[#071726] text-[#9cb1c0] hover:border-[#4ec6bc]/50 hover:text-[#eaf0f4]'
                        }`}
                      >
                        <span aria-hidden="true">{sign.symbol}</span>
                        <span className="truncate">{localizedName}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-end gap-2.5 border-t border-[#18405a] pt-4">
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex min-h-[42px] items-center rounded-xl border border-[#1d4a64] px-4 py-2 text-xs font-medium text-[#9cb1c0] transition-colors hover:text-[#eaf0f4]"
                >
                  {t('quicksetup.cancel', language)}
                </button>
                <button
                  type="submit"
                  className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-[#195364] px-5 py-2 text-xs font-semibold text-[#eef7f9] transition-colors hover:bg-[#22697d]"
                >
                  <Check className="h-4 w-4" />
                  {t('quicksetup.apply', language)}
                </button>
              </div>
      </form>
    </motion.div>
  );
}
