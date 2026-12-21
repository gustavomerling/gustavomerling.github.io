import { useId } from 'react';
import type { BespokeMarkProps } from './types';

function safeId(raw: string) {
  return raw.replace(/[^a-zA-Z0-9_-]/g, '');
}

/**
 * Headlines brand mark (news-portal — G1 / Globo analogue).
 * Palette: ['#F5F0E6', '#D6C8AE', '#8C1D18', '#4A0E0E', '#B45309']
 * Brutalist broadcast signal tower topped with a crisp 2-color watching eye between the radio waves.
 */
export function BeaconMark({ size = 68, bare = false, palette, label = 'Headlines' }: BespokeMarkProps) {
  const uid = safeId(useId());
  const paper = palette?.[0] ?? '#F5F0E6';
  const warm = palette?.[1] ?? '#D6C8AE';
  const red = palette?.[2] ?? '#8C1D18';
  const oxblood = palette?.[3] ?? '#4A0E0E';
  const ochre = palette?.[4] ?? '#B45309';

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
        <linearGradient id={`bn-paper-${uid}`} x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0%" stopColor="#FAF7F0" />
          <stop offset="55%" stopColor={paper} />
          <stop offset="100%" stopColor={warm} />
        </linearGradient>
        <linearGradient id={`bn-tower-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={red} />
          <stop offset="55%" stopColor={oxblood} />
          <stop offset="100%" stopColor="#280606" />
        </linearGradient>
      </defs>

      {!bare && (
        <g>
          <rect x="1" y="1" width="62" height="62" rx="0" fill={`url(#bn-paper-${uid})`} stroke={oxblood} strokeOpacity="0.18" strokeWidth="1.2" />
          <rect
            x="5.5"
            y="5.5"
            width="53"
            height="53"
            rx="0"
            fill="none"
            stroke={oxblood}
            strokeOpacity="0.22"
            strokeWidth="1.1"
            strokeDasharray="3 3"
          />
          <g stroke={red} strokeOpacity="0.4" strokeWidth="1.2" strokeLinecap="round">
            <path d="M9.5 13V9.5H13" fill="none" />
            <path d="M51 9.5H54.5V13" fill="none" />
            <path d="M9.5 51V54.5H13" fill="none" />
            <path d="M51 54.5H54.5V51" fill="none" />
          </g>
        </g>
      )}

      <g transform={bare ? 'translate(32 32) scale(1.16) translate(-32 -32)' : 'translate(0 1)'}>
        {/* Outer broadcast signal waves (ochre) */}
        <path
          d="M 16.4 11.4 A 16.8 16.8 0 0 0 16.4 30.8"
          fill="none"
          stroke={ochre}
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        <path
          d="M 47.6 11.4 A 16.8 16.8 0 0 1 47.6 30.8"
          fill="none"
          stroke={ochre}
          strokeWidth="2.8"
          strokeLinecap="round"
        />

        {/* Inner broadcast signal waves (masthead red) */}
        <path
          d="M 21.6 15.2 A 10 10 0 0 0 21.6 27"
          fill="none"
          stroke={red}
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        <path
          d="M 42.4 15.2 A 10 10 0 0 1 42.4 27"
          fill="none"
          stroke={red}
          strokeWidth="2.8"
          strokeLinecap="round"
        />

        {/* Tapered steel-ink broadcast tower truss with negative-space cutouts */}
        <path
          fill={`url(#bn-tower-${uid})`}
          fillRule="evenodd"
          d="M 28.4 27.6 L 35.6 27.6 L 41.6 49.4 L 36.2 49.4 L 34.9 44.2 L 29.1 44.2 L 27.8 49.4 L 22.4 49.4 Z M 30.8 31.4 L 33.2 31.4 L 33.8 34.4 L 30.2 34.4 Z M 29.8 37.8 L 34.2 37.8 L 34.8 40.8 L 29.2 40.8 Z"
        />

        {/* Ground foundation plinth */}
        <rect x="17.4" y="48.8" width="29.2" height="3.8" rx="1.4" fill={oxblood} />

        {/* Crisp 2-color watching eye crowning the tower */}
        <path
          d="M 23 21.2 Q 32 13.8 41 21.2 Q 32 28.6 23 21.2 Z"
          fill={paper}
          stroke={oxblood}
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <circle cx="32" cy="21.2" r="3.8" fill={red} />
        <circle cx="32" cy="21.2" r="1.7" fill={oxblood} />
        <circle cx="30.8" cy="19.9" r="0.9" fill={paper} />
      </g>
    </svg>
  );
}
