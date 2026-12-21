import { useId } from 'react';
import { FamilyTile } from '../tiles/FamilyTile';
import type { AltMarkProps } from './types';

/** Friends, option C: two overlapping head-and-shoulder silhouettes, the one behind dissolving away. */
export function GeneralSocialAlt({ size, palette, label }: AltMarkProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const deep = palette[3] ?? '#1E40AF';
  const sky = palette[4] ?? '#38BDF8';

  return (
    <FamilyTile family="social" palette={palette} size={size} label={label}>
      <defs>
        <linearGradient id={`gsa-ghost-${uid}`} x1="0.2" y1="0" x2="0.5" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.62" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0.04" />
        </linearGradient>
        <linearGradient id={`gsa-front-${uid}`} x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0.84" />
        </linearGradient>
        <clipPath id={`gsa-round-${uid}`}>
          <circle cx="32" cy="32" r="20.6" />
        </clipPath>
        <mask id={`gsa-cut-${uid}`}>
          <rect x="0" y="0" width="64" height="64" fill="#ffffff" />
          <g fill="#000000" stroke="#000000" strokeWidth="3.2">
            <circle cx="37.5" cy="28" r="7" />
            <path d="M 22.5 55 C 22.5 43.5 29 37.6 37.5 37.6 C 46 37.6 52.5 43.5 52.5 55 Z" />
          </g>
        </mask>
      </defs>

      <g clipPath={`url(#gsa-round-${uid})`}>
        {/* The friend who is fading out */}
        <g mask={`url(#gsa-cut-${uid})`} fill={`url(#gsa-ghost-${uid})`}>
          <circle cx="24.5" cy="22.6" r="6" />
          <path d="M 11.5 47 C 11.5 37 17 31.4 24.5 31.4 C 32 31.4 37.5 37 37.5 47 Z" />
        </g>
        {/* Dissolving specks */}
        <g fill="#ffffff">
          <rect x="15.4" y="15.6" width="1.8" height="1.8" opacity="0.5" />
          <rect x="12.6" y="20.8" width="1.4" height="1.4" opacity="0.35" />
          <rect x="18.2" y="11.6" width="1.3" height="1.3" opacity="0.3" />
          <rect x="13.4" y="27" width="1.1" height="1.1" opacity="0.22" />
        </g>

        {/* The friend still here */}
        <g fill={`url(#gsa-front-${uid})`}>
          <circle cx="37.5" cy="28" r="7" />
          <path d="M 22.5 55 C 22.5 43.5 29 37.6 37.5 37.6 C 46 37.6 52.5 43.5 52.5 55 Z" />
        </g>
        <path d="M 33.2 24.2 A 4.6 4.6 0 0 1 37.6 22.4" fill="none" stroke={deep} strokeOpacity="0.18" strokeWidth="1.1" strokeLinecap="round" />
      </g>

      {/* Sky "still online" badge */}
      <circle cx="46.6" cy="22.8" r="4.4" fill={sky} stroke="#ffffff" strokeWidth="1.6" />
      <circle cx="45.4" cy="21.6" r="1.2" fill="#ffffff" opacity="0.8" />
    </FamilyTile>
  );
}
