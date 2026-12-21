import { useId } from 'react';
import { FamilyTile } from '../tiles/FamilyTile';
import type { AltMarkProps } from './types';

/** Last Cab, option C: a taxi roof sign with a glowing panel, a checker band and a teal beacon on top. */
export function RideHailingAltAlt({ size, palette, label }: AltMarkProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const cream = palette[0] ?? '#FFF4D6';
  const amber = palette[1] ?? '#F6C445';
  const core = palette[2] ?? '#E09A12';
  const deep = palette[3] ?? '#6B3A12';
  const teal = palette[4] ?? '#1F6F8A';

  const sign = 'M 15 22 H 49 A 3 3 0 0 1 52 25 L 54 42 H 10 L 12 25 A 3 3 0 0 1 15 22 Z';
  const squares = Array.from({ length: 11 }, (_, i) => i);

  return (
    <FamilyTile family="transport" palette={palette} size={size} label={label}>
      <defs>
        <linearGradient id={`rca-sign-${uid}`} x1="0" y1="0" x2="0.2" y2="1">
          <stop offset="0%" stopColor={amber} />
          <stop offset="100%" stopColor={core} />
        </linearGradient>
        <linearGradient id={`rca-panel-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor={cream} />
        </linearGradient>
        <radialGradient id={`rca-beacon-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#7FD3E8" stopOpacity="0.75" />
          <stop offset="100%" stopColor={teal} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`rca-dome-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#9BE2F2" />
          <stop offset="100%" stopColor={teal} />
        </linearGradient>
        <linearGradient id={`rca-roof-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={deep} />
          <stop offset="100%" stopColor="#2A160A" />
        </linearGradient>
        <clipPath id={`rca-clip-${uid}`}>
          <path d={sign} />
        </clipPath>
      </defs>

      {/* Car roof */}
      <path d="M 9 55 C 14 48.4 50 48.4 55 55 Z" fill={`url(#rca-roof-${uid})`} />
      <path d="M 13 52.2 C 20 49.8 44 49.8 51 52.2" fill="none" stroke={amber} strokeOpacity="0.35" strokeWidth="1" />
      {/* Mount feet */}
      <rect x="17" y="44" width="5" height="6" rx="1" fill="#2A160A" />
      <rect x="42" y="44" width="5" height="6" rx="1" fill="#2A160A" />

      {/* Teal beacon */}
      <circle cx="32" cy="16.4" r="7.6" fill={`url(#rca-beacon-${uid})`} />
      <path d="M 27.6 21.8 V 18 A 4.4 4.4 0 0 1 36.4 18 V 21.8 Z" fill={`url(#rca-dome-${uid})`} />
      <path d="M 29.4 18.2 A 2.6 2.6 0 0 1 31.4 15.6" fill="none" stroke="#ffffff" strokeOpacity="0.85" strokeWidth="1" strokeLinecap="round" />
      <rect x="26.4" y="21" width="11.2" height="1.8" rx="0.6" fill={deep} />

      {/* Sign body */}
      <path d={sign} fill={`url(#rca-sign-${uid})`} />
      {/* Glowing panel */}
      <rect x="17.4" y="25" width="29.2" height="6.8" rx="2" fill={`url(#rca-panel-${uid})`} />
      <rect x="19.4" y="26.4" width="25.2" height="1.4" rx="0.7" fill="#ffffff" opacity="0.9" />
      {/* Checker band */}
      <g clipPath={`url(#rca-clip-${uid})`}>
        <rect x="8" y="33.8" width="48" height="6" fill={cream} />
        {squares.map((i) => (
          <g key={i} fill="#2A160A">
            <rect x={10 + i * 4} y="33.8" width="2" height="3" />
            <rect x={12 + i * 4} y="36.8" width="2" height="3" />
          </g>
        ))}
        <rect x="8" y="40.2" width="48" height="2" fill={deep} opacity="0.55" />
      </g>
      {/* Sheen on the sign top edge */}
      <path d="M 14.6 23.4 H 49.4" stroke="#ffffff" strokeOpacity="0.5" strokeWidth="1" strokeLinecap="round" />
      {/* Base plate */}
      <rect x="10" y="42" width="44" height="2.6" rx="1" fill={deep} />
    </FamilyTile>
  );
}
