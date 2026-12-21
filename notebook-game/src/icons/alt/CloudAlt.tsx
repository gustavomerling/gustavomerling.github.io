import { useId } from 'react';
import { FamilyTile } from '../tiles/FamilyTile';
import type { AltMarkProps } from './types';

/** Legacy Cloud: a layered cloud with an upward arrow, two file sheets rising into it. */
export function CloudAlt({ size, palette, label }: AltMarkProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const tint = palette[0] ?? '#F0F9FF';
  const light = palette[1] ?? '#BAE6FD';
  const core = palette[2] ?? '#38BDF8';
  const deep = palette[3] ?? '#0369A1';
  const accent = palette[4] ?? '#64748B';

  const front = (
    <>
      <circle cx="21" cy="30" r="7.6" />
      <circle cx="31.4" cy="25.4" r="10" />
      <circle cx="43" cy="29.4" r="7.8" />
      <rect x="13.4" y="28" width="37.6" height="10" rx="5" />
    </>
  );

  return (
    <FamilyTile family="tech" palette={palette} size={size} label={label}>
      <defs>
        <linearGradient id={`cl-front-${uid}`} gradientUnits="userSpaceOnUse" x1="20" y1="15" x2="40" y2="38">
          <stop offset="0%" stopColor={core} />
          <stop offset="100%" stopColor={deep} />
        </linearGradient>
        <linearGradient id={`cl-back-${uid}`} gradientUnits="userSpaceOnUse" x1="30" y1="10" x2="46" y2="30">
          <stop offset="0%" stopColor={tint} />
          <stop offset="100%" stopColor={light} />
        </linearGradient>
        <linearGradient id={`cl-sheet-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor={tint} />
        </linearGradient>
      </defs>

      {/* Back cloud layer */}
      <g fill={`url(#cl-back-${uid})`} stroke={core} strokeOpacity="0.25" strokeWidth="0.6">
        <circle cx="28" cy="22.6" r="6.6" />
        <circle cx="37.6" cy="19.6" r="8.4" />
        <circle cx="46.4" cy="23.6" r="6.2" />
        <rect x="23" y="21" width="29.6" height="9" rx="4.5" />
      </g>
      <g fill={`url(#cl-back-${uid})`}>
        <circle cx="28" cy="22.6" r="6.2" />
        <circle cx="37.6" cy="19.6" r="8" />
        <circle cx="46.4" cy="23.6" r="5.8" />
        <rect x="23.4" y="21.4" width="28.8" height="8.2" rx="4.1" />
      </g>

      {/* Rising sheets (behind the front cloud) */}
      <g transform="rotate(9 42 42)">
        <path d="M38 35.6 H43.6 L46.6 38.6 V46.6 H38 Z" fill={`url(#cl-sheet-${uid})`} stroke={deep} strokeOpacity="0.5" strokeWidth="0.8" strokeLinejoin="round" />
        <path d="M43.6 35.6 V38.6 H46.6" fill={light} stroke={deep} strokeOpacity="0.5" strokeWidth="0.8" strokeLinejoin="round" />
        <rect x="39.6" y="41.4" width="5" height="0.9" rx="0.45" fill={accent} />
        <rect x="39.6" y="43.4" width="3.6" height="0.9" rx="0.45" fill={accent} opacity="0.7" />
      </g>

      {/* Front cloud: drop shade then body */}
      <g fill={deep} opacity="0.22" transform="translate(0 1.6)">{front}</g>
      <g fill={`url(#cl-front-${uid})`}>{front}</g>
      <ellipse cx="27.6" cy="20.6" rx="4.6" ry="2.2" fill="#FFFFFF" opacity="0.35" transform="rotate(-20 27.6 20.6)" />

      {/* Upward arrow */}
      <path d="M32 19.6 L38.2 26 H34.6 V33.6 H29.4 V26 H25.8 Z" fill="#FFFFFF" />
      <path d="M32 19.6 L25.8 26 H29.4 V33.6 H32 Z" fill={tint} opacity="0.6" />

      {/* Lower sheet, still climbing */}
      <g transform="rotate(-10 21 47)">
        <path d="M17 41.4 H22.8 L25.8 44.4 V52.6 H17 Z" fill={`url(#cl-sheet-${uid})`} stroke={deep} strokeOpacity="0.5" strokeWidth="0.8" strokeLinejoin="round" />
        <path d="M22.8 41.4 V44.4 H25.8" fill={light} stroke={deep} strokeOpacity="0.5" strokeWidth="0.8" strokeLinejoin="round" />
        <rect x="18.6" y="46.6" width="5.2" height="0.9" rx="0.45" fill={accent} />
        <rect x="18.6" y="48.6" width="3.8" height="0.9" rx="0.45" fill={accent} opacity="0.7" />
      </g>
      {/* Motion marks */}
      <g stroke={core} strokeWidth="1.1" strokeLinecap="round" strokeDasharray="1.4 1.8">
        <line x1="31" y1="44" x2="31" y2="53" />
        <line x1="49.6" y1="47" x2="49.6" y2="53" />
      </g>
    </FamilyTile>
  );
}
