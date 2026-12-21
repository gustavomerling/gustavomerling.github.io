import { useId } from 'react';
import { FamilyTile } from '../tiles/FamilyTile';
import type { AltMarkProps } from './types';

/** Posts, option C: a frosted megaphone shouting three orange sound lines. */
export function MicroblogAlt({ size, palette, label }: AltMarkProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const core = palette[2] ?? '#0EA5E9';
  const deep = palette[3] ?? '#075985';
  const orange = palette[4] ?? '#F97316';

  return (
    <FamilyTile family="social" palette={palette} size={size} label={label}>
      <defs>
        <linearGradient id={`mba-cone-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0.78" />
        </linearGradient>
        <linearGradient id={`mba-mouth-${uid}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={deep} />
          <stop offset="100%" stopColor={core} />
        </linearGradient>
      </defs>

      <g transform="rotate(-10 32 32) translate(-1 0)">
        {/* Handle */}
        <path d="M 22.4 37 L 24.6 46.4 A 1.6 1.6 0 0 0 26.2 47.6 H 28.4 A 1.2 1.2 0 0 0 29.5 46.1 L 27.6 38.6 Z" fill="#ffffff" fillOpacity="0.82" />
        {/* Mouthpiece */}
        <rect x="12.4" y="27" width="5.6" height="10" rx="2" fill="#ffffff" fillOpacity="0.88" />
        {/* Cone */}
        <path
          d="M 17.4 27.6 L 38 18.2 Q 41 17 41 20.2 V 43.8 Q 41 47 38 45.8 L 17.4 36.4 Z"
          fill={`url(#mba-cone-${uid})`}
        />
        {/* Band around the cone */}
        <path d="M 27.6 22.9 L 31 21.4 V 42.6 L 27.6 41.1 Z" fill={core} opacity="0.32" />
        {/* Top sheen */}
        <path d="M 19 28.6 L 37.6 20.2" stroke="#ffffff" strokeWidth="1.3" strokeLinecap="round" />
        {/* Bell rim and opening */}
        <ellipse cx="41" cy="32" rx="3.6" ry="14.2" fill="#ffffff" />
        <ellipse cx="41.4" cy="32" rx="2" ry="11.4" fill={`url(#mba-mouth-${uid})`} />

        {/* Sound lines */}
        <g stroke={orange} strokeWidth="2.8" strokeLinecap="round" fill="none">
          <path d="M 47.2 22.6 L 51.4 18.8" />
          <path d="M 48.4 32 H 54" />
          <path d="M 47.2 41.4 L 51.4 45.2" />
        </g>
      </g>
    </FamilyTile>
  );
}
