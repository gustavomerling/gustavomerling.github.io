import { useId } from 'react';
import { OblivionPlate } from './OblivionPlate';
import type { BespokeMarkProps } from './types';

function safeId(raw: string) {
  return raw.replace(/[^a-zA-Z0-9_-]/g, '');
}

/**
 * Oblivion monopoly emblem (tech).
 * Centered eclipse sphere sliced cleanly by an offset crescent ring,
 * anchored by a single warm amber spark leaking from the dark horizon.
 */
export function OblivionMark({ size = 72, bare = false, palette, label = 'Oblivion' }: BespokeMarkProps) {
  const uid = safeId(useId());
  const tint = palette?.[0] ?? '#E6EDF7';
  const light = palette?.[1] ?? '#B7C6DE';
  const core = palette?.[2] ?? '#3C6FE0';
  const deep = palette?.[3] ?? '#1A2744';
  const amber = palette?.[4] ?? '#E29A3C';

  return (
    <OblivionPlate tint={tint} size={size} bare={bare} label={label}>
      <defs>
        <linearGradient id={`obv-ring-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={core} />
          <stop offset="55%" stopColor={deep} />
          <stop offset="100%" stopColor="#0E172B" />
        </linearGradient>
        <radialGradient id={`obv-core-${uid}`} cx="38%" cy="34%" r="68%">
          <stop offset="0%" stopColor={core} />
          <stop offset="100%" stopColor={deep} />
        </radialGradient>
        <mask id={`obv-eclipse-${uid}`}>
          <rect x="0" y="0" width="64" height="64" fill="#ffffff" />
          {/* Clean dark crescent cut curving through the outer corona */}
          <circle cx="38.2" cy="25.8" r="10.4" fill="#000000" />
        </mask>
      </defs>

      {/* Subtle outer orbital ring */}
      <circle cx="32" cy="32" r="20.6" fill="none" stroke={light} strokeWidth="1.5" strokeDasharray="4 4" />

      {/* Centered eclipse disc with clean carved bite */}
      <circle cx="32" cy="32" r="15.8" fill={`url(#obv-ring-${uid})`} mask={`url(#obv-eclipse-${uid})`} />

      {/* Faint cobalt rim highlight curving along lower-left shadow */}
      <path
        d="M 19.6 38.6 A 14.2 14.2 0 0 0 38.6 44.4"
        fill="none"
        stroke={core}
        strokeWidth="1.8"
        strokeLinecap="round"
        opacity="0.7"
      />

      {/* Crisp centered inner void core peeking faintly */}
      <circle cx="32" cy="32" r="10.8" fill="none" stroke={`url(#obv-core-${uid})`} strokeOpacity="0.18" strokeWidth="1" />

      {/* Warm amber 4-point solar-leak spark ("one warm leak that should not still be here") */}
      <path
        d="M 41.2 16.4 L 42.9 21.1 L 47.6 22.8 L 42.9 24.5 L 41.2 29.2 L 39.5 24.5 L 34.8 22.8 L 39.5 21.1 Z"
        fill={amber}
      />
    </OblivionPlate>
  );
}
