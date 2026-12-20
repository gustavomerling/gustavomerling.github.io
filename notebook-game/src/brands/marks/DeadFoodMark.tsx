import { useId } from 'react';
import type { BespokeMarkProps } from './types';

function safeId(raw: string) {
  return raw.replace(/[^a-zA-Z0-9_-]/g, '');
}

/**
 * DeadFood brand mark (food-delivery — iFood analogue).
 * Palette: ['#FDE8C8', '#F0A05A', '#C5362B', '#6E1414', '#E2C56A']
 * Chunky fast-food burger with sesame bun, melted cheese edge, and a grinning skull carved into the patty.
 */
export function DeadFoodMark({ size = 68, bare = false, palette, label = 'DeadFood' }: BespokeMarkProps) {
  const uid = safeId(useId());
  const cream = palette?.[0] ?? '#FDE8C8';
  const bun = palette?.[1] ?? '#F0A05A';
  const red = palette?.[2] ?? '#C5362B';
  const maroon = palette?.[3] ?? '#6E1414';
  const cheese = palette?.[4] ?? '#E2C56A';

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
        <linearGradient id={`df-slab-${uid}`} x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0%" stopColor="#381816" />
          <stop offset="55%" stopColor="#220F0E" />
          <stop offset="100%" stopColor="#120707" />
        </linearGradient>
        <linearGradient id={`df-bun-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F5B87A" />
          <stop offset="55%" stopColor={bun} />
          <stop offset="100%" stopColor="#C97232" />
        </linearGradient>
        <linearGradient id={`df-patty-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={red} />
          <stop offset="100%" stopColor={maroon} />
        </linearGradient>
        <clipPath id={`df-clip-${uid}`}>
          <rect x="1" y="1" width="62" height="62" rx="12" />
        </clipPath>
        <mask id={`df-skull-${uid}`}>
          <rect x="0" y="0" width="64" height="64" fill="#ffffff" />
          {/* Two deep skull eye sockets carved right out of the burger patty */}
          <circle cx="24.2" cy="34.8" r="3.4" fill="#000000" />
          <circle cx="39.8" cy="34.8" r="3.4" fill="#000000" />
          {/* Inverted triangular nasal cavity */}
          <path d="M 32 35.8 L 34.4 39.2 L 29.6 39.2 Z" fill="#000000" />
          {/* Three crisp vertical teeth gaps */}
          <rect x="26.4" y="40.6" width="2.1" height="3.6" rx="0.7" fill="#000000" />
          <rect x="30.95" y="40.6" width="2.1" height="3.6" rx="0.7" fill="#000000" />
          <rect x="35.5" y="40.6" width="2.1" height="3.6" rx="0.7" fill="#000000" />
        </mask>
      </defs>

      {!bare && (
        <g clipPath={`url(#df-clip-${uid})`}>
          <rect x="1" y="1" width="62" height="62" rx="12" fill={`url(#df-slab-${uid})`} />
          <rect x="0" y="55" width="64" height="9" fill={red} />
          <rect x="0" y="55" width="64" height="2" fill={bun} opacity="0.65" />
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
          stroke={bun}
          strokeOpacity="0.28"
          strokeWidth="1.2"
        />
      )}

      <g transform={bare ? 'translate(32 32) scale(1.16) translate(-32 -32)' : 'translate(0 -2.2)'}>
        {/* Domed top sesame bun */}
        <path
          d="M 12.6 25.4 C 12.6 15.8 21.2 11.4 32 11.4 C 42.8 11.4 51.4 15.8 51.4 25.4 Z"
          fill={`url(#df-bun-${uid})`}
        />
        {/* Five sesame seeds */}
        <ellipse cx="22.8" cy="18.6" rx="1.7" ry="1.05" fill={cream} transform="rotate(-18 22.8 18.6)" />
        <ellipse cx="32" cy="16.2" rx="1.8" ry="1.05" fill={cream} />
        <ellipse cx="41.2" cy="18.6" rx="1.7" ry="1.05" fill={cream} transform="rotate(18 41.2 18.6)" />
        <ellipse cx="27.4" cy="21.8" rx="1.5" ry="0.95" fill={cream} transform="rotate(-8 27.4 21.8)" />
        <ellipse cx="36.6" cy="21.8" rx="1.5" ry="0.95" fill={cream} transform="rotate(8 36.6 21.8)" />

        {/* Subtle melted cheese ribbon above the skull patty */}
        <path
          d="M 11.2 26.8 H 52.8 V 29.2 L 45.2 29.2 L 42.4 31.6 L 39.2 29.2 H 21.4 L 18.6 31.2 L 15.8 29.2 H 11.2 Z"
          fill={cheese}
        />

        {/* Thick burger patty with carved smiling skull mask */}
        <rect
          x="10.4"
          y="29.6"
          width="43.2"
          height="14.2"
          rx="4.6"
          fill={`url(#df-patty-${uid})`}
          mask={`url(#df-skull-${uid})`}
        />

        {/* Rounded bottom bun */}
        <path
          d="M 12.6 45.2 H 51.4 V 46.8 A 6 6 0 0 1 45.4 52.8 H 18.6 A 6 6 0 0 1 12.6 46.8 Z"
          fill={`url(#df-bun-${uid})`}
        />
      </g>
    </svg>
  );
}
