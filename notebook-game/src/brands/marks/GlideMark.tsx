import { useId } from 'react';
import { OblivionPlate } from './OblivionPlate';
import type { BespokeMarkProps } from './types';

function safeId(raw: string) {
  return raw.replace(/[^a-zA-Z0-9_-]/g, '');
}

/**
 * Legacy Browser brand mark (browser).
 * Smooth, balanced layered horizontal wing sweeping gracefully forward.
 */
export function GlideMark({ size = 68, bare = false, palette, label = 'Legacy Browser' }: BespokeMarkProps) {
  const uid = safeId(useId());
  const light = palette?.[1] ?? '#93C5FD';
  const core = palette?.[2] ?? '#3B82F6';
  const deep = palette?.[3] ?? '#1E40AF';
  const cyan = palette?.[4] ?? '#22D3EE';
  const tint = palette?.[0] ?? '#DBEAFE';

  return (
    <OblivionPlate tint={tint} size={size} bare={bare} label={label}>
      <defs>
        <linearGradient id={`gl-top-${uid}`} x1="0" y1="0" x2="1" y2="0.4">
          <stop offset="0%" stopColor={cyan} />
          <stop offset="52%" stopColor={core} />
          <stop offset="100%" stopColor={deep} />
        </linearGradient>
        <linearGradient id={`gl-mid-${uid}`} x1="0" y1="0" x2="1" y2="0.2">
          <stop offset="0%" stopColor={light} />
          <stop offset="100%" stopColor={core} />
        </linearGradient>
      </defs>

      {/* Primary swept upper wing */}
      <path
        d="M 11.5 29.8 C 20.5 21.8 35.5 18.6 52.5 20.8 C 44.2 26.8 33.4 30.8 20.8 32.8 C 16.4 33.5 13 32.2 11.5 29.8 Z"
        fill={`url(#gl-top-${uid})`}
      />
      {/* Middle kinetic feather */}
      <path
        d="M 16.2 35.8 C 25.4 31.8 36.6 29.6 48.2 29.8 C 41.8 35.4 32.4 38.6 21.8 39.2 C 18.6 39.4 16.8 38.1 16.2 35.8 Z"
        fill={`url(#gl-mid-${uid})`}
      />
      {/* Deep royal lower stabilizer feather */}
      <path
        d="M 22.8 41.8 C 29.4 39.6 36.8 38.4 43.2 38.4 C 38.6 42.4 32.4 44.4 25.8 44.2 C 23.8 44.1 22.9 43.2 22.8 41.8 Z"
        fill={deep}
      />
    </OblivionPlate>
  );
}
