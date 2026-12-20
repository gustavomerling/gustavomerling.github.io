import { useId } from 'react';
import type { BespokeMarkProps } from './types';

function safeId(raw: string) {
  return raw.replace(/[^a-zA-Z0-9_-]/g, '');
}

/**
 * Swipex brand mark (card-network — Visa / Mastercard analogue).
 * Palette: ['#E0E7FF', '#A5B4FC', '#4F46E5', '#312E81', '#C9A227']
 * Layered payment card stack sliced cleanly by a kinetic swipe chevron arrow,
 * with a brushed gold EMV contact chip and magnetic stripe.
 */
export function SwipexMark({ size = 68, bare = false, palette, label = 'Swipex' }: BespokeMarkProps) {
  const uid = safeId(useId());
  const tint = palette?.[0] ?? '#E0E7FF';
  const soft = palette?.[1] ?? '#A5B4FC';
  const core = palette?.[2] ?? '#4F46E5';
  const deep = palette?.[3] ?? '#312E81';
  const gold = palette?.[4] ?? '#C9A227';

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
        <linearGradient id={`sx-plate-${uid}`} x1="0" y1="0" x2="0.45" y2="1">
          <stop offset="0%" stopColor="#262266" />
          <stop offset="52%" stopColor="#16143E" />
          <stop offset="100%" stopColor="#0D0C28" />
        </linearGradient>
        <linearGradient id={`sx-card-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={core} />
          <stop offset="58%" stopColor={deep} />
          <stop offset="100%" stopColor="#1F1C57" />
        </linearGradient>
        <linearGradient id={`sx-back-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={soft} stopOpacity="0.95" />
          <stop offset="100%" stopColor={core} />
        </linearGradient>
        <linearGradient id={`sx-gold-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F5E6C8" />
          <stop offset="40%" stopColor={gold} />
          <stop offset="100%" stopColor="#9A7414" />
        </linearGradient>
        <linearGradient id={`sx-arrow-${uid}`} x1="0" y1="0.2" x2="1" y2="0.8">
          <stop offset="0%" stopColor="#F5E6C8" />
          <stop offset="48%" stopColor={gold} />
          <stop offset="100%" stopColor="#B88918" />
        </linearGradient>
        <clipPath id={`sx-card-clip-${uid}`}>
          <rect x="9.5" y="21.5" width="36.5" height="23.5" rx="3.8" />
        </clipPath>
        <mask id={`sx-cut-${uid}`}>
          <rect x="0" y="0" width="64" height="64" fill="#ffffff" />
          <path
            d="M 30.2 36.5 H 49.4 M 44.2 29.5 L 52.8 36.5 L 44.2 43.5"
            fill="none"
            stroke="#000000"
            strokeWidth="7.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </mask>
      </defs>

      {!bare && (
        <g>
          {/* Iron Vault family chamfered dark plate */}
          <rect x="1" y="1" width="62" height="62" rx="12" fill={`url(#sx-plate-${uid})`} />
          <rect
            x="1.75"
            y="1.75"
            width="60.5"
            height="60.5"
            rx="11.25"
            fill="none"
            stroke={soft}
            strokeOpacity="0.45"
            strokeWidth="1.2"
          />
          <rect
            x="5.2"
            y="5.2"
            width="53.6"
            height="53.6"
            rx="8.2"
            fill="none"
            stroke={gold}
            strokeOpacity="0.22"
            strokeWidth="1"
          />
          {/* Subtle corner registration dots matching Iron Vault family */}
          {[
            [10.2, 10.2],
            [53.8, 10.2],
            [10.2, 53.8],
            [53.8, 53.8],
          ].map(([cx, cy], i) => (
            <circle key={i} cx={cx} cy={cy} r="1.25" fill={gold} opacity="0.55" />
          ))}
        </g>
      )}

      <g transform={bare ? 'translate(32 32) scale(1.16) translate(-32 -32)' : 'translate(0 0.5)'}>
        {/* True-transparent masked card stack so the swipe arrow slices cleanly across any background */}
        <g mask={`url(#sx-cut-${uid})`}>
          {/* Fanned back card peeking from behind */}
          <g transform="rotate(-8 28 32)">
            <rect
              x="12.5"
              y="16.8"
              width="34.5"
              height="21.5"
              rx="3.6"
              fill={bare ? soft : `url(#sx-back-${uid})`}
              opacity={bare ? 0.85 : 0.72}
            />
            {!bare && (
              <rect
                x="12.5"
                y="16.8"
                width="34.5"
                height="21.5"
                rx="3.6"
                fill="none"
                stroke={tint}
                strokeOpacity="0.4"
                strokeWidth="0.9"
              />
            )}
          </g>

          {/* Drop shadow behind front card */}
          {!bare && <rect x="9.5" y="23.2" width="36.5" height="23.5" rx="3.8" fill="#08071C" opacity="0.62" />}

          {/* Front card body */}
          <g clipPath={`url(#sx-card-clip-${uid})`}>
            <rect x="9.5" y="21.5" width="36.5" height="23.5" rx="3.8" fill={`url(#sx-card-${uid})`} />
            {/* Glossy diagonal sheen */}
            <path d="M 9.5 21.5 L 34 21.5 L 22 45 L 9.5 45 Z" fill={soft} opacity="0.14" />
            {/* Magnetic dark stripe */}
            <rect x="9.5" y="26.2" width="36.5" height="3.8" fill={bare ? '#1A174D' : '#100E33'} />
          </g>
          {/* Crisp top-left edge bevel on front card */}
          <rect
            x="9.95"
            y="21.95"
            width="35.6"
            height="22.6"
            rx="3.4"
            fill="none"
            stroke={bare ? deep : soft}
            strokeOpacity={bare ? 0.35 : 0.52}
            strokeWidth="0.9"
          />

          {/* Brushed gold EMV contact chip */}
          <g>
            <rect x="14.5" y="33.4" width="8.4" height="6.2" rx="1.2" fill={`url(#sx-gold-${uid})`} />
            <line x1="14.9" y1="36.5" x2="22.5" y2="36.5" stroke="#6E510E" strokeWidth="0.65" strokeOpacity="0.65" />
            <line x1="18.7" y1="33.8" x2="18.7" y2="39.2" stroke="#6E510E" strokeWidth="0.65" strokeOpacity="0.65" />
          </g>

          {/* Subtle NFC motion arc indicator */}
          <path
            d="M 27.6 33.4 A 4.2 4.2 0 0 1 27.6 39.6"
            fill="none"
            stroke={soft}
            strokeWidth="1.2"
            strokeLinecap="round"
            opacity="0.7"
          />
        </g>

        {/* Hero kinetic swipe arrow */}
        <path
          d="M 30.5 34.5 L 47.6 34.5 L 47.6 38.5 L 30.5 38.5 L 32.2 36.5 Z"
          fill={bare ? deep : `url(#sx-arrow-${uid})`}
        />
        <path
          d="M 44.4 29.6 L 52.9 36.5 L 44.4 43.4"
          fill="none"
          stroke={bare ? deep : `url(#sx-arrow-${uid})`}
          strokeWidth="3.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Bright specular glint along arrowhead */}
        {!bare && (
          <path
            d="M 45.2 30.4 L 51.9 36.1"
            fill="none"
            stroke="#FFF7E2"
            strokeWidth="0.9"
            strokeLinecap="round"
            opacity="0.65"
          />
        )}
      </g>
    </svg>
  );
}
