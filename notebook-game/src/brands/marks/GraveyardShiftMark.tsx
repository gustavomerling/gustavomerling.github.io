import { useId } from 'react';
import type { BespokeMarkProps } from './types';

function safeId(raw: string) {
  return raw.replace(/[^a-zA-Z0-9_-]/g, '');
}

/**
 * Graveyard Shift monopoly emblem (transport).
 * House palette: ['#F4E2C4', '#E7A04A', '#D4652C', '#241C16', '#E23B32']
 * Night-asphalt slab with hazard stripes, crescent headlight moon, and staggered speed trails.
 */
export function GraveyardShiftMark({ size = 72, bare = false, palette, label = 'Graveyard Shift' }: BespokeMarkProps) {
  const uid = safeId(useId());
  const cream = palette?.[0] ?? '#F4E2C4';
  const amber = palette?.[1] ?? '#E7A04A';
  const rust = palette?.[2] ?? '#D4652C';
  const asphalt = palette?.[3] ?? '#241C16';
  const red = palette?.[4] ?? '#E23B32';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      role="img"
      aria-label={`${label} mark`}
      style={{ display: 'block', flexShrink: 0 }}
    >
      <defs>
        <linearGradient id={`gs-slab-${uid}`} x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0%" stopColor="#31271F" />
          <stop offset="55%" stopColor={asphalt} />
          <stop offset="100%" stopColor="#120E0B" />
        </linearGradient>
        <linearGradient id={`gs-moon-${uid}`} x1="0.1" y1="0" x2="0.9" y2="1">
          <stop offset="0%" stopColor={cream} />
          <stop offset="55%" stopColor={amber} />
          <stop offset="100%" stopColor={rust} />
        </linearGradient>
        <clipPath id={`gs-clip-${uid}`}>
          <rect x="1" y="1" width="62" height="62" rx="12" />
        </clipPath>
        <mask id={`gs-crescent-${uid}`}>
          <rect x="0" y="0" width="64" height="64" fill="#ffffff" />
          <circle cx="43.5" cy="20.2" r="10.2" fill="#000000" />
        </mask>
      </defs>

      {!bare && (
        <g clipPath={`url(#gs-clip-${uid})`}>
          <rect x="1" y="1" width="62" height="62" rx="12" fill={`url(#gs-slab-${uid})`} />
          {/* Solid hazard road bar anchored at bottom */}
          <rect x="0" y="55" width="64" height="9" fill={rust} />
          <rect x="0" y="55" width="64" height="2" fill={amber} opacity="0.7" />
        </g>
      )}
      {!bare && (
        <rect
          x="1.6"
          y="1.6"
          width="60.8"
          height="60.8"
          rx="11.4"
          fill="none"
          stroke={amber}
          strokeOpacity="0.28"
          strokeWidth="1.2"
        />
      )}

      <g transform={bare ? 'translate(32 32) scale(1.16) translate(-32 -32)' : 'translate(0 -1.5)'}>
        {/* Night-shift crescent moon masked cleanly so it works on any surface */}
        <circle cx="36.2" cy="25.6" r="12.6" fill={`url(#gs-moon-${uid})`} mask={`url(#gs-crescent-${uid})`} />
        {/* Tiny distant star/signal glint */}
        <circle cx="46.2" cy="15.8" r="1.8" fill={cream} />

        {/* Heavy staggered highway speed trails */}
        <rect x="11.4" y="34.6" width="24" height="4.2" rx="2.1" fill={amber} />
        <rect x="9.6" y="41.4" width="32" height="4.2" rx="2.1" fill={rust} />
        <rect x="14.2" y="48.2" width="18" height="4.2" rx="2.1" fill={red} />
        {/* Stop-red trailing brake beacon pip */}
        <circle cx="36.8" cy="50.3" r="2.2" fill={red} />
      </g>
    </svg>
  );
}
