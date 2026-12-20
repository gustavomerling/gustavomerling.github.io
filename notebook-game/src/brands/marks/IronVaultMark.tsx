import { useId } from 'react';
import type { BespokeMarkProps } from './types';

function safeId(raw: string) {
  return raw.replace(/[^a-zA-Z0-9_-]/g, '');
}

/**
 * Iron Vault monopoly emblem (finance).
 * House palette: ['#F6EBD3', '#E2C58A', '#B8893E', '#17233F', '#1E6B4A']
 * Armored vault door with a 3-spoke brass wheel, forged left hinges,
 * central keyhole boss, and a recessed ledger-green status jewel.
 */
export function IronVaultMark({ size = 72, bare = false, palette, label = 'Iron Vault' }: BespokeMarkProps) {
  const uid = safeId(useId());
  const tint = palette?.[0] ?? '#F6EBD3';
  const light = palette?.[1] ?? '#E2C58A';
  const core = palette?.[2] ?? '#B8893E';
  const deep = palette?.[3] ?? '#17233F';
  const accent = palette?.[4] ?? '#1E6B4A';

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
        <linearGradient id={`iv-plate-${uid}`} x1="0" y1="0" x2="0.45" y2="1">
          <stop offset="0%" stopColor="#24355C" />
          <stop offset="48%" stopColor={deep} />
          <stop offset="100%" stopColor="#0C1426" />
        </linearGradient>
        <linearGradient id={`iv-brass-${uid}`} x1="0.1" y1="0" x2="0.9" y2="1">
          <stop offset="0%" stopColor={tint} />
          <stop offset="28%" stopColor={light} />
          <stop offset="68%" stopColor={core} />
          <stop offset="100%" stopColor="#7A5620" />
        </linearGradient>
        <linearGradient id={`iv-brass-soft-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={light} />
          <stop offset="100%" stopColor={core} />
        </linearGradient>
        <radialGradient id={`iv-dish-${uid}`} cx="38%" cy="32%" r="72%">
          <stop offset="0%" stopColor="#22345A" />
          <stop offset="62%" stopColor="#121C33" />
          <stop offset="100%" stopColor="#0A101E" />
        </radialGradient>
        <linearGradient id={`iv-green-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2FA070" />
          <stop offset="100%" stopColor={accent} />
        </linearGradient>
      </defs>

      {!bare && (
        <g>
          {/* Heavy chamfered steel-navy plate */}
          <rect x="1" y="1" width="62" height="62" rx="12" fill={`url(#iv-plate-${uid})`} />
          <rect
            x="1.75"
            y="1.75"
            width="60.5"
            height="60.5"
            rx="11.25"
            fill="none"
            stroke={`url(#iv-brass-soft-${uid})`}
            strokeOpacity="0.65"
            strokeWidth="1.2"
          />
          {/* Engraved inner frame */}
          <rect
            x="5.2"
            y="5.2"
            width="53.6"
            height="53.6"
            rx="8.2"
            fill="none"
            stroke={light}
            strokeOpacity="0.24"
            strokeWidth="1"
          />

          {/* 4 corner machined brass rivets */}
          {[
            [10.2, 10.2],
            [53.8, 10.2],
            [10.2, 53.8],
            [53.8, 53.8],
          ].map(([cx, cy], i) => (
            <g key={i}>
              <circle cx={cx} cy={cy} r="2.1" fill="#0B1222" />
              <circle cx={cx} cy={cy} r="1.55" fill={`url(#iv-brass-${uid})`} />
              <circle cx={cx - 0.45} cy={cy - 0.45} r="0.45" fill={tint} opacity="0.8" />
            </g>
          ))}

          {/* Ledger-green indicator jewel recessed in top rail */}
          <rect x="27" y="7.1" width="10" height="3.2" rx="1.6" fill="#090F1C" stroke={core} strokeWidth="0.6" strokeOpacity="0.5" />
          <rect x="28.1" y="8" width="7.8" height="1.4" rx="0.7" fill={`url(#iv-green-${uid})`} />
        </g>
      )}

      {/* Vault door body (slightly scaled up when bare) */}
      <g transform={bare ? 'translate(32 32) scale(1.18) translate(-32 -32)' : 'translate(0 1.2)'}>
        {/* Outer shadow ring for armored depth */}
        {!bare && <circle cx="32" cy="33.4" r="19.6" fill="#070C17" opacity="0.65" />}

        {/* Right-side recessed locking bolts (locked into casing) */}
        <g fill={`url(#iv-brass-${uid})`}>
          <rect x="48.2" y="25.2" width="4.4" height="3.4" rx="1" />
          <rect x="48.2" y="35.4" width="4.4" height="3.4" rx="1" />
        </g>

        {/* Left-side forged heavy hinges */}
        <g>
          <rect x="10.4" y="21.4" width="5.2" height="6.8" rx="1.4" fill={`url(#iv-brass-${uid})`} />
          <rect x="10.4" y="35.8" width="5.2" height="6.8" rx="1.4" fill={`url(#iv-brass-${uid})`} />
          <line x1="12.2" y1="22.4" x2="12.2" y2="27.2" stroke="#0C1426" strokeOpacity="0.45" strokeWidth="1" />
          <line x1="12.2" y1="36.8" x2="12.2" y2="41.6" stroke="#0C1426" strokeOpacity="0.45" strokeWidth="1" />
        </g>

        {/* Main armored brass door bezel */}
        <circle cx="32" cy="32" r="18.6" fill={`url(#iv-brass-${uid})`} />
        {/* Dark machined dish */}
        <circle cx="32" cy="32" r="15.1" fill={`url(#iv-dish-${uid})`} stroke="#080E1A" strokeWidth="0.9" />

        {/* Subtle circular dial tick ring */}
        <circle
          cx="32"
          cy="32"
          r="13.4"
          fill="none"
          stroke={light}
          strokeOpacity="0.28"
          strokeWidth="1"
          strokeDasharray="1.4 3.87"
        />

        {/* 3-spoke vault locking wheel */}
        <g>
          {/* Spoke arms at 120° intervals (0°, 120°, 240°) */}
          {[0, 120, 240].map((angle) => (
            <g key={angle} transform={`rotate(${angle} 32 32)`}>
              {/* Subtle drop shadow behind spoke */}
              <path
                d="M 29.8 32 L 30.6 19.6 L 33.4 19.6 L 34.2 32 Z"
                fill="#070B14"
                opacity="0.5"
                transform="translate(0.5 0.9)"
              />
              {/* Tapered sculpted brass spoke */}
              <path
                d="M 29.6 32 L 30.5 19.6 L 33.5 19.6 L 34.4 32 Z"
                fill={`url(#iv-brass-${uid})`}
              />
              {/* Outer spoke cap lug on wheel rim */}
              <rect x="29.9" y="18.4" width="4.2" height="2.4" rx="1.1" fill={tint} opacity="0.92" />
            </g>
          ))}

          {/* Wheel outer ring */}
          <circle cx="32" cy="32" r="10.4" fill="none" stroke="#070B14" strokeOpacity="0.45" strokeWidth="3.4" />
          <circle cx="32" cy="32" r="10.4" fill="none" stroke={`url(#iv-brass-${uid})`} strokeWidth="2.8" />
          <circle cx="32" cy="32" r="10.4" fill="none" stroke={tint} strokeOpacity="0.32" strokeWidth="0.7" />
        </g>

        {/* Central locking hub boss with punched transparent keyhole */}
        <circle cx="32" cy="32.6" r="5.6" fill="#070C17" opacity={bare ? 0.18 : 0.55} />
        <path
          fill={`url(#iv-brass-${uid})`}
          fillRule="evenodd"
          d="M 32 26.5 A 5.5 5.5 0 1 0 32.01 26.5 Z M 30.95 31.85 A 1.72 1.72 0 1 1 33.05 31.85 L 33.55 35.15 L 30.45 35.15 Z"
        />
        <circle cx="32" cy="32" r="4.3" fill="none" stroke="#0C1426" strokeOpacity="0.28" strokeWidth="0.75" />
      </g>
    </svg>
  );
}
