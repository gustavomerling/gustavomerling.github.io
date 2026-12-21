import { useId } from 'react';
import { FamilyTile } from '../tiles/FamilyTile';
import type { AltMarkProps } from './types';

/** Glasshouse monopoly, option C: a frosted glass house whose lit window panes glow lime from inside. */
export function SocialMonopolyAlt({ size, palette, label }: AltMarkProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const core = palette[2] ?? '#D23CC8';
  const deep = palette[3] ?? '#3C1458';
  const lime = palette[4] ?? '#C6F25A';

  return (
    <FamilyTile family="social" palette={palette} size={size} label={label}>
      <defs>
        <linearGradient id={`sma-frost-${uid}`} x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0.8" />
        </linearGradient>
        <radialGradient id={`sma-glow-${uid}`} cx="50%" cy="45%" r="70%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="35%" stopColor={lime} />
          <stop offset="100%" stopColor={core} />
        </radialGradient>
        <linearGradient id={`sma-ray-${uid}`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
        <clipPath id={`sma-panes-${uid}`}>
          <rect x="23" y="31" width="18" height="14" />
        </clipPath>
      </defs>

      {/* Light escaping above the roof */}
      <g fill={`url(#sma-ray-${uid})`}>
        <path d="M 30.6 16 L 29 9.5 L 31.4 9.4 L 32 15.6 Z" />
        <path d="M 26 19.4 L 20.4 13.6 L 22.2 12.4 L 27 18.4 Z" />
        <path d="M 38 19.4 L 43.6 13.6 L 41.8 12.4 L 37 18.4 Z" />
      </g>

      {/* Soft floor shadow */}
      <ellipse cx="32" cy="49.6" rx="15" ry="1.8" fill={deep} opacity="0.3" />

      {/* Glow seen through the window */}
      <rect x="23" y="31" width="18" height="14" fill={`url(#sma-glow-${uid})`} />
      <circle cx="32" cy="26.4" r="2.2" fill={lime} />

      {/* Walls with window panes and attic porthole cut out */}
      <path
        fillRule="evenodd"
        fill={`url(#sma-frost-${uid})`}
        d="M 19 31.5 L 32 20.5 L 45 31.5 V 48.5 H 19 Z
           M 23 31 H 31.3 V 37.3 H 23 Z
           M 32.7 31 H 41 V 37.3 H 32.7 Z
           M 23 38.7 H 31.3 V 45 H 23 Z
           M 32.7 38.7 H 41 V 45 H 32.7 Z
           M 34.2 26.4 A 2.2 2.2 0 1 0 29.8 26.4 A 2.2 2.2 0 1 0 34.2 26.4 Z"
      />

      {/* Glass reflection streak across the panes */}
      <g clipPath={`url(#sma-panes-${uid})`}>
        <path d="M 24 46 L 34 30 H 37.4 L 27.4 46 Z" fill="#ffffff" opacity="0.42" />
        <path d="M 29.4 46 L 39.4 30 H 40.6 L 30.6 46 Z" fill="#ffffff" opacity="0.3" />
      </g>

      {/* Pitched roof */}
      <path
        d="M 32 13.2 L 51 30 A 1.4 1.4 0 0 1 50.9 32 L 49.4 33.3 A 1.4 1.4 0 0 1 47.5 33.3 L 32 19.6 L 16.5 33.3 A 1.4 1.4 0 0 1 14.6 33.3 L 13.1 32 A 1.4 1.4 0 0 1 13 30 Z"
        fill="#ffffff"
      />
      <path d="M 32 15.4 L 48.6 30.2" stroke={core} strokeOpacity="0.35" strokeWidth="0.9" strokeLinecap="round" />
      {/* Chimney */}
      <path d="M 40.2 17.6 V 14 H 43.8 V 20.8 Z" fill="#ffffff" fillOpacity="0.9" />
    </FamilyTile>
  );
}
