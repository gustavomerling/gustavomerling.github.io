import { useId } from 'react';
import { FamilyTile } from '../tiles/FamilyTile';
import type { AltMarkProps } from './types';

/** Estate Bank, option C: two stacks of reeded brass coins in front of a heraldic shield (chief of bezants, chevron). */
export function BankAlt({ size, palette, label }: AltMarkProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const tint = palette[0] ?? '#F5E6C8';
  const light = palette[1] ?? '#C9A227';
  const core = palette[2] ?? '#8B5E34';
  const deep = palette[3] ?? '#1E3A8A';
  const brass = `url(#bka-brass-${uid})`;
  const engrave = '#3A2508';

  const shieldOuter = 'M 32 12 L 47 15.8 V 29.5 C 47 38.6 40.6 44.6 32 48.4 C 23.4 44.6 17 38.6 17 29.5 V 15.8 Z';
  const shieldInner =
    'M 32 14.7 L 44.7 17.9 V 29.6 C 44.7 37.3 39.4 42.6 32 45.8 C 24.6 42.6 19.3 37.3 19.3 29.6 V 17.9 Z';

  // Coin stacks: center x, top-of-stack count. Each coin: top ellipse center y.
  const rx = 7.4;
  const ry = 2.3;
  const t = 2.5;
  const stacks: { cx: number; count: number }[] = [
    { cx: 23.2, count: 3 },
    { cx: 40.8, count: 5 },
  ];

  return (
    <FamilyTile family="finance" palette={palette} size={size} label={label}>
      <defs>
        <linearGradient id={`bka-brass-${uid}`} x1="0.1" y1="0" x2="0.9" y2="1">
          <stop offset="0%" stopColor={tint} />
          <stop offset="30%" stopColor={light} />
          <stop offset="72%" stopColor={core} />
          <stop offset="100%" stopColor="#5E3D16" />
        </linearGradient>
        <linearGradient id={`bka-edge-${uid}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#6A4718" />
          <stop offset="30%" stopColor={light} />
          <stop offset="55%" stopColor={tint} />
          <stop offset="100%" stopColor={core} />
        </linearGradient>
        <linearGradient id={`bka-face-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={tint} />
          <stop offset="55%" stopColor={light} />
          <stop offset="100%" stopColor={core} />
        </linearGradient>
        <linearGradient id={`bka-field-${uid}`} x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0%" stopColor={deep} />
          <stop offset="100%" stopColor="#0A1124" />
        </linearGradient>
        <clipPath id={`bka-clip-${uid}`}>
          <path d={shieldInner} />
        </clipPath>
      </defs>

      {/* Shield shadow, brass rim and enamel field */}
      <path d={shieldOuter} fill="#050A14" opacity="0.55" transform="translate(0.9 1.3)" />
      <path d={shieldOuter} fill={brass} />
      <path d={shieldInner} fill={`url(#bka-field-${uid})`} />
      <g clipPath={`url(#bka-clip-${uid})`}>
        {/* Azure hatching */}
        {[24, 26.4, 28.8, 31.2, 33.6, 36, 38.4, 40.8, 43.2].map((y) => (
          <line key={y} x1="18" y1={y} x2="46" y2={y} stroke={light} strokeOpacity="0.14" strokeWidth="0.5" />
        ))}
        {/* Chief with three bezants */}
        <rect x="18" y="13" width="28" height="8.2" fill={core} />
        <line x1="18" y1="21.2" x2="46" y2="21.2" stroke={engrave} strokeOpacity="0.6" strokeWidth="0.6" />
        {[25.4, 32, 38.6].map((cx) => (
          <g key={cx}>
            <circle cx={cx} cy="18.2" r="1.8" fill={`url(#bka-face-${uid})`} />
            <circle cx={cx} cy="18.2" r="1.15" fill="none" stroke={engrave} strokeOpacity="0.4" strokeWidth="0.35" />
          </g>
        ))}
        {/* Chevron */}
        <path d="M 17 36.6 L 32 24.6 L 47 36.6 V 41.2 L 32 29.2 L 17 41.2 Z" fill={brass} />
        <path d="M 17 37.6 L 32 25.6 L 47 37.6" fill="none" stroke="#FFF6DE" strokeOpacity="0.45" strokeWidth="0.45" />
      </g>
      {/* Engraved inner rim line and sheen on the shield */}
      <path d={shieldInner} fill="none" stroke={engrave} strokeOpacity="0.7" strokeWidth="0.7" />
      <path d="M 18.4 17.2 L 31.9 13.3" stroke="#FFF8E6" strokeOpacity="0.75" strokeWidth="0.7" strokeLinecap="round" />

      {/* Coin stacks in front */}
      {stacks.map(({ cx, count }) => (
        <g key={cx}>
          <ellipse cx={cx + 0.8} cy={52 - ry + 0.4} rx={rx + 0.4} ry={ry} fill="#050A14" opacity="0.55" />
          {Array.from({ length: count }, (_, i) => {
            const cy = 52 - ry - t - i * (t + 0.3);
            const body = `M ${cx - rx} ${cy} V ${cy + t} A ${rx} ${ry} 0 0 0 ${cx + rx} ${cy + t} V ${cy} Z`;
            const isTop = i === count - 1;
            return (
              <g key={i}>
                <path d={body} fill={`url(#bka-edge-${uid})`} />
                {/* Reeded edge */}
                {[-5.6, -3.6, -1.6, 0.4, 2.4, 4.4].map((dx) => (
                  <line
                    key={dx}
                    x1={cx + dx}
                    y1={cy + ry * Math.sqrt(1 - (dx * dx) / (rx * rx)) + 0.3}
                    x2={cx + dx}
                    y2={cy + t + ry * Math.sqrt(1 - (dx * dx) / (rx * rx)) - 0.3}
                    stroke={engrave}
                    strokeOpacity="0.45"
                    strokeWidth="0.4"
                  />
                ))}
                <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={`url(#bka-face-${uid})`} stroke={engrave} strokeOpacity="0.35" strokeWidth="0.35" />
                {isTop && (
                  <g>
                    <ellipse cx={cx} cy={cy} rx={rx - 1.4} ry={ry - 0.5} fill="none" stroke={engrave} strokeOpacity="0.5" strokeWidth="0.45" />
                    <ellipse cx={cx} cy={cy} rx="2.2" ry="0.75" fill={core} opacity="0.85" />
                    <path
                      d={`M ${cx - rx + 1} ${cy - 0.6} A ${rx - 1} ${ry - 0.4} 0 0 1 ${cx + 1} ${cy - ry + 0.5}`}
                      fill="none"
                      stroke="#FFFBEF"
                      strokeOpacity="0.85"
                      strokeWidth="0.5"
                      strokeLinecap="round"
                    />
                  </g>
                )}
              </g>
            );
          })}
        </g>
      ))}
    </FamilyTile>
  );
}
