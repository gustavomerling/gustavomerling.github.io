import { useId } from 'react';
import { FamilyTile } from '../tiles/FamilyTile';
import type { AltMarkProps } from './types';

/** Chat, option C: two overlapping speech bubbles, the front one carrying a lime "typing" pulse. */
export function MessagingAlt({ size, palette, label }: AltMarkProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const core = palette[2] ?? '#22C55E';
  const deep = palette[3] ?? '#15803D';
  const lime = palette[4] ?? '#A3E635';

  return (
    <FamilyTile family="social" palette={palette} size={size} label={label}>
      <defs>
        <linearGradient id={`msa-back-${uid}`} x1="0" y1="0" x2="0.6" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0.18" />
        </linearGradient>
        <linearGradient id={`msa-front-${uid}`} x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0.82" />
        </linearGradient>
        <radialGradient id={`msa-pulse-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={lime} stopOpacity="0.7" />
          <stop offset="100%" stopColor={lime} stopOpacity="0" />
        </radialGradient>
      </defs>

      <g transform="translate(0 -1.2)">
        {/* Back bubble: translucent, an older message */}
        <path
          d="M 19 15 H 37 A 5 5 0 0 1 42 20 V 30 A 5 5 0 0 1 37 35 H 23 L 16 40.5 L 17.6 34.6 A 5 5 0 0 1 14 30 V 20 A 5 5 0 0 1 19 15 Z"
          fill={`url(#msa-back-${uid})`}
          stroke="#ffffff"
          strokeOpacity="0.6"
          strokeWidth="1.1"
        />
        <rect x="18.5" y="20.4" width="15" height="2.4" rx="1.2" fill="#ffffff" opacity="0.7" />
        <rect x="18.5" y="25.4" width="9.5" height="2.4" rx="1.2" fill="#ffffff" opacity="0.5" />

        {/* Drop shadow of the front bubble */}
        <path
          d="M 28 27.6 H 45 A 5.5 5.5 0 0 1 50.5 33.1 V 41.6 A 5.5 5.5 0 0 1 46.4 46.9 L 47 50.6 L 41 47.1 H 28 A 5.5 5.5 0 0 1 22.5 41.6 V 33.1 A 5.5 5.5 0 0 1 28 27.6 Z"
          fill={deep}
          opacity="0.28"
        />
        {/* Front bubble */}
        <path
          d="M 28 26 H 45 A 5.5 5.5 0 0 1 50.5 31.5 V 40 A 5.5 5.5 0 0 1 46.4 45.3 L 47 49 L 41 45.5 H 28 A 5.5 5.5 0 0 1 22.5 40 V 31.5 A 5.5 5.5 0 0 1 28 26 Z"
          fill={`url(#msa-front-${uid})`}
        />
        <path d="M 26 28.4 H 45" stroke="#ffffff" strokeWidth="1.2" strokeLinecap="round" opacity="0.9" />

        {/* Typing dots: the middle one pulses lime */}
        <circle cx="29.6" cy="36" r="2" fill={core} opacity="0.45" />
        <circle cx="36.5" cy="35.6" r="5.6" fill={`url(#msa-pulse-${uid})`} />
        <circle cx="36.5" cy="35.6" r="2.9" fill={lime} stroke={deep} strokeOpacity="0.35" strokeWidth="0.6" />
        <circle cx="35.6" cy="34.7" r="0.9" fill="#ffffff" opacity="0.85" />
        <circle cx="43.4" cy="36" r="2" fill={core} opacity="0.7" />
      </g>
    </FamilyTile>
  );
}
