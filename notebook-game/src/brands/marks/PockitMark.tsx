import { useId } from 'react';
import { OblivionPlate } from './OblivionPlate';
import type { BespokeMarkProps } from './types';

function safeId(raw: string) {
  return raw.replace(/[^a-zA-Z0-9_-]/g, '');
}

/** Legacy Mobile brand mark (mobile-os): soft pocket handset with sky screen and pink dot. */
export function PockitMark({ size = 68, bare = false, palette, label = 'Legacy Mobile' }: BespokeMarkProps) {
  const uid = safeId(useId());
  const tint = palette?.[0] ?? '#E0F2FE';
  const light = palette?.[1] ?? '#7DD3FC';
  const core = palette?.[2] ?? '#0EA5E9';
  const deep = palette?.[3] ?? '#075985';
  const pink = palette?.[4] ?? '#F472B6';

  return (
    <OblivionPlate tint={tint} accent={pink} size={size} bare={bare} label={label}>
      <defs>
        <linearGradient id={`pk-scr-${uid}`} x1="0" y1="0" x2="0.6" y2="1">
          <stop offset="0%" stopColor={light} />
          <stop offset="100%" stopColor={core} />
        </linearGradient>
      </defs>
      <rect x="19" y="11" width="26" height="42" rx="6.5" fill={deep} />
      <rect x="22" y="14.5" width="20" height="30.5" rx="3.8" fill={`url(#pk-scr-${uid})`} />
      <rect x="28.5" y="16.5" width="7" height="2" rx="1" fill={deep} opacity="0.6" />
      <circle cx="32" cy="48.8" r="2" fill={tint} opacity="0.9" />
      <circle cx="37.2" cy="24.2" r="3.4" fill={pink} />
    </OblivionPlate>
  );
}
