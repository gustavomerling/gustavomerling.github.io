import { useId } from 'react';
import { FamilyTile } from '../tiles/FamilyTile';
import type { AltMarkProps } from './types';

/** Legacy Browser: a browser window with two tabs, its page holding a compass rose with a cyan needle. */
export function BrowserAlt({ size, palette, label }: AltMarkProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const tint = palette[0] ?? '#DBEAFE';
  const light = palette[1] ?? '#93C5FD';
  const core = palette[2] ?? '#3B82F6';
  const deep = palette[3] ?? '#1E40AF';
  const accent = palette[4] ?? '#22D3EE';
  const cx = 32;
  const cy = 37.4;
  const ticks = Array.from({ length: 16 }, (_, i) => (i * Math.PI) / 8);

  return (
    <FamilyTile family="tech" palette={palette} size={size} label={label}>
      <defs>
        <linearGradient id={`bw-frame-${uid}`} x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0%" stopColor={core} />
          <stop offset="100%" stopColor={deep} />
        </linearGradient>
        <linearGradient id={`bw-page-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor={tint} />
        </linearGradient>
        <radialGradient id={`bw-dial-${uid}`} cx="40%" cy="35%" r="70%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor={tint} />
        </radialGradient>
        <linearGradient id={`bw-north-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#A5F3FC" />
          <stop offset="100%" stopColor={accent} />
        </linearGradient>
        <clipPath id={`bw-clip-${uid}`}>
          <rect x="12" y="23.4" width="40" height="26.6" rx="2" />
        </clipPath>
      </defs>

      {/* Back tab */}
      <path d="M30 19 V15.6 A2.4 2.4 0 0 1 32.4 13.2 H42.4 A2.4 2.4 0 0 1 44.8 15.6 V19 Z" fill={light} />
      <rect x="34" y="15.6" width="6.5" height="1.1" rx="0.55" fill={deep} opacity="0.4" />
      {/* Window frame */}
      <rect x="10" y="17.6" width="44" height="34.4" rx="4" fill={`url(#bw-frame-${uid})`} />
      {/* Active tab, fused with the frame */}
      <path d="M12.2 19 V14.4 A2.6 2.6 0 0 1 14.8 11.8 H27.4 A2.6 2.6 0 0 1 30 14.4 V19 Z" fill={core} />
      <circle cx="16.3" cy="15.4" r="1.4" fill={accent} />
      <rect x="19" y="14.9" width="8" height="1.1" rx="0.55" fill="#FFFFFF" opacity="0.85" />
      {/* Toolbar */}
      <rect x="10.6" y="18.2" width="42.8" height="1" rx="0.5" fill="#FFFFFF" opacity="0.2" />
      <rect x="15" y="19.6" width="30" height="2.6" rx="1.3" fill="#FFFFFF" opacity="0.9" />
      <circle cx="17" cy="20.9" r="0.75" fill={core} />
      <circle cx="48.6" cy="20.9" r="1" fill="#FFFFFF" opacity="0.6" />

      {/* Page */}
      <g clipPath={`url(#bw-clip-${uid})`}>
        <rect x="12" y="23.4" width="40" height="26.6" fill={`url(#bw-page-${uid})`} />
        <path d="M12 23.4 H22 L12 36 Z" fill="#FFFFFF" opacity="0.6" />
      </g>

      {/* Compass rose */}
      <circle cx={cx} cy={cy} r="11" fill={`url(#bw-dial-${uid})`} stroke={core} strokeWidth="1.3" />
      <circle cx={cx} cy={cy} r="9" fill="none" stroke={light} strokeWidth="0.6" />
      {ticks.map((a, i) => {
        const r1 = i % 4 === 0 ? 7.4 : 8.2;
        return (
          <line
            key={i}
            x1={cx + Math.sin(a) * r1}
            y1={cy - Math.cos(a) * r1}
            x2={cx + Math.sin(a) * 9}
            y2={cy - Math.cos(a) * 9}
            stroke={deep}
            strokeOpacity={i % 4 === 0 ? 0.7 : 0.35}
            strokeWidth="0.7"
          />
        );
      })}
      {/* Diagonal points */}
      <g transform={`rotate(45 ${cx} ${cy})`} fill={light}>
        <path d={`M${cx} ${cy - 6} L${cx + 1.3} ${cy} L${cx} ${cy + 6} L${cx - 1.3} ${cy} Z`} />
        <path d={`M${cx - 6} ${cy} L${cx} ${cy - 1.3} L${cx + 6} ${cy} L${cx} ${cy + 1.3} Z`} />
      </g>
      {/* East-west */}
      <path d={`M${cx - 7.4} ${cy} L${cx} ${cy - 1.8} L${cx} ${cy + 1.8} Z`} fill={core} />
      <path d={`M${cx + 7.4} ${cy} L${cx} ${cy - 1.8} L${cx} ${cy + 1.8} Z`} fill={deep} />
      {/* Needle: north cyan, south deep */}
      <path d={`M${cx} ${cy - 9.4} L${cx + 2.4} ${cy} H${cx - 2.4} Z`} fill={`url(#bw-north-${uid})`} />
      <path d={`M${cx} ${cy - 9.4} L${cx} ${cy} H${cx - 2.4} Z`} fill="#FFFFFF" opacity="0.35" />
      <path d={`M${cx} ${cy + 9.4} L${cx + 2.4} ${cy} H${cx - 2.4} Z`} fill={deep} />
      <path d={`M${cx} ${cy + 9.4} L${cx} ${cy} H${cx + 2.4} Z`} fill="#0B1A4A" opacity="0.4" />
      <circle cx={cx} cy={cy} r="1.6" fill="#FFFFFF" stroke={deep} strokeWidth="0.8" />
    </FamilyTile>
  );
}
