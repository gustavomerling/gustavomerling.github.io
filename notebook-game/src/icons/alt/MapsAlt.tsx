import { useId } from 'react';
import { FamilyTile } from '../tiles/FamilyTile';
import type { AltMarkProps } from './types';

/** Legacy Maps: a tri-fold paper map with a river, roads and a dashed route ending in a green pin. */
export function MapsAlt({ size, palette, label }: AltMarkProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const tint = palette[0] ?? '#E0F2FE';
  const light = palette[1] ?? '#67E8F9';
  const core = palette[2] ?? '#0EA5E9';
  const deep = palette[3] ?? '#0C4A6E';
  const accent = palette[4] ?? '#22C55E';
  const outline = 'M11 18 L24 13.5 L40 18 L53 13.5 V46.5 L40 51 L24 46.5 L11 51 Z';

  return (
    <FamilyTile family="tech" palette={palette} size={size} label={label}>
      <defs>
        <linearGradient id={`mp-lit-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor={tint} />
        </linearGradient>
        <linearGradient id={`mp-shade-${uid}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={tint} />
          <stop offset="100%" stopColor="#BFDCEC" />
        </linearGradient>
        <linearGradient id={`mp-pin-${uid}`} x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0%" stopColor="#86EFAC" />
          <stop offset="50%" stopColor={accent} />
          <stop offset="100%" stopColor="#15803D" />
        </linearGradient>
        <clipPath id={`mp-clip-${uid}`}>
          <path d={outline} />
        </clipPath>
      </defs>

      {/* Shadow */}
      <path d="M11 20 L24 15.5 L40 20 L53 15.5 V48.5 L40 53 L24 48.5 L11 53 Z" fill={deep} opacity="0.14" />

      {/* Panels */}
      <path d="M11 18 L24 13.5 V46.5 L11 51 Z" fill={`url(#mp-lit-${uid})`} />
      <path d="M24 13.5 L40 18 V51 L24 46.5 Z" fill={`url(#mp-shade-${uid})`} />
      <path d="M40 18 L53 13.5 V46.5 L40 51 Z" fill={`url(#mp-lit-${uid})`} />

      <g clipPath={`url(#mp-clip-${uid})`}>
        {/* River */}
        <path d="M8 30 C16 27 20 36 28 34 C36 32 38 24 46 25 C50 25.5 53 23 56 22" fill="none" stroke={light} strokeWidth="3.2" strokeLinecap="round" />
        <path d="M8 30 C16 27 20 36 28 34 C36 32 38 24 46 25 C50 25.5 53 23 56 22" fill="none" stroke="#FFFFFF" strokeOpacity="0.6" strokeWidth="0.8" />
        {/* Park */}
        <path d="M43 36 L50 33.6 V40 L43 42.4 Z" fill={accent} opacity="0.22" />
        {/* Roads */}
        <path d="M14 22 L22 40 M30 17 L36 47 M11 42 L53 36" stroke={core} strokeOpacity="0.25" strokeWidth="1" fill="none" />
      </g>

      {/* Fold creases */}
      <path d="M24 13.5 V46.5 M40 18 V51" stroke={deep} strokeOpacity="0.22" strokeWidth="0.8" />
      <path d={outline} fill="none" stroke={core} strokeOpacity="0.45" strokeWidth="0.9" strokeLinejoin="round" />

      {/* Dashed route */}
      <path d="M16 43.5 C20 38 26 44 30 38.5 C33.5 33.6 38 35 43.4 31.6" fill="none" stroke={deep} strokeWidth="1.7" strokeLinecap="round" strokeDasharray="2.4 2.2" />
      <circle cx="16" cy="43.5" r="2" fill="#FFFFFF" stroke={deep} strokeWidth="1.2" />

      {/* Location pin */}
      <ellipse cx="44.6" cy="31.4" rx="3" ry="1" fill={deep} opacity="0.3" />
      <path d="M44.6 31 C41 27 38.8 24.4 38.8 21.4 A5.8 5.8 0 0 1 50.4 21.4 C50.4 24.4 48.2 27 44.6 31 Z" fill={`url(#mp-pin-${uid})`} stroke="#166534" strokeOpacity="0.5" strokeWidth="0.7" />
      <circle cx="44.6" cy="21.4" r="2.2" fill="#FFFFFF" />
      <path d="M41 19.6 A4 4 0 0 1 43.4 17" fill="none" stroke="#FFFFFF" strokeOpacity="0.7" strokeWidth="1" strokeLinecap="round" />
    </FamilyTile>
  );
}
