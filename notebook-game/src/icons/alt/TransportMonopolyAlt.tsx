import { useId } from 'react';
import { FamilyTile } from '../tiles/FamilyTile';
import type { AltMarkProps } from './types';

/** Last Mile monopoly, option C: a night road vanishing to a rust horizon, dashed center line, two oncoming headlight beams. */
export function TransportMonopolyAlt({ size, palette, label }: AltMarkProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const cream = palette[0] ?? '#F4E2C4';
  const amber = palette[1] ?? '#E7A04A';
  const rust = palette[2] ?? '#D4652C';
  const red = palette[4] ?? '#E23B32';

  return (
    <FamilyTile family="transport" palette={palette} size={size} label={label}>
      <defs>
        <linearGradient id={`tma-sky-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={rust} stopOpacity="0" />
          <stop offset="100%" stopColor={rust} stopOpacity="0.75" />
        </linearGradient>
        <linearGradient id={`tma-road-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4A3826" />
          <stop offset="100%" stopColor="#1A120A" />
        </linearGradient>
        <linearGradient id={`tma-beam-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={cream} stopOpacity="0.85" />
          <stop offset="100%" stopColor={cream} stopOpacity="0.05" />
        </linearGradient>
        <radialGradient id={`tma-halo-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={cream} stopOpacity="0.8" />
          <stop offset="100%" stopColor={cream} stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Dusk glow over the horizon */}
      <rect x="9" y="12" width="46" height="15" fill={`url(#tma-sky-${uid})`} />
      {/* Distant hills */}
      <path d="M 9 27 L 15 23.4 L 20 25.6 L 26 22.4 L 32 25.2 L 38 22.8 L 44 25.4 L 50 23 L 55 26 V 27 Z" fill="#1A120A" />
      <rect x="9" y="26.6" width="46" height="1.2" fill={amber} opacity="0.7" />

      {/* Road */}
      <path d="M 30.8 27 H 33.2 L 55 55 H 9 Z" fill={`url(#tma-road-${uid})`} />
      {/* Road edges */}
      <path d="M 30.6 27.4 L 11.6 55" stroke={cream} strokeOpacity="0.55" strokeWidth="1.4" />
      <path d="M 33.4 27.4 L 52.4 55" stroke={cream} strokeOpacity="0.55" strokeWidth="1.4" />

      {/* Headlight beams of the oncoming van */}
      <path d="M 29.4 28.4 H 30.6 L 25 55 H 10.6 Z" fill={`url(#tma-beam-${uid})`} opacity="0.55" />
      <path d="M 33.4 28.4 H 34.6 L 53.4 55 H 39 Z" fill={`url(#tma-beam-${uid})`} opacity="0.55" />

      {/* Dashed center line, growing toward us */}
      <g fill={amber}>
        <path d="M 31.75 29 H 32.25 L 32.35 31 H 31.65 Z" />
        <path d="M 31.5 33.4 H 32.5 L 32.75 37 H 31.25 Z" />
        <path d="M 31.15 40 H 32.85 L 33.3 45.4 H 30.7 Z" />
        <path d="M 30.6 49 H 33.4 L 34 55 H 30 Z" />
      </g>

      {/* Red roadside reflectors */}
      <g fill={red}>
        <rect x="24.6" y="34.4" width="1.4" height="2.4" rx="0.4" />
        <rect x="38" y="34.4" width="1.4" height="2.4" rx="0.4" />
        <rect x="16.2" y="44" width="2.2" height="3.8" rx="0.6" />
        <rect x="45.6" y="44" width="2.2" height="3.8" rx="0.6" />
      </g>

      {/* Headlights */}
      <circle cx="30" cy="28.2" r="3" fill={`url(#tma-halo-${uid})`} />
      <circle cx="34" cy="28.2" r="3" fill={`url(#tma-halo-${uid})`} />
      <circle cx="30" cy="28.2" r="1.1" fill={cream} />
      <circle cx="34" cy="28.2" r="1.1" fill={cream} />
    </FamilyTile>
  );
}
