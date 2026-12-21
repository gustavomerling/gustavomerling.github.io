import { useId } from 'react';
import { FamilyTile } from '../tiles/FamilyTile';
import type { AltMarkProps } from './types';

/** Legacy OS: desktop monitor on a stand, screen tiled with four window panes over a warm sunrise. */
export function ComputerOsAlt({ size, palette, label }: AltMarkProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const tint = palette[0] ?? '#FEF3C7';
  const light = palette[1] ?? '#FBBF24';
  const core = palette[2] ?? '#F59E0B';
  const deep = palette[3] ?? '#B45309';
  const accent = palette[4] ?? '#1E3A8A';
  const panes: [number, number][] = [
    [16, 19.2],
    [33, 19.2],
    [16, 30.4],
    [33, 30.4],
  ];

  return (
    <FamilyTile family="tech" palette={palette} size={size} label={label}>
      <defs>
        <linearGradient id={`mo-bezel-${uid}`} x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0%" stopColor="#3B4F9E" />
          <stop offset="50%" stopColor={accent} />
          <stop offset="100%" stopColor="#0F1B4D" />
        </linearGradient>
        <linearGradient id={`mo-sky-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#24357A" />
          <stop offset="55%" stopColor={deep} />
          <stop offset="100%" stopColor={core} />
        </linearGradient>
        <radialGradient id={`mo-sun-${uid}`} cx="50%" cy="100%" r="75%">
          <stop offset="0%" stopColor={tint} />
          <stop offset="30%" stopColor={light} stopOpacity="0.95" />
          <stop offset="70%" stopColor={core} stopOpacity="0.35" />
          <stop offset="100%" stopColor={core} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`mo-pane-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
          <stop offset="100%" stopColor={tint} stopOpacity="0.78" />
        </linearGradient>
        <linearGradient id={`mo-stand-${uid}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#94A3B8" />
          <stop offset="50%" stopColor="#E2E8F0" />
          <stop offset="100%" stopColor="#94A3B8" />
        </linearGradient>
        <clipPath id={`mo-screen-${uid}`}>
          <rect x="13" y="16" width="38" height="25" rx="2" />
        </clipPath>
      </defs>

      {/* Stand */}
      <path d="M28.6 43 H35.4 L36.8 50 H27.2 Z" fill={`url(#mo-stand-${uid})`} />
      <path d="M28.6 43 H35.4 L35.7 44.6 H28.3 Z" fill="#64748B" opacity="0.55" />
      <rect x="21" y="49.2" width="22" height="3.6" rx="1.8" fill={`url(#mo-stand-${uid})`} />
      <rect x="22.5" y="49.6" width="19" height="0.8" rx="0.4" fill="#FFFFFF" opacity="0.7" />

      {/* Monitor body */}
      <rect x="10" y="12.8" width="44" height="32" rx="4" fill={`url(#mo-bezel-${uid})`} />
      <rect x="10.6" y="13.4" width="42.8" height="30.8" rx="3.5" fill="none" stroke="#FFFFFF" strokeOpacity="0.18" strokeWidth="0.8" />

      {/* Screen: sunrise behind the panes */}
      <g clipPath={`url(#mo-screen-${uid})`}>
        <rect x="13" y="16" width="38" height="25" fill={`url(#mo-sky-${uid})`} />
        <ellipse cx="32" cy="42" rx="22" ry="17" fill={`url(#mo-sun-${uid})`} />
        <circle cx="32" cy="41.5" r="6" fill={tint} opacity="0.9" />
        {/* Four window panes */}
        {panes.map(([x, y], i) => (
          <g key={i}>
            <rect x={x + 0.4} y={y + 0.6} width="15" height="9" rx="1.3" fill="#0F1B4D" opacity="0.28" />
            <rect x={x} y={y} width="15" height="9" rx="1.3" fill={`url(#mo-pane-${uid})`} />
            <path d={`M${x + 1.3} ${y} H${x + 13.7} A1.3 1.3 0 0 1 ${x + 15} ${y + 1.3} V${y + 2.2} H${x} V${y + 1.3} A1.3 1.3 0 0 1 ${x + 1.3} ${y} Z`} fill={i === 0 ? core : accent} opacity={i === 0 ? 1 : 0.85} />
            <rect x={x + 1.6} y={y + 3.6} width="8" height="1" rx="0.5" fill={deep} opacity="0.45" />
            <rect x={x + 1.6} y={y + 5.6} width="11" height="1" rx="0.5" fill={deep} opacity="0.3" />
          </g>
        ))}
        {/* Glass sheen */}
        <path d="M13 16 H30 L19 41 H13 Z" fill="#FFFFFF" opacity="0.1" />
      </g>

      {/* Chin power light */}
      <circle cx="32" cy="42.9" r="0.85" fill={light} />
    </FamilyTile>
  );
}
