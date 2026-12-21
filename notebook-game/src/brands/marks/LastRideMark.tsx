import { useId } from 'react';
import type { BespokeMarkProps } from './types';

function safeId(raw: string) {
  return raw.replace(/[^a-zA-Z0-9_-]/g, '');
}

/**
 * Last Ride brand mark (ride-hailing — Uber analogue).
 * Palette: ['#F8E7C4', '#F5B942', '#E36A2C', '#2A241E', '#D7263D']
 * Classic hearse silhouette with roof cross, landau rear window cutout, headlight beam, and red taillight.
 */
export function LastRideMark({ size = 68, bare = false, palette, label = 'Last Ride' }: BespokeMarkProps) {
  const uid = safeId(useId());
  const cream = palette?.[0] ?? '#F8E7C4';
  const amber = palette?.[1] ?? '#F5B942';
  const orange = palette?.[2] ?? '#E36A2C';
  const asphalt = palette?.[3] ?? '#2A241E';
  const red = palette?.[4] ?? '#D7263D';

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
        <linearGradient id={`lr-slab-${uid}`} x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0%" stopColor="#342C24" />
          <stop offset="55%" stopColor={asphalt} />
          <stop offset="100%" stopColor="#14100D" />
        </linearGradient>
        <linearGradient id={`lr-body-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={amber} />
          <stop offset="48%" stopColor={orange} />
          <stop offset="100%" stopColor="#B84918" />
        </linearGradient>
        <clipPath id={`lr-clip-${uid}`}>
          <rect x="1" y="1" width="62" height="62" rx="12" />
        </clipPath>
        <mask id={`lr-wheel-wells-${uid}`}>
          <rect x="0" y="0" width="64" height="64" fill="#ffffff" />
          {/* Transparent cutouts for front & rear windows and wheel arches */}
          <path d="M 15.6 29.2 H 31.6 L 31.6 35.8 H 15.6 Z" fill="#000000" />
          <path d="M 34.8 29.2 H 41.8 L 44.8 35.8 H 34.8 Z" fill="#000000" />
          <circle cx="20" cy="43.8" r="6.4" fill="#000000" />
          <circle cx="44.2" cy="43.8" r="6.4" fill="#000000" />
        </mask>
      </defs>

      {!bare && (
        <g clipPath={`url(#lr-clip-${uid})`}>
          <rect x="1" y="1" width="62" height="62" rx="12" fill={`url(#lr-slab-${uid})`} />
          <rect x="0" y="55" width="64" height="9" fill={orange} />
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

      <g transform={bare ? 'translate(32 32) scale(1.16) translate(-32 -32)' : 'translate(0 -1.8)'}>
        {/* Upright cross mounted solidly on hearse roof */}
        <g fill={bare ? asphalt : cream}>
          <rect x="25.2" y="12.6" width="3.6" height="12.8" rx="1.1" />
          <rect x="21.4" y="16.2" width="11.2" height="3.4" rx="1.1" />
        </g>

        {/* Hearse chassis silhouette with masked windows & wheel wells */}
        <path
          mask={`url(#lr-wheel-wells-${uid})`}
          d="M 10.6 43.8 V 28.4 A 3.4 3.4 0 0 1 14 25 H 41.8 A 3.4 3.4 0 0 1 44.8 27 L 48.8 34.8 L 53.2 35.8 A 2.6 2.6 0 0 1 55.2 38.4 V 43.8 Z"
          fill={`url(#lr-body-${uid})`}
        />

        {/* Headlight glow flare on nose */}
        <rect x="52.2" y="37.4" width="3.4" height="3.2" rx="1.1" fill={cream} />
        {/* Red brake taillight at rear */}
        <rect x="9.6" y="37.4" width="2.8" height="3.6" rx="1" fill={red} />

        {/* Wheels with crisp hub rims */}
        {[20, 44.2].map((cx) => (
          <g key={cx}>
            <circle cx={cx} cy="43.8" r="4.6" fill={bare ? asphalt : cream} />
            <circle cx={cx} cy="43.8" r="2.1" fill={orange} />
          </g>
        ))}

        {/* Landau bar detail line on rear window */}
        <line x1="17.8" y1="30.6" x2="29.4" y2="34.4" stroke={cream} strokeWidth="1.2" strokeLinecap="round" opacity="0.55" />
      </g>
    </svg>
  );
}
