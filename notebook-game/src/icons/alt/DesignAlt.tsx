import { useId } from 'react';
import { FamilyTile } from '../tiles/FamilyTile';
import type { AltMarkProps } from './types';

/** Design System: a lavender painter's palette with four color wells, a thumb hole and a brush laid across it. */
export function DesignAlt({ size, palette, label }: AltMarkProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const tint = palette[0] ?? '#EDE9FE';
  const light = palette[1] ?? '#C4B5FD';
  const core = palette[2] ?? '#7C3AED';
  const deep = palette[3] ?? '#3B0764';
  const accent = palette[4] ?? '#7C3AED';

  const board =
    'M32 12.5 C45 12.5 53 20.5 53 29.5 C53 36.5 48 39.6 43 38.8 C39 38.2 36.8 41 38.4 44 C40.2 48 37 51.5 31 51.5 C19 51.5 11 43 11 32 C11 21 20 12.5 32 12.5 Z ' +
    'M22 40.2 m -3.4 0 a 3.4 3.4 0 1 0 6.8 0 a 3.4 3.4 0 1 0 -6.8 0 Z';

  const wells = [
    { cx: 20, cy: 26.5, c: accent },
    { cx: 29.5, cy: 19.5, c: '#F59E0B' },
    { cx: 40.5, cy: 19.5, c: '#EC4899' },
    { cx: 46.5, cy: 29, c: '#22D3EE' },
  ];

  return (
    <FamilyTile family="tech" palette={palette} size={size} label={label}>
      <defs>
        <linearGradient id={`ds-board-${uid}`} x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="45%" stopColor={tint} />
          <stop offset="100%" stopColor={light} />
        </linearGradient>
        <linearGradient id={`ds-handle-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={core} />
          <stop offset="100%" stopColor={deep} />
        </linearGradient>
        <linearGradient id={`ds-ferrule-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F8FAFC" />
          <stop offset="50%" stopColor="#CBD5E1" />
          <stop offset="100%" stopColor="#64748B" />
        </linearGradient>
      </defs>

      {/* Palette board */}
      <path d={board} fill={deep} opacity="0.2" fillRule="evenodd" transform="translate(0.8 1.4)" />
      <path d={board} fill={`url(#ds-board-${uid})`} fillRule="evenodd" stroke={core} strokeOpacity="0.55" strokeWidth="1" strokeLinejoin="round" />
      <path d="M15 24 C18 17.5 24 14.4 31 14.2" fill="none" stroke="#FFFFFF" strokeWidth="1.2" strokeLinecap="round" opacity="0.9" />

      {/* Color wells */}
      {wells.map((w) => (
        <g key={w.cx}>
          <circle cx={w.cx} cy={w.cy + 0.6} r="3.9" fill={deep} opacity="0.18" />
          <circle cx={w.cx} cy={w.cy} r="3.9" fill={w.c} />
          <path d={`M ${w.cx - 3.9} ${w.cy} A 3.9 3.9 0 0 0 ${w.cx + 3.9} ${w.cy} A 3.9 2.4 0 0 1 ${w.cx - 3.9} ${w.cy} Z`} fill="#000000" opacity="0.15" />
          <ellipse cx={w.cx - 1.2} cy={w.cy - 1.4} rx="1.3" ry="0.8" fill="#FFFFFF" opacity="0.75" />
        </g>
      ))}

      {/* Brush across the board, tip dipped in violet */}
      <g transform="translate(52.5 50.5) rotate(-140)">
        <rect x="0" y="-1.5" width="21" height="3.6" rx="1.8" fill={deep} opacity="0.2" transform="translate(-0.6 1.2)" />
        <path d="M0 -1.1 Q0 -1.6 0.6 -1.6 L19 -2.1 V2.1 L0.6 1.6 Q0 1.6 0 1.1 Z" fill={`url(#ds-handle-${uid})`} />
        <rect x="1.2" y="-1" width="15" height="0.7" rx="0.35" fill="#FFFFFF" opacity="0.35" />
        <rect x="19" y="-2.5" width="5" height="5" rx="0.6" fill={`url(#ds-ferrule-${uid})`} />
        <line x1="20.6" y1="-2.5" x2="20.6" y2="2.5" stroke="#64748B" strokeWidth="0.5" />
        <path d="M24 -2.4 C27 -2.6 30 -1.4 32.2 0 C30 1.4 27 2.6 24 2.4 Z" fill="#D6B88A" />
        <path d="M27.4 -2.2 C29.4 -1.8 31 -0.9 32.2 0 C31 0.9 29.4 1.8 27.4 2.2 C28 0.8 28 -0.8 27.4 -2.2 Z" fill={accent} />
      </g>
    </FamilyTile>
  );
}
