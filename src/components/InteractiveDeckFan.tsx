import { Shuffle, Sparkles } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { useLanguage, t } from '../i18n';
import type { DrawnCard } from '../types/tarot';
import TarotCardVisual from './TarotCardVisual';

interface InteractiveDeckFanProps {
  deck: readonly DrawnCard[];
  pickedCount: number;
  totalToPick: number;
  promptTitle: string;
  promptDescription?: string;
  onPickCard: (cardIndex: number) => void;
  onShuffle: () => void;
  onAutoPickRemaining?: () => void;
}

function useViewportArcConfig() {
  const [width, setWidth] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth : 1024,
  );

  useEffect(() => {
    const onResize = () => setWidth(window.innerWidth);
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  if (width < 480) {
    return { radius: 6, spreadPx: 30, angleStep: 4.5, arcCurvature: 1.4 };
  }
  if (width < 768) {
    return { radius: 8, spreadPx: 32, angleStep: 3.4, arcCurvature: 0.95 };
  }
  return { radius: 11, spreadPx: 34, angleStep: 2.35, arcCurvature: 0.62 };
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export default function InteractiveDeckFan({
  deck,
  pickedCount,
  totalToPick,
  promptTitle,
  promptDescription,
  onPickCard,
  onShuffle,
  onAutoPickRemaining,
}: InteractiveDeckFanProps) {
  const shouldReduceMotion = useReducedMotion();
  const { language } = useLanguage();
  const { radius, spreadPx, angleStep, arcCurvature } = useViewportArcConfig();

  const maxIndex = Math.max(0, deck.length - 1);
  const [centerIndex, setCenterIndex] = useState(() => Math.floor(maxIndex / 2));
  const [isGathering, setIsGathering] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const momentumRafRef = useRef<number | null>(null);
  const dragStateRef = useRef<{
    active: boolean;
    pointerId: number | null;
    startX: number;
    startCenter: number;
    lastX: number;
    lastTime: number;
    velocityCardsPerMs: number;
    movedPx: number;
  }>({
    active: false,
    pointerId: null,
    startX: 0,
    startCenter: 0,
    lastX: 0,
    lastTime: 0,
    velocityCardsPerMs: 0,
    movedPx: 0,
  });

  const safeCenter = clamp(centerIndex, 0, maxIndex);

  const stopMomentum = () => {
    if (momentumRafRef.current !== null) {
      window.cancelAnimationFrame(momentumRafRef.current);
      momentumRafRef.current = null;
    }
  };

  useEffect(() => {
    return () => stopMomentum();
  }, []);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const handleWheel = (event: WheelEvent) => {
      if (Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
      event.preventDefault();
      stopMomentum();
      const deltaCards = event.deltaX / 34;
      setCenterIndex((prev) => clamp(prev + deltaCards, 0, maxIndex));
    };

    el.addEventListener('wheel', handleWheel, { passive: false });
    return () => el.removeEventListener('wheel', handleWheel);
  }, [maxIndex]);

  const handleShuffleClick = () => {
    if (isGathering) return;
    stopMomentum();
    setHoveredIndex(null);
    if (shouldReduceMotion) {
      onShuffle();
      setCenterIndex(Math.floor(maxIndex / 2));
      return;
    }
    setIsGathering(true);
    window.setTimeout(() => {
      onShuffle();
      setCenterIndex(Math.floor(maxIndex / 2));
      setIsGathering(false);
    }, 240);
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0 && event.pointerType === 'mouse') return;
    stopMomentum();
    dragStateRef.current = {
      active: true,
      pointerId: event.pointerId,
      startX: event.clientX,
      startCenter: safeCenter,
      lastX: event.clientX,
      lastTime: event.timeStamp,
      velocityCardsPerMs: 0,
      movedPx: 0,
    };
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragStateRef.current;
    if (!drag.active) return;

    const now = event.timeStamp;
    const dt = Math.max(1, now - drag.lastTime);
    const stepDx = event.clientX - drag.lastX;
    const totalDx = event.clientX - drag.startX;
    drag.movedPx = Math.max(drag.movedPx, Math.abs(totalDx));

    if (drag.movedPx > 6 && !isDragging) {
      setIsDragging(true);
      setHoveredIndex(null);
      try {
        event.currentTarget.setPointerCapture(event.pointerId);
      } catch {
        // Ignore if pointer capture is unsupported
      }
    }

    if (drag.movedPx > 6) {
      const instantVelocity = (-stepDx / spreadPx) / dt;
      drag.velocityCardsPerMs = drag.velocityCardsPerMs * 0.45 + instantVelocity * 0.55;
      const nextCenter = clamp(drag.startCenter - totalDx / spreadPx, 0, maxIndex);
      setCenterIndex(nextCenter);
    }

    drag.lastX = event.clientX;
    drag.lastTime = now;
  };

  const handlePointerEnd = (event: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragStateRef.current;
    if (!drag.active) return;
    const wasDragged = drag.movedPx > 6;
    const pointerId = drag.pointerId;
    let velocity = drag.velocityCardsPerMs;
    drag.active = false;
    drag.pointerId = null;

    if (pointerId !== null) {
      try {
        if (event.currentTarget.hasPointerCapture(pointerId)) {
          event.currentTarget.releasePointerCapture(pointerId);
        }
      } catch {
        // Ignore release errors
      }
    }

    if (wasDragged) {
      if (!shouldReduceMotion && Math.abs(velocity) > 0.004) {
        let lastFrame: number | null = null;
        const stepMomentum = (frameNow: number) => {
          const dt = lastFrame === null ? 16 : Math.min(32, Math.max(1, frameNow - lastFrame));
          lastFrame = frameNow;
          velocity *= Math.pow(0.92, dt / 16);

          setCenterIndex((prev) => {
            const next = clamp(prev + velocity * dt, 0, maxIndex);
            if (next === 0 || next === maxIndex) {
              velocity = 0;
            }
            return next;
          });

          if (Math.abs(velocity) > 0.0012) {
            momentumRafRef.current = window.requestAnimationFrame(stepMomentum);
          } else {
            momentumRafRef.current = null;
            setCenterIndex((prev) => clamp(Math.round(prev), 0, maxIndex));
          }
        };
        momentumRafRef.current = window.requestAnimationFrame(stepMomentum);
      } else {
        setCenterIndex((prev) => clamp(Math.round(prev), 0, maxIndex));
      }

      window.setTimeout(() => {
        setIsDragging(false);
      }, 40);
    } else {
      setIsDragging(false);
    }
  };

  const handleStageKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      stopMomentum();
      setCenterIndex((prev) => clamp(Math.round(prev) - 1, 0, maxIndex));
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      stopMomentum();
      setCenterIndex((prev) => clamp(Math.round(prev) + 1, 0, maxIndex));
    }
  };

  const isSelectionComplete = pickedCount >= totalToPick;

  const handleCardClick = (deckIndex: number) => {
    if (
      isSelectionComplete ||
      isGathering ||
      isDragging ||
      dragStateRef.current.movedPx > 6
    ) {
      return;
    }
    stopMomentum();
    onPickCard(deckIndex);
  };

  const roundedCenter = Math.round(safeCenter);
  const startIdx = Math.max(0, roundedCenter - radius - 1);
  const endIdx = Math.min(maxIndex, roundedCenter + radius + 1);
  const visibleSlice = deck.slice(startIdx, endIdx + 1);

  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-[#18405a] bg-gradient-to-b from-[#0d243b] via-[#091c2e] to-[#061321] p-4 select-none sm:p-6 ${
        isSelectionComplete ? 'pointer-events-none' : ''
      }`}
    >
      {/* Soft teal & golden halo and subtle astrolabe arcs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-64 w-[520px] -translate-x-1/2 -translate-y-1/3 rounded-full bg-[#4ec6bc]/[0.07] blur-3xl"
      />
      <svg
        aria-hidden="true"
        viewBox="0 0 600 280"
        fill="none"
        className="pointer-events-none absolute bottom-0 left-1/2 h-56 w-[580px] -translate-x-1/2 opacity-25"
      >
        <circle cx="300" cy="360" r="240" stroke="#e6ca86" strokeWidth="0.7" strokeDasharray="3 5" />
        <circle cx="300" cy="360" r="295" stroke="#4ec6bc" strokeWidth="0.6" strokeOpacity="0.6" />
        <circle cx="300" cy="360" r="185" stroke="#e6ca86" strokeWidth="0.6" strokeOpacity="0.4" />
      </svg>

      <div className="relative z-10 flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1">
          {totalToPick > 1 && (
            <p className="font-mono-nums text-xs font-semibold text-[#e6ca86]">
              {t('deckFan.step', language, { current: Math.min(pickedCount + 1, totalToPick), total: totalToPick })}
            </p>
          )}
          <h2 className="font-display text-xl font-semibold text-[#eaf0f4] sm:text-2xl">
            {promptTitle}
          </h2>
          {promptDescription && (
            <p className="max-w-2xl text-xs text-[#9cb1c0] sm:text-sm">{promptDescription}</p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleShuffleClick}
            disabled={isGathering}
            className="inline-flex min-h-[42px] shrink-0 items-center gap-2 whitespace-nowrap rounded-xl border border-[#1d4a64] bg-[#0b2136] px-4 py-2 text-xs font-semibold text-[#eaf0f4] transition-colors hover:border-[#4ec6bc]/70 hover:text-[#e6ca86] disabled:opacity-60"
          >
            <Shuffle className="h-3.5 w-3.5" />
            {t('deckFan.shuffle', language)}
          </button>

          {onAutoPickRemaining && (
            <button
              type="button"
              onClick={onAutoPickRemaining}
              className="inline-flex min-h-[42px] shrink-0 items-center gap-2 whitespace-nowrap rounded-xl border border-[#1d4a64] bg-[#071726] px-4 py-2 text-xs font-medium text-[#9cb1c0] transition-colors hover:border-[#4ec6bc]/60 hover:text-[#eaf0f4]"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#e6ca86]" />
              {totalToPick === 1 ? t('deckFan.drawOne', language) : t('deckFan.drawRest', language)}
            </button>
          )}
        </div>
      </div>

      <div
        ref={stageRef}
        tabIndex={0}
        aria-label={t('deckFan.stageLabel', language)}
        onKeyDown={handleStageKeyDown}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerEnd}
        onPointerCancel={handlePointerEnd}
        style={{ touchAction: 'pan-y' }}
        className={`relative z-10 mt-4 flex h-[212px] w-full items-center justify-center rounded-xl focus:outline-none focus-visible:ring-1 focus-visible:ring-[#4ec6bc]/60 sm:h-[240px] ${
          isDragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
      >
        {visibleSlice.map((card, localIdx) => {
          const deckIndex = startIdx + localIdx;
          const offset = deckIndex - safeCenter;
          const absOffset = Math.abs(offset);

          const x = shouldReduceMotion || isGathering ? 0 : offset * spreadPx;
          const rotate = shouldReduceMotion || isGathering ? 0 : offset * angleStep;
          const arcY =
            shouldReduceMotion || isGathering ? 0 : absOffset * absOffset * arcCurvature;
          const edgeFade =
            absOffset > radius - 0.8 ? Math.max(0, 1 - (absOffset - (radius - 0.8)) * 0.55) : 1;
          const depthScale = 1 - absOffset * 0.011;
          const isHovered = hoveredIndex === deckIndex && !isGathering && !isDragging;

          return (
            <motion.button
              key={card.cardId}
              type="button"
              initial={false}
              animate={
                shouldReduceMotion
                  ? { opacity: edgeFade }
                  : {
                      opacity: edgeFade,
                      x,
                      y: isHovered ? arcY - 24 : arcY,
                      rotate: isHovered ? rotate * 0.42 : rotate,
                      scale: isHovered ? 1.075 : depthScale,
                    }
              }
              transition={
                shouldReduceMotion
                  ? { duration: 0.1 }
                  : isDragging
                    ? { duration: 0.03, ease: 'linear' }
                    : {
                        type: 'spring',
                        stiffness: 250,
                        damping: 28,
                        mass: 0.82,
                      }
              }
              onClick={() => handleCardClick(deckIndex)}
              onMouseEnter={() => !isDragging && setHoveredIndex(deckIndex)}
              onMouseLeave={() => setHoveredIndex((curr) => (curr === deckIndex ? null : curr))}
              onFocus={() => setHoveredIndex(deckIndex)}
              onBlur={() => setHoveredIndex((curr) => (curr === deckIndex ? null : curr))}
              aria-label={t('deckFan.cardLabel', language)}
              style={{
                zIndex: isHovered ? 60 : Math.round(40 - absOffset),
                transformOrigin: '50% 86%',
              }}
              className="absolute rounded-xl will-change-transform focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4ec6bc]"
            >
              <div
                className={`rounded-xl transition-shadow duration-200 ${
                  isHovered
                    ? 'shadow-[0_20px_38px_rgba(78,198,188,0.28)] ring-2 ring-[#e6ca86]/90'
                    : 'shadow-[0_10px_22px_rgba(0,0,0,0.5)]'
                }`}
              >
                <TarotCardVisual faceDown size="sm" />
              </div>
            </motion.button>
          );
        })}

        {/* Soft midnight-navy edge vignettes so cards emerge smoothly out of shadow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-50 w-10 bg-gradient-to-r from-[#081929] to-transparent sm:w-20"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-50 w-10 bg-gradient-to-l from-[#081929] to-transparent sm:w-20"
        />
      </div>

      <p className="relative z-10 mt-3 text-center text-xs text-[#8ea5b6]">
        {t('deckFan.hint', language)}
      </p>
    </div>
  );
}
