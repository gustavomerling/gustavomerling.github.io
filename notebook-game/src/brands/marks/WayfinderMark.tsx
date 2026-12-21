import { useId } from 'react';
import { OblivionPlate } from './OblivionPlate';
import type { BespokeMarkProps } from './types';

function safeId(raw: string) {
  return raw.replace(/[^a-zA-Z0-9_-]/g, '');
}

/** Legacy Maps brand mark (maps): circular compass dial with dual-tone north needle. */
export function WayfinderMark({ size = 68, bare = false, palette, label = 'Legacy Maps' }: BespokeMarkProps) {
  const uid = safeId(useId());
  const tint = palette?.[0] ?? '#E0F2FE';
  const core = palette?.[2] ?? '#0EA5E9';
  const deep = palette?.[3] ?? '#0C4A6E';
  const green = palette?.[4] ?? '#22C55E';

  return (
    <OblivionPlate tint={tint} accent={green} size={size} bare={bare} label={label}>
      <defs>
        <linearGradient id={`wf-ring-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={core} />
          <stop offset="100%" stopColor={deep} />
        </linearGradient>
      </defs>
      <circle cx="32" cy="32" r="19" fill="none" stroke={`url(#wf-ring-${uid})`} strokeWidth="4" />
      {/* Cardinal ticks */}
      <g stroke={deep} strokeWidth="2" strokeLinecap="round">
        <line x1="32" y1="13" x2="32" y2="16.4" />
        <line x1="32" y1="47.6" x2="32" y2="51" />
        <line x1="13" y1="32" x2="16.4" y2="32" />
        <line x1="47.6" y1="32" x2="51" y2="32" />
      </g>
      {/* Compass needle */}
      <path d="M 32 18.2 L 37.6 32 L 32 29.4 L 26.4 32 Z" fill={green} />
      <path d="M 32 45.8 L 26.4 32 L 32 34.6 L 37.6 32 Z" fill={core} />
      <circle cx="32" cy="32" r="2.6" fill={deep} />
    </OblivionPlate>
  );
}
