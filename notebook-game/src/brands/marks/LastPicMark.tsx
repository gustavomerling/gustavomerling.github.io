import { useId } from 'react';
import { OblivionPlate } from './OblivionPlate';
import type { BespokeMarkProps } from './types';

function safeId(raw: string) {
  return raw.replace(/[^a-zA-Z0-9_-]/g, '');
}

/** Gallery brand mark (photos): crimson landscape photo with jagged torn corner. */
export function LastPicMark({ size = 68, bare = false, palette, label = 'Gallery' }: BespokeMarkProps) {
  const uid = safeId(useId());
  const tint = palette?.[0] ?? '#FFE4E6';
  const light = palette?.[1] ?? '#FB7185';
  const core = palette?.[2] ?? '#E11D48';
  const deep = palette?.[3] ?? '#881337';
  const amber = palette?.[4] ?? '#F59E0B';

  return (
    <OblivionPlate tint={tint} accent={amber} size={size} bare={bare} label={label}>
      <defs>
        <clipPath id={`lp-frame-${uid}`}>
          {/* Torn top-right edge clipped right out of the photograph */}
          <path d="M 12 19 A 4 4 0 0 1 16 15 H 36 L 39.2 21.8 L 44.5 21 L 47.4 27.6 L 52 29.2 V 45 A 4 4 0 0 1 48 49 H 16 A 4 4 0 0 1 12 45 Z" />
        </clipPath>
      </defs>
      <g clipPath={`url(#lp-frame-${uid})`}>
        <rect x="12" y="15" width="40" height="34" fill={core} />
        <rect x="12" y="15" width="40" height="22" fill={light} opacity="0.45" />
        <circle cx="24" cy="26.5" r="4.8" fill={amber} />
        <path d="M 10 49 L 25.5 32.5 L 36.2 42.5 L 43 36 L 54 49 Z" fill={deep} />
      </g>
      {/* Crisp torn fold edge highlight */}
      <path d="M 36 15 L 39.2 21.8 L 44.5 21 L 47.4 27.6 L 52 29.2" fill="none" stroke={deep} strokeWidth="1.6" strokeLinejoin="round" opacity="0.55" />
    </OblivionPlate>
  );
}
