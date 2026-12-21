import { useId } from 'react';
import { OblivionPlate } from './OblivionPlate';
import type { BespokeMarkProps } from './types';

function safeId(raw: string) {
  return raw.replace(/[^a-zA-Z0-9_-]/g, '');
}

/** Legacy OS brand mark (computer-os): warm sunburst lifting over a deep-navy taskbar bar. */
export function LumosMark({ size = 68, bare = false, palette, label = 'Legacy OS' }: BespokeMarkProps) {
  const uid = safeId(useId());
  const tint = palette?.[0] ?? '#FEF3C7';
  const light = palette?.[1] ?? '#FBBF24';
  const core = palette?.[2] ?? '#F59E0B';
  const deep = palette?.[3] ?? '#B45309';
  const navy = palette?.[4] ?? '#1E3A8A';

  return (
    <OblivionPlate tint={tint} accent={navy} size={size} bare={bare} label={label}>
      <defs>
        <linearGradient id={`lm-sun-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={light} />
          <stop offset="70%" stopColor={core} />
          <stop offset="100%" stopColor={deep} />
        </linearGradient>
      </defs>
      {/* Rays */}
      <g stroke={core} strokeWidth="3.2" strokeLinecap="round">
        <line x1="32" y1="12.5" x2="32" y2="18.2" />
        <line x1="17.8" y1="18.8" x2="21.8" y2="22.8" />
        <line x1="46.2" y1="18.8" x2="42.2" y2="22.8" />
        <line x1="12.2" y1="32.5" x2="17.2" y2="32.5" />
        <line x1="51.8" y1="32.5" x2="46.8" y2="32.5" />
      </g>
      {/* Half sun */}
      <path d="M 20.5 36.5 A 11.5 11.5 0 0 1 43.5 36.5 Z" fill={`url(#lm-sun-${uid})`} />
      {/* Desktop horizon taskbar */}
      <rect x="13" y="39.5" width="38" height="9" rx="3" fill={navy} />
      <rect x="17.5" y="42.5" width="12" height="3" rx="1.5" fill={tint} opacity="0.88" />
      <circle cx="43.5" cy="44" r="1.8" fill={light} />
    </OblivionPlate>
  );
}
