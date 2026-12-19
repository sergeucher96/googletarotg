import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight, CheckCircle2, Flame, Sparkles, X, XCircle } from 'lucide-react';
import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import type { DailyRitualGuidance } from '../data/astrology';
import type { LunarPhaseInfo, ZodiacSignProfile } from '../types/tarot';
import { CardCornerWave } from './ReferenceEmblems';
import { useLanguage, t } from '../i18n';

export type DailyGuidanceSection = 'tips' | 'rituals' | 'do-donts';

interface DailyInsightModalProps {
  activeSection: DailyGuidanceSection | null;
  onSelectSection: (section: DailyGuidanceSection) => void;
  onClose: () => void;
  onOpenDailyCard: () => void;
  sign: ZodiacSignProfile;
  lunar: LunarPhaseInfo;
  guidance: DailyRitualGuidance;
}

const TABS: ReadonlyArray<{ id: DailyGuidanceSection; labelKey: string }> = [
  { id: 'tips', labelKey: 'dailyinsight.tips' },
  { id: 'rituals', labelKey: 'dailyinsight.rituals' },
  { id: 'do-donts', labelKey: 'dailyinsight.doDonts' },
];

export default function DailyInsightModal({
  activeSection,
  onSelectSection,
  onClose,
  onOpenDailyCard,
  sign,
  lunar,
  guidance,
}: DailyInsightModalProps) {
  const shouldReduceMotion = useReducedMotion();
  const { language } = useLanguage();

  useEffect(() => {
    if (!activeSection) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeSection, onClose]);

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {activeSection && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={t('dailyinsight.dialog', language)}
          initial={shouldReduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#030b14]/84 p-3 backdrop-blur-sm sm:p-6"
          onClick={onClose}
        >
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="relative max-h-[calc(100dvh-1.5rem)] w-full max-w-xl overflow-y-auto overscroll-contain rounded-2xl border border-[#1d4a64] bg-[#0b2136] p-4 shadow-2xl sm:p-6"
          >
            <CardCornerWave />

            <div className="relative z-10 space-y-4">
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <p className="text-xs font-medium text-[#4ec6bc]">
                    {sign.symbol} {sign.name} · {lunar.lunarDay} {t('common.day', language)}
                  </p>
                  <h2 className="font-display text-2xl font-semibold text-[#e6ca86] sm:text-3xl">
                    {t('dailyinsight.title', language)}
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label={t('dailyinsight.close', language)}
                  className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-xl border border-[#1d4a64] bg-[#071726] text-[#9cb1c0] transition-colors hover:text-[#eaf0f4]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div
                role="tablist"
                aria-label={t('dailyinsight.tabsLabel', language)}
                className="flex flex-wrap gap-1 rounded-xl border border-[#184058] bg-[#071726] p-1"
              >
                {TABS.map((tab) => {
                  const isActive = activeSection === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => onSelectSection(tab.id)}
                      className={`min-h-[38px] flex-1 whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                        isActive
                          ? 'bg-[#1a5566] text-[#eaf5f7]'
                          : 'text-[#8ea5b6] hover:text-[#eaf0f4]'
                      }`}
                    >
                      {t(tab.labelKey, language)}
                    </button>
                  );
                })}
              </div>

              {activeSection === 'tips' && (
                <div className="space-y-3 rounded-xl border border-[#184058] bg-[#071726]/80 p-5">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#e6ca86]">
                      <Sparkles className="h-4 w-4" />
                      <span>{t('dailyinsight.focus', language, { element: sign.element })}</span>
                    </div>
                  <h3 className="font-display text-2xl font-semibold text-[#eaf0f4]">
                    {guidance.tipTitle}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#b9ccd6]">{guidance.tipBody}</p>
                </div>
              )}

              {activeSection === 'rituals' && (
                <div className="space-y-4 rounded-xl border border-[#184058] bg-[#071726]/80 p-5">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#e6ca86]">
                      <Flame className="h-4 w-4" />
                      <span>{t('dailyinsight.rituals', language)}</span>
                    </div>
                  <ol className="space-y-3">
                    {guidance.ritualSteps.map((step, index) => (
                      <li key={step} className="flex items-start gap-3 text-sm text-[#c7d6df]">
                        <span className="font-mono-nums flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border border-[#23596e] bg-[#0d273c] text-xs font-semibold text-[#e6ca86]">
                          {index + 1}
                        </span>
                        <span className="leading-relaxed">{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              )}

              {activeSection === 'do-donts' && (
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="space-y-2.5 rounded-xl border border-[#1f5646] bg-[#092124]/80 p-4">
                    <p className="flex items-center gap-1.5 text-xs font-semibold text-[#66c97a]">
                      <CheckCircle2 className="h-4 w-4" />
                      {t('dailyinsight.favorable', language)}
                    </p>
                    <ul className="space-y-2 text-xs leading-relaxed text-[#cfe2dc]">
                      {guidance.doList.map((item) => (
                        <li key={item}>· {item}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-2.5 rounded-xl border border-[#562b34] bg-[#1c1321]/80 p-4">
                    <p className="flex items-center gap-1.5 text-xs font-semibold text-[#d87a7a]">
                      <XCircle className="h-4 w-4" />
                      {t('dailyinsight.postpone', language)}
                    </p>
                    <ul className="space-y-2 text-xs leading-relaxed text-[#dfc9ce]">
                      {guidance.dontList.map((item) => (
                        <li key={item}>· {item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenDailyCard();
                  }}
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#195364] px-5 py-2.5 text-sm font-semibold text-[#eef7f9] transition-colors hover:bg-[#22697d]"
                >
                  {t('dailyinsight.openDaily', language)}
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
