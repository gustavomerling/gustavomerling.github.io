import { useId } from 'react';
import { FamilyTile } from '../tiles/FamilyTile';
import type { AltMarkProps } from './types';

const BLADE_OPACITY = [1, 0.9, 0.8, 0.72, 0.8, 0.92];

/** Exposure, option C: a six-blade camera aperture iris with an amber flash spark. */
export function PhotoSocialAlt({ size, palette, label }: AltMarkProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const light = palette[1] ?? '#E879F9';
  const core = palette[2] ?? '#D946EF';
  const deep = palette[3] ?? '#86198F';
  const amber = palette[4] ?? '#FBBF24';

  return (
    <FamilyTile family="social" palette={palette} size={size} label={label}>
      <defs>
        <linearGradient id={`psa-blade-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0.78" />
        </linearGradient>
        <radialGradient id={`psa-lens-${uid}`} cx="40%" cy="36%" r="70%">
          <stop offset="0%" stopColor={light} />
          <stop offset="45%" stopColor={core} />
          <stop offset="100%" stopColor={deep} />
        </radialGradient>
        <radialGradient id={`psa-flash-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={amber} stopOpacity="0.75" />
          <stop offset="100%" stopColor={amber} stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Lens barrel ring */}
      <circle cx="32" cy="32" r="19.6" fill="none" stroke="#ffffff" strokeOpacity="0.55" strokeWidth="1.4" />

      {/* Hexagonal opening, seen through the blades */}
      <circle cx="32" cy="32" r="9" fill={`url(#psa-lens-${uid})`} />

      {/* Six overlapping blades */}
      <g transform="translate(32 32)">
        {BLADE_OPACITY.map((op, i) => (
          <path
            key={i}
            transform={`rotate(${i * 60})`}
            d="M 7 0 L 13.73 11.64 A 18 18 0 0 1 -3.22 17.71 L 3.5 6.06 Z"
            fill={`url(#psa-blade-${uid})`}
            fillOpacity={op}
            stroke={core}
            strokeOpacity="0.55"
            strokeWidth="0.9"
            strokeLinejoin="round"
          />
        ))}
      </g>

      {/* Lens glint inside the opening */}
      <circle cx="29.8" cy="29.6" r="1.9" fill="#ffffff" opacity="0.85" />
      <circle cx="34.4" cy="34.6" r="0.9" fill="#ffffff" opacity="0.55" />

      {/* Amber flash spark */}
      <circle cx="46.4" cy="17.6" r="7" fill={`url(#psa-flash-${uid})`} />
      <path
        d="M 46.4 11.4 Q 47.2 16.8 52.6 17.6 Q 47.2 18.4 46.4 23.8 Q 45.6 18.4 40.2 17.6 Q 45.6 16.8 46.4 11.4 Z"
        fill={amber}
        stroke="#ffffff"
        strokeOpacity="0.6"
        strokeWidth="0.6"
      />
      <circle cx="46.4" cy="17.6" r="1.1" fill="#ffffff" />
    </FamilyTile>
  );
}
