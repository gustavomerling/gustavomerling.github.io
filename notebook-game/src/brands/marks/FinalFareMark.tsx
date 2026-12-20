import { useId } from 'react';
import type { BespokeMarkProps } from './types';

function safeId(raw: string) {
  return raw.replace(/[^a-zA-Z0-9_-]/g, '');
}

/**
 * FinalFare brand mark (ride-hailing-alt — 99 analogue).
 * Palette: ['#FFF4D6', '#F6C445', '#E09A12', '#6B3A12', '#1F6F8A']
 * Unmistakable ride-hailing destination pin carrying a slashed zero fare ("Pay up. It is your last.").
 */
export function FinalFareMark({ size = 68, bare = false, palette, label = 'FinalFare' }: BespokeMarkProps) {
  const uid = safeId(useId());
  const cream = palette?.[0] ?? '#FFF4D6';
  const yellow = palette?.[1] ?? '#F6C445';
  const amber = palette?.[2] ?? '#E09A12';
  const brown = palette?.[3] ?? '#6B3A12';
  const teal = palette?.[4] ?? '#1F6F8A';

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
        <linearGradient id={`ff-slab-${uid}`} x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0%" stopColor="#35281A" />
          <stop offset="55%" stopColor="#24190E" />
          <stop offset="100%" stopColor="#120C06" />
        </linearGradient>
        <linearGradient id={`ff-pin-${uid}`} x1="0.15" y1="0" x2="0.85" y2="1">
          <stop offset="0%" stopColor={yellow} />
          <stop offset="58%" stopColor={amber} />
          <stop offset="100%" stopColor={brown} />
        </linearGradient>
        <clipPath id={`ff-clip-${uid}`}>
          <rect x="1" y="1" width="62" height="62" rx="12" />
        </clipPath>
        <mask id={`ff-zero-cut-${uid}`}>
          <rect x="0" y="0" width="64" height="64" fill="#ffffff" />
          {/* Transparent clearance ring around the teal cancellation slash */}
          <line x1="23.2" y1="32.2" x2="40.8" y2="16.2" stroke="#000000" strokeWidth="6" strokeLinecap="round" />
        </mask>
      </defs>

      {!bare && (
        <g clipPath={`url(#ff-clip-${uid})`}>
          <rect x="1" y="1" width="62" height="62" rx="12" fill={`url(#ff-slab-${uid})`} />
          <rect x="0" y="55" width="64" height="9" fill={amber} />
          <rect x="0" y="55" width="64" height="2" fill={yellow} opacity="0.75" />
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
          stroke={yellow}
          strokeOpacity="0.3"
          strokeWidth="1.2"
        />
      )}

      <g transform={bare ? 'translate(32 32) scale(1.14) translate(-32 -29.5)' : 'translate(0 -0.8)'}>
        {/* Subtle ground shadow ellipse where the ride pin lands */}
        <ellipse cx="32" cy="48.8" rx="9.5" ry="2.6" fill={bare ? brown : '#0D0804'} opacity={bare ? 0.25 : 0.72} />
        {/* Tiny dashed taxi lane marker beneath the pin tip */}
        <rect x="16" y="47.8" width="5.5" height="2.2" rx="1.1" fill={amber} opacity="0.7" />
        <rect x="42.5" y="47.8" width="5.5" height="2.2" rx="1.1" fill={amber} opacity="0.7" />

        {/* Ride-hailing destination map pin */}
        <path
          d="M 32 9.2 C 22.8 9.2 15.8 15.8 15.8 24.4 C 15.8 34.4 26.8 43.4 30.8 46.8 A 1.9 1.9 0 0 0 33.2 46.8 C 37.2 43.4 48.2 34.4 48.2 24.4 C 48.2 15.8 41.2 9.2 32 9.2 Z"
          fill={`url(#ff-pin-${uid})`}
        />

        {/* Dark fare display circle inside pin head */}
        <circle cx="32" cy="24.2" r="10.8" fill="#1C130A" />

        {/* Crisp bold ZERO masked cleanly around diagonal teal slash */}
        <g mask={`url(#ff-zero-cut-${uid})`}>
          <rect
            x="27.1"
            y="18.2"
            width="9.8"
            height="12"
            rx="4.9"
            fill="none"
            stroke={cream}
            strokeWidth="3"
          />
        </g>

        {/* Teal cancellation slash */}
        <line
          x1="23.2"
          y1="32.2"
          x2="40.8"
          y2="16.2"
          stroke={teal}
          strokeWidth="3.6"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}
