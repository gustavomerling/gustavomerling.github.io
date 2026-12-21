import { useId } from 'react';
import { FamilyTile } from '../tiles/FamilyTile';
import type { AltMarkProps } from './types';

/** Singles, option C: a heart-shaped padlock, locked, its keyhole glowing lime. */
export function DatingAlt({ size, palette, label }: AltMarkProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const core = palette[2] ?? '#EC4899';
  const deep = palette[3] ?? '#9D174D';
  const lime = palette[4] ?? '#84CC16';

  const heart =
    'M 32 31 C 32 31 29.5 25 23.5 25 C 17.5 25 14 29.5 14 34.5 C 14 42 23 47.5 32 52 C 41 47.5 50 42 50 34.5 C 50 29.5 46.5 25 40.5 25 C 34.5 25 32 31 32 31 Z';

  return (
    <FamilyTile family="social" palette={palette} size={size} label={label}>
      <defs>
        <linearGradient id={`dta-shackle-${uid}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="50%" stopColor="#ffffff" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0.9" />
        </linearGradient>
        <linearGradient id={`dta-body-${uid}`} x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0.8" />
        </linearGradient>
        <radialGradient id={`dta-glow-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={lime} stopOpacity="0.55" />
          <stop offset="100%" stopColor={lime} stopOpacity="0" />
        </radialGradient>
      </defs>

      <g transform="translate(0 -1.2)">
        {/* Shackle */}
        <path d="M 24.2 28 V 21 A 7.8 7.8 0 0 1 39.8 21 V 28" fill="none" stroke={`url(#dta-shackle-${uid})`} strokeWidth="4.4" strokeLinecap="round" />
        <path d="M 26.6 17 A 6 6 0 0 1 31 14.6" fill="none" stroke="#ffffff" strokeWidth="1" strokeLinecap="round" />

        {/* Heart body with shadow */}
        <path d={heart} transform="translate(0 1.6)" fill={deep} opacity="0.3" />
        <path d={heart} fill={`url(#dta-body-${uid})`} />
        <path d="M 17.6 33 C 17.8 30 20 28.4 22.6 28.4" fill="none" stroke={core} strokeOpacity="0.22" strokeWidth="1.4" strokeLinecap="round" />
        <path d="M 19.4 31.4 C 20 30.2 21 29.8 22 29.8" fill="none" stroke="#ffffff" strokeWidth="1.4" strokeLinecap="round" />

        {/* Keyhole glowing lime */}
        <circle cx="32" cy="38.4" r="7" fill={`url(#dta-glow-${uid})`} />
        <path
          d="M 32 33.2 A 3.2 3.2 0 0 1 33.7 39.1 L 34.6 44.6 H 29.4 L 30.3 39.1 A 3.2 3.2 0 0 1 32 33.2 Z"
          fill={lime}
          stroke={deep}
          strokeOpacity="0.55"
          strokeWidth="0.9"
          strokeLinejoin="round"
        />
        <circle cx="31.2" cy="35.6" r="0.8" fill="#ffffff" opacity="0.8" />
      </g>
    </FamilyTile>
  );
}
