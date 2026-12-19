import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight, RotateCcw, Sparkles, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { useLanguage, t } from '../i18n';
import { type MagicBallPrediction } from '../data/astrology';
import { MAGIC_BALL_IMAGE } from '../data/cards';
import { CardCornerWave } from './ReferenceEmblems';
import { useLocalizedData } from '../i18n/useLocalizedData';

interface MagicBallModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenTarotQuestion: () => void;
}

export default function MagicBallModal({
  isOpen,
  onClose,
  onOpenTarotQuestion,
}: MagicBallModalProps) {
  const shouldReduceMotion = useReducedMotion();
  const { language } = useLanguage();
  const { magicBall } = useLocalizedData();
  const [question, setQuestion] = useState('');
  const [isDivining, setIsDivining] = useState(false);
  const [prediction, setPrediction] = useState<MagicBallPrediction | null>(null);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  const handleAskSphere = () => {
    if (isDivining) return;
    setIsDivining(true);
    setPrediction(null);

    window.setTimeout(() => {
      const idx = Math.floor(Math.random() * magicBall.length);
      setPrediction(magicBall[idx] as MagicBallPrediction);
      setIsDivining(false);
    }, shouldReduceMotion ? 120 : 620);
  };

  const handleReset = () => {
    setQuestion('');
    setPrediction(null);
    setIsDivining(false);
  };

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={t('magicball.title', language)}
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
            className="relative max-h-[calc(100dvh-1.5rem)] w-full max-w-md overflow-y-auto overscroll-contain rounded-2xl border border-[#1d4a64] bg-[#0b2136] p-4 shadow-2xl sm:p-6"
          >
            <CardCornerWave />

            <div className="relative z-10 space-y-4">
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-0.5">
                  <p className="text-xs font-medium text-[#4ec6bc]">{t('magicball.eyebrow', language)}</p>
                  <h2 className="font-display text-2xl font-semibold text-[#e6ca86]">
                    {t('magicball.title', language)}
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label={t('magicball.close', language)}
                  className="inline-flex min-h-[38px] min-w-[38px] items-center justify-center rounded-xl border border-[#1d4a64] bg-[#071726] text-[#9cb1c0] transition-colors hover:text-[#eaf0f4]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="flex flex-col items-center gap-3.5">
                <button
                  type="button"
                  onClick={handleAskSphere}
                  aria-label={t('magicball.touch', language)}
                  className="group relative flex h-32 w-32 items-center justify-center overflow-hidden rounded-full border-2 border-[#4ec6bc]/70 bg-[#061321] shadow-[0_0_32px_rgba(78,198,188,0.16)] transition-transform active:scale-95 sm:h-36 sm:w-36"
                >
                  {!imgError ? (
                    <img
                      src={MAGIC_BALL_IMAGE}
                      alt={t('magicball.imgAlt', language)}
                      referrerPolicy="no-referrer"
                      onError={() => setImgError(true)}
                      className={`h-full w-full object-cover transition-transform duration-500 ${
                        isDivining ? 'scale-110 opacity-70' : 'group-hover:scale-105'
                      }`}
                    />
                  ) : (
                    <Sparkles className="h-10 w-10 text-[#4ec6bc]" />
                  )}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#061321]/80 via-transparent to-transparent" />
                  <span className="pointer-events-none absolute bottom-3 text-[11px] font-medium text-[#eaf0f4]">
                    {isDivining ? t('magicball.divining', language) : t('magicball.tap', language)}
                  </span>
                </button>

                <div className="w-full space-y-2">
                  <label htmlFor="magic-ball-question" className="sr-only">
                    {t('magicball.questionLabel', language)}
                  </label>
                  <input
                    id="magic-ball-question"
                    type="text"
                    value={question}
                    maxLength={120}
                    onChange={(event) => setQuestion(event.target.value)}
                    onKeyDown={(event) => {
                      if (event.key === 'Enter') handleAskSphere();
                    }}
                    placeholder={t('magicball.placeholder', language)}
                    className="min-h-[44px] w-full rounded-xl border border-[#1d4a64] bg-[#071726] px-4 text-sm text-[#eaf0f4] placeholder:text-[#6b8698] focus:border-[#4ec6bc] focus:outline-none"
                  />
                </div>
              </div>

              {prediction && (
                <motion.div
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-1.5 rounded-xl border border-[#1e5268] bg-[#071726]/90 p-4"
                >
                  <p
                    className={`text-xs font-semibold ${
                      prediction.tone === 'yes'
                        ? 'text-[#66c97a]'
                        : prediction.tone === 'wait'
                          ? 'text-[#d87a7a]'
                          : 'text-[#e6ca86]'
                    }`}
                  >
                    {t('magicball.sign', language)}
                  </p>
                  <h3 className="font-display text-2xl font-semibold text-[#eaf0f4]">
                    {prediction.headline}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#b9ccd6]">{prediction.detail}</p>
                </motion.div>
              )}

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleAskSphere}
                  disabled={isDivining}
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#195364] px-5 py-2.5 text-sm font-semibold text-[#eef7f9] transition-colors hover:bg-[#22697d] disabled:opacity-60"
                >
                  {prediction ? t('magicball.again', language) : t('magicball.getAnswer', language)}
                </button>

                {prediction && (
                  <>
                    <button
                      type="button"
                      onClick={handleReset}
                      aria-label={t('magicball.reset', language)}
                      className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-[#1d4a64] bg-[#071726] text-[#9cb1c0] transition-colors hover:text-[#eaf0f4]"
                    >
                      <RotateCcw className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onOpenTarotQuestion();
                      }}
                      className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[#1d4a64] bg-[#071726] px-4 py-2 text-xs font-semibold text-[#e6ca86] transition-colors hover:border-[#e6ca86]/60"
                    >
                      {t('magicball.readTarot', language)}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
