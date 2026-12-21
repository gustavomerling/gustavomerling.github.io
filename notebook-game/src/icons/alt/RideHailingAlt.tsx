import { useId } from 'react';
import { FamilyTile } from '../tiles/FamilyTile';
import type { AltMarkProps } from './types';

/** Last Ride, option C: a chunky three-spoke steering wheel with a red cross on the hub. */
export function RideHailingAlt({ size, palette, label }: AltMarkProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const cream = palette[0] ?? '#F8E7C4';
  const amber = palette[1] ?? '#F5B942';
  const rust = palette[2] ?? '#E36A2C';
  const red = palette[4] ?? '#D7263D';

  return (
    <FamilyTile family="transport" palette={palette} size={size} label={label}>
      <defs>
        <linearGradient id={`rha-rim-${uid}`} x1="0.1" y1="0" x2="0.9" y2="1">
          <stop offset="0%" stopColor={cream} />
          <stop offset="50%" stopColor={amber} />
          <stop offset="100%" stopColor={rust} />
        </linearGradient>
        <linearGradient id={`rha-spoke-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={rust} />
          <stop offset="100%" stopColor="#9A3E16" />
        </linearGradient>
        <radialGradient id={`rha-hub-${uid}`} cx="40%" cy="34%" r="70%">
          <stop offset="0%" stopColor={cream} />
          <stop offset="55%" stopColor={amber} />
          <stop offset="100%" stopColor={rust} />
        </radialGradient>
      </defs>

      {/* Ground shadow */}
      <circle cx="32" cy="33.6" r="21.6" fill="#000000" opacity="0.3" />

      {/* Spokes: left, right, bottom */}
      <g fill={`url(#rha-spoke-${uid})`}>
        <path d="M 12.4 29.6 Q 22 27.4 26 29.4 V 35.4 Q 20 34 12.6 36.4 Z" />
        <path d="M 51.6 29.6 Q 42 27.4 38 29.4 V 35.4 Q 44 34 51.4 36.4 Z" />
        <path d="M 28.4 37 H 35.6 L 37.2 51.4 H 26.8 Z" />
      </g>

      {/* Rim */}
      <circle cx="32" cy="32" r="19" fill="none" stroke={`url(#rha-rim-${uid})`} strokeWidth="6.2" />
      {/* Stitching on the rim */}
      <circle cx="32" cy="32" r="19" fill="none" stroke="#2A1D10" strokeOpacity="0.45" strokeWidth="0.7" strokeDasharray="1.6 1.6" />
      {/* Grip bumps at ten and two */}
      <g fill={cream}>
        <rect x="14.2" y="17.4" width="4.6" height="7.2" rx="2.2" transform="rotate(-48 16.5 21)" />
        <rect x="45.2" y="17.4" width="4.6" height="7.2" rx="2.2" transform="rotate(48 47.5 21)" />
      </g>
      {/* Rim highlight */}
      <path d="M 21 17.6 A 17.6 17.6 0 0 1 32 14" fill="none" stroke="#ffffff" strokeOpacity="0.55" strokeWidth="1.3" strokeLinecap="round" />

      {/* Hub with the cross */}
      <circle cx="32" cy="32" r="7.6" fill="#2A1D10" />
      <circle cx="32" cy="32" r="6.6" fill={`url(#rha-hub-${uid})`} />
      <g fill={red}>
        <rect x="30.7" y="27" width="2.6" height="10" rx="0.7" />
        <rect x="28.2" y="29.4" width="7.6" height="2.6" rx="0.7" />
      </g>
    </FamilyTile>
  );
}
