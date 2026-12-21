import { useId } from 'react';
import { FamilyTile } from '../tiles/FamilyTile';
import type { AltMarkProps } from './types';

/** Sheets: a folded-corner sheet of paper with rising green bars and a slate trend line. */
export function SpreadsheetAlt({ size, palette, label }: AltMarkProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const tint = palette[0] ?? '#DCFCE7';
  const light = palette[1] ?? '#4ADE80';
  const core = palette[2] ?? '#22C55E';
  const deep = palette[3] ?? '#166534';
  const accent = palette[4] ?? '#334155';

  const bars = [
    { x: 19, h: 8 },
    { x: 25.5, h: 12.5 },
    { x: 32, h: 10.5 },
    { x: 38.5, h: 17 },
  ];
  const base = 48;

  return (
    <FamilyTile family="tech" palette={palette} size={size} label={label}>
      <defs>
        <linearGradient id={`ss-paper-${uid}`} x1="0" y1="0" x2="0.2" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor={tint} />
        </linearGradient>
        <linearGradient id={`ss-bar-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={light} />
          <stop offset="55%" stopColor={core} />
          <stop offset="100%" stopColor={deep} />
        </linearGradient>
        <linearGradient id={`ss-fold-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={tint} />
          <stop offset="100%" stopColor={light} />
        </linearGradient>
      </defs>

      {/* Sheet with drop shadow and folded corner */}
      <path d="M16.2 11.6 H40.6 L49.6 20.6 V53.6 H16.2 Z" fill={deep} opacity="0.16" />
      <path d="M14.6 10 H39 L48 19 V52 H14.6 Z" fill={`url(#ss-paper-${uid})`} stroke={deep} strokeOpacity="0.45" strokeWidth="1" strokeLinejoin="round" />
      <path d="M39 10 V17 C39 18.2 39.8 19 41 19 H48 Z" fill={`url(#ss-fold-${uid})`} stroke={deep} strokeOpacity="0.45" strokeWidth="0.9" strokeLinejoin="round" />

      {/* Header row */}
      <rect x="18" y="14" width="14" height="3.2" rx="1.6" fill={core} />
      <rect x="18" y="19.6" width="9" height="1.8" rx="0.9" fill={accent} opacity="0.35" />

      {/* Gridlines */}
      <g stroke={accent} strokeOpacity="0.14" strokeWidth="0.7">
        <line x1="17.5" y1="30" x2="45" y2="30" />
        <line x1="17.5" y1="36" x2="45" y2="36" />
        <line x1="17.5" y1="42" x2="45" y2="42" />
      </g>

      {/* Rising bars */}
      {bars.map((b) => (
        <g key={b.x}>
          <rect x={b.x} y={base - b.h} width="5" height={b.h} rx="1.2" fill={`url(#ss-bar-${uid})`} />
          <rect x={b.x + 0.8} y={base - b.h + 0.8} width="1.3" height={b.h - 1.8} rx="0.6" fill="#FFFFFF" opacity="0.45" />
        </g>
      ))}
      <line x1="17.5" y1="48.3" x2="45.5" y2="48.3" stroke={deep} strokeWidth="1.2" strokeLinecap="round" />

      {/* Slate trend line with arrow */}
      <polyline points="20,36 27.5,30.5 33.5,33 41.5,24.5" fill="none" stroke="#FFFFFF" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" />
      <polyline points="20,36 27.5,30.5 33.5,33 41.5,24.5" fill="none" stroke={accent} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M38.2 23.4 L44.2 21.8 L42.6 27.8 Z" fill={accent} stroke={accent} strokeWidth="0.8" strokeLinejoin="round" />
      {[
        [20, 36],
        [27.5, 30.5],
        [33.5, 33],
      ].map(([cx, cy]) => (
        <circle key={cx} cx={cx} cy={cy} r="1.7" fill="#FFFFFF" stroke={accent} strokeWidth="1.1" />
      ))}
    </FamilyTile>
  );
}
