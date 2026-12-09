import { motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';
import type { TarotCard } from '../types/tarot';
import TarotCardVisual from './TarotCardVisual';

interface FlipCardProps {
  card: TarotCard;
  isReversed?: boolean;
  isFlipped: boolean;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  onClick?: () => void;
  title?: string;
  interactiveTilt?: boolean;
}

export default function FlipCard({
  card,
  isReversed = false,
  isFlipped,
  size = 'sm',
  onClick,
  title,
  interactiveTilt = true,
}: FlipCardProps) {
  const shouldReduceMotion = useReducedMotion();
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 30, active: false });

  const enableTilt = interactiveTilt && !shouldReduceMotion;

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!enableTilt || event.pointerType === 'touch') return;
    const rect = event.currentTarget.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    setTilt({
      rotateX: (0.5 - py) * 14,
      rotateY: (px - 0.5) * 16,
      glareX: px * 100,
      glareY: py * 100,
      active: true,
    });
  };

  const handlePointerLeave = () => {
    if (!tilt.active) return;
    setTilt({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 30, active: false });
  };

  const cardInner = (
    <div
      className="card-perspective inline-block"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <motion.div
        animate={
          enableTilt
            ? {
                rotateX: tilt.rotateX,
                rotateY: tilt.rotateY,
                scale: tilt.active ? 1.025 : 1,
              }
            : undefined
        }
        transition={{ type: 'spring', stiffness: 320, damping: 26, mass: 0.6 }}
        className="card-preserve-3d will-change-transform"
      >
        <motion.div
          initial={shouldReduceMotion ? false : { rotateY: 180, scale: 0.9, y: -12, opacity: 0.4 }}
          animate={
            isFlipped
              ? { rotateY: 0, scale: 1, y: 0, opacity: 1 }
              : { rotateY: 180, scale: 1, y: 0, opacity: 1 }
          }
          transition={
            shouldReduceMotion
              ? { duration: 0.16 }
              : {
                  duration: 0.72,
                  ease: [0.22, 1, 0.36, 1],
                }
          }
          className="card-preserve-3d relative will-change-transform"
        >
          <div className="card-backface-hidden relative overflow-hidden rounded-2xl">
            <TarotCardVisual card={card} isReversed={isReversed} size={size} />
            {enableTilt && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 transition-opacity duration-200"
                style={{
                  opacity: tilt.active ? 0.42 : 0,
                  background: `radial-gradient(circle at ${tilt.glareX}% ${tilt.glareY}%, rgba(240, 229, 210, 0.35), rgba(217, 189, 145, 0.08) 40%, transparent 72%)`,
                }}
              />
            )}
          </div>

          <div
            className="card-backface-hidden absolute inset-0"
            style={{ transform: 'rotateY(180deg)' }}
          >
            <TarotCardVisual faceDown size={size} />
          </div>
        </motion.div>
      </motion.div>
    </div>
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        title={title}
        className="group rounded-2xl transition-transform duration-200 ease-out focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d9bd91]"
      >
        {cardInner}
      </button>
    );
  }

  return cardInner;
}
