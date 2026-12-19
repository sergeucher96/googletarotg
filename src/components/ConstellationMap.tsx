import { motion, useReducedMotion } from 'motion/react';
import { useLanguage, t } from '../i18n';
import type { ZodiacSignProfile } from '../types/tarot';

interface ConstellationMapProps {
  sign: ZodiacSignProfile;
  className?: string;
}

export default function ConstellationMap({ sign, className = '' }: ConstellationMapProps) {
  const { language } = useLanguage();
  const shouldReduceMotion = useReducedMotion();

  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-[#18405a] bg-gradient-to-b from-[#091c2e] via-[#061321] to-[#05101c] ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(217,189,145,0.08),transparent_70%)]"
      />

      <svg viewBox="0 0 100 100" className="relative z-10 h-full w-full" role="img" aria-label={t('constellationMap.ariaLabel', language, { name: sign.name })}>
        {/* Celestial astrolabe coordinate rings */}
        <circle cx="50" cy="50" r="42" fill="none" stroke="#d9bd91" strokeWidth="0.25" strokeOpacity="0.22" />
        <circle
          cx="50"
          cy="50"
          r="28"
          fill="none"
          stroke="#d9bd91"
          strokeWidth="0.2"
          strokeDasharray="1.5 2"
          strokeOpacity="0.2"
        />
        <path
          d="M50 6v88M6 50h88"
          stroke="#d9bd91"
          strokeWidth="0.2"
          strokeOpacity="0.14"
        />

        {/* Subtle ambient field stars */}
        <circle cx="14" cy="18" r="0.35" fill="#f0e5d2" fillOpacity="0.35" />
        <circle cx="88" cy="14" r="0.4" fill="#f0e5d2" fillOpacity="0.4" />
        <circle cx="12" cy="84" r="0.3" fill="#f0e5d2" fillOpacity="0.3" />
        <circle cx="86" cy="88" r="0.35" fill="#f0e5d2" fillOpacity="0.35" />
        <circle cx="62" cy="12" r="0.3" fill="#f0e5d2" fillOpacity="0.28" />
        <circle cx="18" cy="60" r="0.3" fill="#f0e5d2" fillOpacity="0.25" />

        {/* Constellation connecting lines */}
        {sign.edges.map(([fromIdx, toIdx], idx) => {
          const from = sign.stars[fromIdx];
          const to = sign.stars[toIdx];
          if (!from || !to) return null;
          return (
            <motion.line
              key={`${sign.id}-edge-${idx}`}
              x1={from.x}
              y1={from.y}
              x2={to.x}
              y2={to.y}
              stroke="#d9bd91"
              strokeWidth="0.48"
              strokeOpacity="0.6"
              initial={shouldReduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.35, delay: idx * 0.04 }}
            />
          );
        })}

        {/* Constellation stars */}
        {sign.stars.map((star, idx) => {
          const r = star.magnitude === 1 ? 1.55 : star.magnitude === 2 ? 1.05 : 0.75;
          return (
            <g key={`${sign.id}-star-${idx}`}>
              {star.magnitude === 1 && (
                <>
                  <circle cx={star.x} cy={star.y} r="3.4" fill="#d9bd91" fillOpacity="0.16" />
                  <path
                    d={`M${star.x} ${star.y - 3.2}V${star.y + 3.2}M${star.x - 3.2} ${star.y}H${star.x + 3.2}`}
                    stroke="#f0e5d2"
                    strokeWidth="0.28"
                    strokeOpacity="0.7"
                  />
                </>
              )}
              <circle
                cx={star.x}
                cy={star.y}
                r={r}
                fill={star.magnitude === 1 ? '#f6ebd8' : '#d9bd91'}
              />
              {star.name && (
                <text
                  x={star.x}
                  y={star.y + 5.2}
                  textAnchor="middle"
                  fill="#b8aec0"
                  fontSize="3.1"
                  fontFamily="var(--font-sans)"
                >
                  {star.name}
                </text>
              )}
            </g>
          );
        })}
      </svg>

      <div className="pointer-events-none absolute right-3 bottom-2.5 left-3 flex items-center justify-between text-[11px] text-[#9b91a4]">
        <span>{sign.latinName}</span>
        <span>{sign.element}</span>
      </div>
    </div>
  );
}
