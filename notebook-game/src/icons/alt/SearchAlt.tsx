import { useId } from 'react';
import { FamilyTile } from '../tiles/FamilyTile';
import type { AltMarkProps } from './types';

/** Search Party: a pair of navy binoculars with glinting lenses and a red focus wheel. */
export function SearchAlt({ size, palette, label }: AltMarkProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const tint = palette[0] ?? '#DBEAFE';
  const light = palette[1] ?? '#60A5FA';
  const core = palette[2] ?? '#2563EB';
  const deep = palette[3] ?? '#1E3A8A';
  const accent = palette[4] ?? '#DC2626';

  return (
    <FamilyTile family="tech" palette={palette} size={size} label={label}>
      <defs>
        <linearGradient id={`sa-body-${uid}`} x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0%" stopColor={core} />
          <stop offset="60%" stopColor={deep} />
          <stop offset="100%" stopColor="#0B1535" />
        </linearGradient>
        <linearGradient id={`sa-rim-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={light} />
          <stop offset="55%" stopColor={core} />
          <stop offset="100%" stopColor={deep} />
        </linearGradient>
        <radialGradient id={`sa-glass-${uid}`} cx="38%" cy="34%" r="75%">
          <stop offset="0%" stopColor={light} />
          <stop offset="38%" stopColor={core} />
          <stop offset="78%" stopColor={deep} />
          <stop offset="100%" stopColor="#081028" />
        </radialGradient>
        <linearGradient id={`sa-red-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F87171" />
          <stop offset="100%" stopColor={accent} />
        </linearGradient>
      </defs>

      {/* Ground shadow */}
      <ellipse cx="32" cy="52.6" rx="19" ry="1.8" fill={deep} opacity="0.18" />

      {/* Eyepieces */}
      <rect x="16.5" y="11" width="10" height="6" rx="2" fill={deep} />
      <rect x="37.5" y="11" width="10" height="6" rx="2" fill={deep} />
      <rect x="17.5" y="11.8" width="8" height="1.6" rx="0.8" fill={light} opacity="0.55" />
      <rect x="38.5" y="11.8" width="8" height="1.6" rx="0.8" fill={light} opacity="0.55" />

      {/* Barrels widening toward the objectives */}
      <path d="M15.5 16 H27.5 L31 32 H11 Z" fill={`url(#sa-body-${uid})`} />
      <path d="M36.5 16 H48.5 L53 32 H33 Z" fill={`url(#sa-body-${uid})`} />
      <path d="M16.8 17.5 L13.6 30" stroke={light} strokeOpacity="0.45" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M37.8 17.5 L35.4 30" stroke={light} strokeOpacity="0.45" strokeWidth="1.2" strokeLinecap="round" />

      {/* Center hinge and red focus wheel */}
      <rect x="27.5" y="19" width="9" height="15" rx="3" fill={deep} />
      <rect x="28.6" y="15" width="6.8" height="8" rx="2.2" fill={`url(#sa-red-${uid})`} />
      <g stroke="#7F1D1D" strokeOpacity="0.55" strokeWidth="0.7">
        <line x1="28.6" y1="17" x2="35.4" y2="17" />
        <line x1="28.6" y1="19" x2="35.4" y2="19" />
        <line x1="28.6" y1="21" x2="35.4" y2="21" />
      </g>
      <rect x="29.4" y="15.6" width="2.2" height="6.8" rx="1" fill="#FFFFFF" opacity="0.35" />

      {/* Objective lenses */}
      {[21, 43].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy="40.5" r="11.2" fill={`url(#sa-rim-${uid})`} />
          <circle cx={cx} cy="40.5" r="11.2" fill="none" stroke={deep} strokeWidth="0.8" />
          <circle cx={cx} cy="40.5" r="8.3" fill={`url(#sa-glass-${uid})`} stroke="#081028" strokeWidth="0.9" />
          <circle cx={cx} cy="40.5" r="5.2" fill="none" stroke={light} strokeOpacity="0.3" strokeWidth="0.8" />
          {/* Red coating reflection */}
          <path d={`M ${cx + 2.6} ${45.6} A 5.8 5.8 0 0 0 ${cx + 5.6} ${41.6}`} fill="none" stroke={accent} strokeWidth="1.4" strokeLinecap="round" opacity="0.9" />
          {/* Glints */}
          <ellipse cx={cx - 3} cy="37.2" rx="2.6" ry="1.5" transform={`rotate(-35 ${cx - 3} 37.2)`} fill="#FFFFFF" opacity="0.9" />
          <circle cx={cx + 0.6} cy="35.4" r="0.8" fill={tint} opacity="0.9" />
        </g>
      ))}
    </FamilyTile>
  );
}
