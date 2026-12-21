import { useId } from 'react';
import { FamilyTile } from '../tiles/FamilyTile';
import type { AltMarkProps } from './types';

/** Careers, option C: a frosted briefcase with a teal luggage tag and a small descending arrow. */
export function ProfessionalAlt({ size, palette, label }: AltMarkProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const core = palette[2] ?? '#1D4ED8';
  const deep = palette[3] ?? '#1E3A8A';
  const teal = palette[4] ?? '#14B8A6';

  return (
    <FamilyTile family="social" palette={palette} size={size} label={label}>
      <defs>
        <linearGradient id={`pra-case-${uid}`} x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0.8" />
        </linearGradient>
        <linearGradient id={`pra-tag-${uid}`} x1="0" y1="0" x2="0.6" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
      </defs>

      <g transform="translate(0 1)">
        {/* Handle */}
        <path
          d="M 26 24 V 19.5 A 2.5 2.5 0 0 1 28.5 17 H 35.5 A 2.5 2.5 0 0 1 38 19.5 V 24"
          fill="none"
          stroke="#ffffff"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        {/* Shadow and body */}
        <rect x="14" y="25.4" width="36" height="22" rx="4.2" fill={deep} opacity="0.28" />
        <rect x="14" y="23.6" width="36" height="22" rx="4.2" fill={`url(#pra-case-${uid})`} />
        {/* Lid seam */}
        <path d="M 14 31.4 H 50" stroke={core} strokeOpacity="0.4" strokeWidth="1.3" />
        <path d="M 16.6 25.6 H 47.4" stroke="#ffffff" strokeWidth="1.1" strokeLinecap="round" />
        {/* Clasp */}
        <rect x="28.6" y="29" width="6.8" height="5.2" rx="1.3" fill="#ffffff" stroke={core} strokeOpacity="0.55" strokeWidth="1" />
        <rect x="30.9" y="30.7" width="2.2" height="1.8" rx="0.5" fill={core} opacity="0.7" />

        {/* Descending arrow embossed on the front */}
        <g stroke={core} strokeOpacity="0.75" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none">
          <path d="M 18.4 35.6 L 22 39.2 L 24.6 37.4 L 28.4 41.6" />
          <path d="M 25.4 41.8 H 28.6 V 38.6" />
        </g>

        {/* Teal tag on a string */}
        <path d="M 37.4 19.6 Q 41.6 20.6 42.6 26.6" fill="none" stroke="#ffffff" strokeOpacity="0.85" strokeWidth="1" />
        <g transform="translate(43 26.4) rotate(-12)">
          <path
            fillRule="evenodd"
            fill={teal}
            stroke="#ffffff"
            strokeWidth="1"
            d="M 0 -1.6 L 4.6 2 V 12.6 A 1.4 1.4 0 0 1 3.2 14 H -3.2 A 1.4 1.4 0 0 1 -4.6 12.6 V 2 Z
               M 1 1.8 A 1 1 0 1 0 -1 1.8 A 1 1 0 1 0 1 1.8 Z"
          />
          <path d="M -4 2.4 L 0 -0.8 L 4 2.4 V 7 H -4 Z" fill={`url(#pra-tag-${uid})`} />
          <rect x="-2.6" y="6.6" width="5.2" height="1.2" rx="0.6" fill="#ffffff" opacity="0.8" />
          <rect x="-2.6" y="9.2" width="3.4" height="1.2" rx="0.6" fill="#ffffff" opacity="0.6" />
        </g>
      </g>
    </FamilyTile>
  );
}
