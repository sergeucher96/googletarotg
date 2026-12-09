export function CardCornerWave({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 180 120"
      aria-hidden="true"
      className={`pointer-events-none absolute top-0 right-0 h-28 w-44 select-none ${className}`}
      fill="none"
    >
      <path
        d="M68 0H180V92C155 88 142 66 122 54C96 38 78 24 68 0Z"
        fill="#154759"
        fillOpacity="0.65"
      />
      <path
        d="M112 0H180V58C162 56 150 42 138 30C125 18 118 8 112 0Z"
        fill="#1e6277"
        fillOpacity="0.58"
      />
    </svg>
  );
}

export function HoroscopeSunCrescentEmblem({ className = 'h-20 w-20' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
      fill="none"
    >
      <circle cx="50" cy="50" r="42" stroke="#e6ca86" strokeWidth="4" />
      <circle cx="50" cy="50" r="35" stroke="#e6ca86" strokeWidth="1" strokeOpacity="0.35" />
      {/* 8 radiant sun-star points */}
      {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
        <path
          key={angle}
          d="M50 13 L54.5 29 L45.5 29 Z"
          fill="#e6ca86"
          transform={`rotate(${angle} 50 50)`}
        />
      ))}
      <circle cx="50" cy="50" r="18" fill="#0b2136" stroke="#e6ca86" strokeWidth="2.5" />
      {/* Inner crescent */}
      <path
        d="M52 36C44.8 36 39 42.3 39 50C39 57.7 44.8 64 52 64C47.8 61.5 45.2 56.2 45.2 50C45.2 43.8 47.8 38.5 52 36Z"
        fill="#e6ca86"
      />
    </svg>
  );
}

export function NatalChartOrbitalEmblem({ className = 'h-16 w-16' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
      fill="none"
    >
      {[0, 60, 120].map((angle) => (
        <ellipse
          key={angle}
          cx="50"
          cy="50"
          rx="40"
          ry="16"
          stroke="#e6ca86"
          strokeWidth="3.2"
          transform={`rotate(${angle} 50 50)`}
        />
      ))}
      <circle cx="50" cy="50" r="9.5" fill="#e6ca86" />
      <circle cx="50" cy="12" r="3.5" fill="#4ec6bc" />
      <circle cx="83" cy="68" r="3.2" fill="#e6ca86" />
    </svg>
  );
}
