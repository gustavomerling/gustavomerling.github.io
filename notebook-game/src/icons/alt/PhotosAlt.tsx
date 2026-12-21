import { useId } from 'react';
import { FamilyTile } from '../tiles/FamilyTile';
import type { AltMarkProps } from './types';

/** Gallery: a fanned stack of two polaroids, the front one with an amber sun over rose mountains. */
export function PhotosAlt({ size, palette, label }: AltMarkProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const tint = palette[0] ?? '#FFE4E6';
  const light = palette[1] ?? '#FB7185';
  const core = palette[2] ?? '#E11D48';
  const deep = palette[3] ?? '#881337';
  const accent = palette[4] ?? '#F59E0B';

  return (
    <FamilyTile family="tech" palette={palette} size={size} label={label}>
      <defs>
        <linearGradient id={`pa-frame-${uid}`} x1="0" y1="0" x2="0.2" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#F1F5F9" />
        </linearGradient>
        <linearGradient id={`pa-sky-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FDE68A" />
          <stop offset="55%" stopColor={tint} />
          <stop offset="100%" stopColor={light} />
        </linearGradient>
        <linearGradient id={`pa-back-${uid}`} x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0%" stopColor={light} />
          <stop offset="100%" stopColor={deep} />
        </linearGradient>
        <linearGradient id={`pa-mtn-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={core} />
          <stop offset="100%" stopColor={deep} />
        </linearGradient>
        <radialGradient id={`pa-sun-${uid}`} cx="40%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#FEF3C7" />
          <stop offset="55%" stopColor="#FBBF24" />
          <stop offset="100%" stopColor={accent} />
        </radialGradient>
        <clipPath id={`pa-clip-${uid}`}>
          <rect x="25" y="16" width="22" height="22" rx="1" />
        </clipPath>
      </defs>

      {/* Back polaroid, tilted left */}
      <g transform="rotate(-13 26 34)">
        <rect x="12.6" y="14.6" width="28" height="35" rx="2" fill={deep} opacity="0.15" />
        <rect x="11" y="13" width="28" height="35" rx="2" fill={`url(#pa-frame-${uid})`} stroke="#CBD5E1" strokeWidth="0.7" />
        <rect x="14" y="16" width="22" height="22" rx="1" fill={`url(#pa-back-${uid})`} />
        <circle cx="20" cy="22" r="2.4" fill={tint} opacity="0.6" />
      </g>

      {/* Front polaroid, tilted right */}
      <g transform="rotate(8 36 32)">
        <rect x="23.6" y="15" width="28" height="35" rx="2" fill={deep} opacity="0.22" />
        <rect x="22" y="13" width="28" height="35" rx="2" fill={`url(#pa-frame-${uid})`} stroke="#CBD5E1" strokeWidth="0.7" />
        <g clipPath={`url(#pa-clip-${uid})`}>
          <rect x="25" y="16" width="22" height="22" fill={`url(#pa-sky-${uid})`} />
          {/* Sun */}
          <circle cx="40.5" cy="22.5" r="4.6" fill={accent} opacity="0.25" />
          <circle cx="40.5" cy="22.5" r="3.4" fill={`url(#pa-sun-${uid})`} />
          {/* Far range */}
          <path d="M25 33 L31 26.5 L34.5 30 L38.5 25.5 L47 33.5 V38 H25 Z" fill={light} opacity="0.85" />
          {/* Near range with snowcap */}
          <path d="M25 38 V34.5 L31.5 28 L39.5 36 L42.5 33.5 L47 37 V38 Z" fill={`url(#pa-mtn-${uid})`} />
          <path d="M29.6 29.9 L31.5 28 L33.6 30.1 L32.2 31 L31.2 30.2 Z" fill="#FFFFFF" opacity="0.9" />
        </g>
        <rect x="25" y="16" width="22" height="22" rx="1" fill="none" stroke={deep} strokeOpacity="0.25" strokeWidth="0.6" />
        {/* Caption strip */}
        <rect x="27" y="42" width="11" height="1.6" rx="0.8" fill={core} opacity="0.35" />
        {/* Gloss */}
        <path d="M25.6 16.6 H35 L25.6 26 Z" fill="#FFFFFF" opacity="0.25" />
      </g>
    </FamilyTile>
  );
}
