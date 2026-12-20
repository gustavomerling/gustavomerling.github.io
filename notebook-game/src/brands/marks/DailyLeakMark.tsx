import { useId } from 'react';
import type { BespokeMarkProps } from './types';

function safeId(raw: string) {
  return raw.replace(/[^a-zA-Z0-9_-]/g, '');
}

/**
 * Daily Leak monopoly emblem (media).
 * House palette: ['#F3EBDD', '#D8CBB6', '#8E1E1A', '#261612', '#C4842A']
 * Sculpted crimson ink leak with redacted newspaper print lines on aged newsprint.
 */
export function DailyLeakMark({ size = 72, bare = false, palette, label = 'Daily Leak' }: BespokeMarkProps) {
  const uid = safeId(useId());
  const paper = palette?.[0] ?? '#F3EBDD';
  const warm = palette?.[1] ?? '#D8CBB6';
  const red = palette?.[2] ?? '#8E1E1A';
  const ink = palette?.[3] ?? '#261612';
  const ochre = palette?.[4] ?? '#C4842A';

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
        <linearGradient id={`dl-paper-${uid}`} x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0%" stopColor="#FAF5EB" />
          <stop offset="55%" stopColor={paper} />
          <stop offset="100%" stopColor={warm} />
        </linearGradient>
        <linearGradient id={`dl-red-${uid}`} x1="0.15" y1="0" x2="0.85" y2="1">
          <stop offset="0%" stopColor="#B32B24" />
          <stop offset="55%" stopColor={red} />
          <stop offset="100%" stopColor="#58110E" />
        </linearGradient>
        <mask id={`dl-lines-${uid}`}>
          <rect x="0" y="0" width="64" height="64" fill="#ffffff" />
          {/* Three crisp redacted newsprint bars carved right out of the ink drop */}
          <rect x="21" y="33.2" width="18" height="2.4" rx="1.2" fill="#000000" />
          <rect x="21" y="38.2" width="14" height="2.4" rx="1.2" fill="#000000" />
          <rect x="21" y="43.2" width="9.5" height="2.4" rx="1.2" fill="#000000" />
        </mask>
      </defs>

      {!bare && (
        <g>
          {/* Aged newsprint seal plate */}
          <rect x="1" y="1" width="62" height="62" rx="12" fill={`url(#dl-paper-${uid})`} stroke={ink} strokeOpacity="0.2" strokeWidth="1.2" />
          {/* Subtle press grain horizontal lines */}
          <g stroke={ink} strokeOpacity="0.045" strokeWidth="1">
            <line x1="6" y1="18" x2="58" y2="18" />
            <line x1="6" y1="32" x2="58" y2="32" />
            <line x1="6" y1="46" x2="58" y2="46" />
          </g>
          {/* Editorial dashed registration border */}
          <rect
            x="5.5"
            y="5.5"
            width="53"
            height="53"
            rx="8.2"
            fill="none"
            stroke={ink}
            strokeOpacity="0.24"
            strokeWidth="1.1"
            strokeDasharray="3 3"
          />
          {/* Corner press registration ticks */}
          <g stroke={red} strokeOpacity="0.45" strokeWidth="1.2" strokeLinecap="round">
            <path d="M9.5 13V9.5H13" fill="none" />
            <path d="M51 9.5H54.5V13" fill="none" />
            <path d="M9.5 51V54.5H13" fill="none" />
            <path d="M51 54.5H54.5V51" fill="none" />
          </g>
        </g>
      )}

      <g transform={bare ? 'translate(32 32) scale(1.16) translate(-32 -32)' : undefined}>
        {/* Main crimson ink leak drop with carved redacted lines */}
        <g mask={`url(#dl-lines-${uid})`}>
          <path
            d="M 30.2 10.6 C 36.8 20.4 45.2 28.4 45.2 37.8 C 45.2 46.2 38.5 52.8 30.2 52.8 C 21.9 52.8 15.2 46.2 15.2 37.8 C 15.2 28.4 23.6 20.4 30.2 10.6 Z"
            fill={`url(#dl-red-${uid})`}
          />
        </g>

        {/* Glossy liquid highlight arc on upper-left shoulder */}
        <path
          d="M 22.8 31.6 C 23.4 27.6 25.8 23.4 28.2 19.6"
          fill="none"
          stroke={paper}
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.38"
        />

        {/* Secondary spilled ink splash droplet */}
        <circle cx="47.4" cy="45.2" r="4.1" fill={`url(#dl-red-${uid})`} />
        <circle cx="46.2" cy="44" r="1.1" fill={paper} opacity="0.35" />

        {/* Small ochre press blot ("The ochre never quite wipes off") */}
        <circle cx="45.6" cy="22.8" r="2.6" fill={ochre} />
        <circle cx="49.2" cy="18.2" r="1.1" fill={ochre} opacity="0.7" />
      </g>
    </svg>
  );
}
