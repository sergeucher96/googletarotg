import type { SuitType, TarotCard } from '../types/tarot';

interface ArcanaArtworkProps {
  card: TarotCard;
  className?: string;
}

function MiniSuitSymbol({
  suit,
  x,
  y,
  scale = 1,
}: {
  suit: SuitType;
  x: number;
  y: number;
  scale?: number;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {suit === 'wands' && (
        <g>
          <path d="M0 -11V11" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
          <path d="M-3 -4c1.8-2.4 4.2-2.4 6 0M-3 3c1.8-2 4.2-2 6 0" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
          <path d="M0 -14c1.6 1.8 2 3.2 0 4.5-2-1.3-1.6-2.7 0-4.5Z" fill="currentColor" />
        </g>
      )}
      {suit === 'cups' && (
        <g>
          <path d="M-6 -7H6C6 -0.5 3.6 3.5 0 3.5S-6 -0.5-6 -7Z" stroke="currentColor" strokeWidth="1.45" strokeLinejoin="round" />
          <path d="M0 3.5V10.5M-4.5 10.5H4.5" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" />
          <path d="M-3.5 -3.5c2 1.2 5 1.2 7 0" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
        </g>
      )}
      {suit === 'swords' && (
        <g>
          <path d="M0 -13V11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M-2.2 -9L0 -13.5L2.2 -9" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M-5.5 5.5H5.5M-2.2 11H2.2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </g>
      )}
      {suit === 'pentacles' && (
        <g>
          <circle cx="0" cy="0" r="8.5" stroke="currentColor" strokeWidth="1.35" />
          <path
            d="M0 -7.2L2.1 -1.8L7.6 -1.4L3.3 2.1L4.7 7.4L0 4.4L-4.7 7.4L-3.3 2.1L-7.6 -1.4L-2.1 -1.8Z"
            stroke="currentColor"
            strokeWidth="1.1"
            strokeLinejoin="round"
          />
        </g>
      )}
    </g>
  );
}

const PIP_COORDS: Record<number, ReadonlyArray<readonly [number, number]>> = {
  1: [[60, 75]],
  2: [
    [60, 48],
    [60, 102],
  ],
  3: [
    [60, 42],
    [40, 96],
    [80, 96],
  ],
  4: [
    [41, 48],
    [79, 48],
    [41, 100],
    [79, 100],
  ],
  5: [
    [40, 44],
    [80, 44],
    [60, 74],
    [40, 104],
    [80, 104],
  ],
  6: [
    [41, 42],
    [79, 42],
    [41, 74],
    [79, 74],
    [41, 106],
    [79, 106],
  ],
  7: [
    [60, 36],
    [39, 60],
    [81, 60],
    [39, 86],
    [81, 86],
    [39, 112],
    [81, 112],
  ],
  8: [
    [41, 36],
    [79, 36],
    [41, 61],
    [79, 61],
    [41, 87],
    [79, 87],
    [41, 112],
    [79, 112],
  ],
  9: [
    [37, 42],
    [60, 42],
    [83, 42],
    [37, 74],
    [60, 74],
    [83, 74],
    [37, 106],
    [60, 106],
    [83, 106],
  ],
  10: [
    [60, 31],
    [39, 50],
    [81, 50],
    [39, 73],
    [81, 73],
    [60, 86],
    [39, 99],
    [81, 99],
    [60, 114],
    [60, 60],
  ],
};

function MajorArcanaIllustration({ id }: { id: number }) {
  switch (id) {
    case 0: // Шут
      return (
        <g>
          <circle cx="88" cy="36" r="10" stroke="currentColor" strokeWidth="1.4" />
          <path d="M88 21v4M88 47v4M73 36h4M99 36h4M78 26l3 3M95 43l3 3M98 26l-3 3M81 43l-3 3" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
          <path d="M20 116L54 90L62 98L48 118" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M40 58c8-10 18-10 24 0M52 46c-5-8-14-10-18-3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          <circle cx="52" cy="70" r="9" stroke="currentColor" strokeWidth="1.4" />
          <path d="M52 79v11M46 66l12 8" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
        </g>
      );
    case 1: // Маг
      return (
        <g>
          <path d="M44 36c0-5 7-7 16 0 9 7 16 5 16 0s-7-7-16 0c-9 7-16 5-16 0Z" stroke="currentColor" strokeWidth="1.5" />
          <path d="M60 48v42M46 64h28" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M26 98h68M32 98v20M88 98v20" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          <MiniSuitSymbol suit="wands" x={36} y={84} scale={0.55} />
          <MiniSuitSymbol suit="cups" x={52} y={84} scale={0.55} />
          <MiniSuitSymbol suit="swords" x={68} y={84} scale={0.55} />
          <MiniSuitSymbol suit="pentacles" x={84} y={84} scale={0.55} />
        </g>
      );
    case 2: // Верховная Жрица
      return (
        <g>
          <rect x="26" y="34" width="12" height="82" stroke="currentColor" strokeWidth="1.4" />
          <rect x="82" y="34" width="12" height="82" stroke="currentColor" strokeWidth="1.4" />
          <circle cx="60" cy="48" r="9" stroke="currentColor" strokeWidth="1.4" />
          <path d="M43 44c4 6 10 9 17 9s13-3 17-9" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
          <path d="M44 106c5-8 27-8 32 0" stroke="currentColor" strokeWidth="1.4" />
          <rect x="52" y="68" width="16" height="24" rx="2" stroke="currentColor" strokeWidth="1.3" />
          <path d="M56 76h8M56 82h8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
        </g>
      );
    case 3: // Императрица
      return (
        <g>
          <path d="M42 40l6-9 6 7 6-9 6 7 6-9 6 9" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="60" cy="64" r="15" stroke="currentColor" strokeWidth="1.5" />
          <path d="M60 79v28M49 94h22" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M26 112c10-6 20-6 34 0s24 6 34 0" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
        </g>
      );
    case 4: // Император
      return (
        <g>
          <path d="M32 114V56l14-12h28l14 12v58" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M42 114V68h36v46" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="60" cy="54" r="7" stroke="currentColor" strokeWidth="1.4" />
          <path d="M44 38c3-7 11-7 16 0 5-7 13-7 16 0" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M60 72v26M52 82h16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </g>
      );
    case 5: // Иерофант
      return (
        <g>
          <path d="M60 28v82M48 42h24M44 52h32M50 62h20" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M40 88l40 24M80 88l-40 24" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="38" cy="86" r="5" stroke="currentColor" strokeWidth="1.4" />
          <circle cx="82" cy="86" r="5" stroke="currentColor" strokeWidth="1.4" />
        </g>
      );
    case 6: // Влюблённые
      return (
        <g>
          <circle cx="60" cy="36" r="10" stroke="currentColor" strokeWidth="1.4" />
          <path d="M60 20v4M60 48v4M44 36h4M72 36h4M49 25l3 3M68 44l3 3M71 25l-3 3M52 44l-3 3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
          <circle cx="46" cy="82" r="16" stroke="currentColor" strokeWidth="1.4" />
          <circle cx="74" cy="82" r="16" stroke="currentColor" strokeWidth="1.4" />
          <path d="M36 112c8-6 40-6 48 0" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
        </g>
      );
    case 7: // Колесница
      return (
        <g>
          <path d="M30 48h60l-6 46H36l-6-46Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M30 48l30-16 30 16" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
          <circle cx="32" cy="96" r="12" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="88" cy="96" r="12" stroke="currentColor" strokeWidth="1.5" />
          <path d="M60 56l3 7h7l-5.5 4.5 2 7-6.5-4.5-6.5 4.5 2-7L50 63h7l3-7Z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
        </g>
      );
    case 8: // Сила
      return (
        <g>
          <path d="M44 36c0-5 7-7 16 0 9 7 16 5 16 0s-7-7-16 0c-9 7-16 5-16 0Z" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="60" cy="80" r="22" stroke="currentColor" strokeWidth="1.4" strokeDasharray="3 3" />
          <circle cx="60" cy="80" r="13" stroke="currentColor" strokeWidth="1.5" />
          <path d="M54 76l6-6 6 6M53 84c4 4 10 4 14 0" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      );
    case 9: // Отшельник
      return (
        <g>
          <path d="M22 114L50 80L64 94L82 72L98 114" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
          <path d="M60 30v12M51 42h18l3 22H48l3-22Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M60 47l4.5 7.5h-9L60 47ZM60 58.5l-4.5-7.5h9L60 58.5Z" stroke="currentColor" strokeWidth="1" strokeLinejoin="round" />
          <path d="M38 52h4M78 52h4M42 40l3 3M75 40l-3 3" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
        </g>
      );
    case 10: // Колесо Фортуны
      return (
        <g>
          <circle cx="60" cy="75" r="32" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="60" cy="75" r="22" stroke="currentColor" strokeWidth="1.1" />
          <circle cx="60" cy="75" r="6" stroke="currentColor" strokeWidth="1.4" />
          <path d="M60 43v64M28 75h64M37 52l46 46M83 52L37 98" stroke="currentColor" strokeWidth="1.15" />
          <circle cx="30" cy="38" r="3" fill="currentColor" />
          <circle cx="90" cy="38" r="3" fill="currentColor" />
          <circle cx="30" cy="112" r="3" fill="currentColor" />
          <circle cx="90" cy="112" r="3" fill="currentColor" />
        </g>
      );
    case 11: // Справедливость
      return (
        <g>
          <path d="M60 28v86M32 52h56" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M32 52l-9 26h18l-9-26ZM88 52l-9 26h18l-9-26Z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
          <path d="M21 78c4 7 18 7 22 0M77 78c4 7 18 7 22 0" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M48 114h24" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </g>
      );
    case 12: // Повешенный
      return (
        <g>
          <path d="M28 38h64M60 38v42" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M38 38v76M82 38v76" stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.6" />
          <circle cx="60" cy="92" r="11" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="60" cy="92" r="17" stroke="currentColor" strokeWidth="1" strokeDasharray="2 3" />
        </g>
      );
    case 13: // Смерть
      return (
        <g>
          <path d="M22 108h76" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M40 108a20 20 0 0 1 40 0" stroke="currentColor" strokeWidth="1.5" />
          <path d="M60 76v6M36 88l4 4M84 88l-4 4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
          <circle cx="60" cy="48" r="14" stroke="currentColor" strokeWidth="1.5" />
          <path d="M65 35a12 12 0 1 0 0 26 9.5 9.5 0 1 1 0-26Z" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeWidth="1.2" />
        </g>
      );
    case 14: // Умеренность
      return (
        <g>
          <path d="M30 42h20l-4 18H34l-4-18Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
          <path d="M70 90h20l-4 18H74l-4-18Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
          <path d="M44 60c6 12 24 14 32 30M40 62c6 14 24 16 32 30" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M60 46l12 22H48l12-22Z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
        </g>
      );
    case 15: // Дьявол
      return (
        <g>
          <circle cx="60" cy="70" r="26" stroke="currentColor" strokeWidth="1.3" />
          <path d="M60 95L46 53L81 78H39L74 53L60 95Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
          <path d="M36 108c6-4 14-4 18 0M66 108c6-4 14-4 18 0" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </g>
      );
    case 16: // Башня
      return (
        <g>
          <path d="M44 114L48 54h24l4 60H44Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M43 48l6-10 11 8 11-8 6 10" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
          <path d="M88 24L62 46l10 3-16 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M52 72h16M52 88h16" stroke="currentColor" strokeWidth="1.2" />
        </g>
      );
    case 17: // Звезда
      return (
        <g>
          <path
            d="M60 32l4.5 14.5L79 51l-14.5 4.5L60 70l-4.5-14.5L41 51l14.5-4.5L60 32Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <circle cx="34" cy="40" r="2.2" fill="currentColor" />
          <circle cx="86" cy="40" r="2.2" fill="currentColor" />
          <circle cx="30" cy="64" r="1.8" fill="currentColor" />
          <circle cx="90" cy="64" r="1.8" fill="currentColor" />
          <path d="M26 100c12-6 22 6 34 0s22 6 34 0M30 112c10-5 20 5 30 0s20 5 30 0" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" />
        </g>
      );
    case 18: // Луна
      return (
        <g>
          <circle cx="60" cy="52" r="18" stroke="currentColor" strokeWidth="1.5" />
          <path d="M64 36a14 14 0 1 0 0 32 10.5 10.5 0 1 1 0-32Z" stroke="currentColor" strokeWidth="1.2" />
          <rect x="26" y="76" width="12" height="36" stroke="currentColor" strokeWidth="1.4" />
          <rect x="82" y="76" width="12" height="36" stroke="currentColor" strokeWidth="1.4" />
          <path d="M60 114c-8-10 8-16 0-28" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </g>
      );
    case 19: // Солнце
      return (
        <g>
          <circle cx="60" cy="74" r="18" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="60" cy="74" r="10" stroke="currentColor" strokeWidth="1.1" />
          <path
            d="M60 34v14M60 100v14M20 74h14M86 74h14M32 46l10 10M78 92l10 10M88 46L78 56M42 92L32 102M45 38l5 12M70 98l5 12M96 59l-12 5M36 84l-12 5M75 38l-5 12M50 98l-5 12M24 59l12 5M84 84l12 5"
            stroke="currentColor"
            strokeWidth="1.35"
            strokeLinecap="round"
          />
        </g>
      );
    case 20: // Суд
      return (
        <g>
          <path d="M60 28v32M52 60h16l8 16H44l8-16Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M36 96c8-10 16-10 24 0 8-10 16-10 24 0" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M26 112h68M46 86l-8 10M74 86l8 10M60 82v14" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
        </g>
      );
    default: // XXI Мир
      return (
        <g>
          <ellipse cx="60" cy="74" rx="24" ry="34" stroke="currentColor" strokeWidth="1.6" />
          <ellipse cx="60" cy="74" rx="18" ry="27" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" />
          <path d="M60 54v40M48 74h24" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          <circle cx="28" cy="36" r="3" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="92" cy="36" r="3" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="28" cy="112" r="3" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="92" cy="112" r="3" stroke="currentColor" strokeWidth="1.2" />
        </g>
      );
  }
}

function MinorArcanaIllustration({ suit, rankIndex }: { suit: SuitType; rankIndex: number }) {
  // Ace (0): Radiant focal emblem
  if (rankIndex === 0) {
    return (
      <g>
        <circle cx="60" cy="74" r="28" stroke="currentColor" strokeWidth="1.2" strokeDasharray="2 3" />
        <circle cx="60" cy="74" r="19" stroke="currentColor" strokeWidth="1.1" />
        <path d="M60 36v7M60 105v7M22 74h7M91 74h7" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
        <MiniSuitSymbol suit={suit} x={60} y={74} scale={1.45} />
      </g>
    );
  }

  // Pip cards 2..10 (rankIndex 1..9)
  if (rankIndex >= 1 && rankIndex <= 9) {
    const count = rankIndex + 1;
    const coords = PIP_COORDS[count] ?? PIP_COORDS[1];
    const scale = count <= 4 ? 0.92 : count <= 7 ? 0.72 : 0.62;
    return (
      <g>
        <circle cx="60" cy="74" r="36" stroke="currentColor" strokeWidth="0.8" strokeOpacity="0.24" />
        {coords.map(([px, py], idx) => (
          <MiniSuitSymbol key={idx} suit={suit} x={px} y={py} scale={scale} />
        ))}
      </g>
    );
  }

  // Court cards: Page (10), Knight (11), Queen (12), King (13)
  if (rankIndex === 10) {
    // Паж — свиток и перо
    return (
      <g>
        <path d="M36 46c8-8 18-10 26-8M48 38l-6 12" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
        <circle cx="60" cy="78" r="20" stroke="currentColor" strokeWidth="1.3" />
        <MiniSuitSymbol suit={suit} x={60} y={78} scale={1.15} />
        <path d="M36 112h48" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      </g>
    );
  }

  if (rankIndex === 11) {
    // Рыцарь — крылатый геральдический щит и стремительная диагональ
    return (
      <g>
        <path d="M30 98L90 42" stroke="currentColor" strokeWidth="1.1" strokeOpacity="0.45" strokeLinecap="round" />
        <path d="M38 48h44l-6 36-16 14-16-14-6-36Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
        <MiniSuitSymbol suit={suit} x={60} y={72} scale={1.1} />
      </g>
    );
  }

  if (rankIndex === 12) {
    // Королева — корона и полумесяц
    return (
      <g>
        <path d="M40 44c5-7 13-10 20-10s15 3 20 10M44 48h32l-4-10-12 6-12-6-4 10Z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
        <circle cx="60" cy="82" r="22" stroke="currentColor" strokeWidth="1.35" />
        <MiniSuitSymbol suit={suit} x={60} y={82} scale={1.2} />
      </g>
    );
  }

  // Король — суверенная корона и колонны
  return (
    <g>
      <path d="M38 46l5-14 10 8 7-12 7 12 10-8 5 14H38Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M30 56v56M90 56v56M30 112h60" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
      <MiniSuitSymbol suit={suit} x={60} y={84} scale={1.25} />
    </g>
  );
}

export default function ArcanaArtwork({ card, className = '' }: ArcanaArtworkProps) {
  const rankIndex = card.arcana === 'minor' ? (card.id - 22) % 14 : 0;

  return (
    <svg
      viewBox="0 0 120 150"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Subtle archival border & corner celestial stars */}
      <rect
        x="8"
        y="8"
        width="104"
        height="134"
        rx="6"
        stroke="currentColor"
        strokeWidth="0.75"
        strokeOpacity="0.28"
      />
      <circle cx="15" cy="15" r="1.4" fill="currentColor" fillOpacity="0.45" />
      <circle cx="105" cy="15" r="1.4" fill="currentColor" fillOpacity="0.45" />
      <circle cx="15" cy="135" r="1.4" fill="currentColor" fillOpacity="0.45" />
      <circle cx="105" cy="135" r="1.4" fill="currentColor" fillOpacity="0.45" />

      {card.arcana === 'major' ? (
        <MajorArcanaIllustration id={card.id} />
      ) : (
        <MinorArcanaIllustration suit={card.suit ?? 'wands'} rankIndex={rankIndex} />
      )}
    </svg>
  );
}
