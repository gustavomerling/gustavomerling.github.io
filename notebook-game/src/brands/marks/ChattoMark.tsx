import { useId } from 'react';
import type { BespokeMarkProps } from './types';

function safeId(raw: string) {
  return raw.replace(/[^a-zA-Z0-9_-]/g, '');
}

/**
 * Chatto brand mark (messaging — WhatsApp analogue).
 * Palette: ['#DCFCE7', '#4ADE80', '#22C55E', '#15803D', '#A3E635']
 */
export function ChattoMark({ size = 68, bare = false, palette, label = 'Chatto' }: BespokeMarkProps) {
  const uid = safeId(useId());
  const light = palette?.[1] ?? '#4ADE80';
  const core = palette?.[2] ?? '#22C55E';
  const deep = palette?.[3] ?? '#15803D';
  const lime = palette?.[4] ?? '#A3E635';

  return (
    <svg width={size} height={size} viewBox="0 0 64 64" role="img" aria-label={`${label} mark`} style={{ display: 'block', flexShrink: 0 }}>
      <defs>
        <linearGradient id={`ch-disc-${uid}`} x1="0.15" y1="0" x2="0.85" y2="1">
          <stop offset="0%" stopColor={light} />
          <stop offset="52%" stopColor={core} />
          <stop offset="100%" stopColor={deep} />
        </linearGradient>
        <linearGradient id={`ch-shine-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.48" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
        <mask id={`ch-dots-${uid}`}>
          <rect x="0" y="0" width="64" height="64" fill="#ffffff" />
          <circle cx="23.4" cy="29.6" r="2.5" fill="#000000" />
          <circle cx="32" cy="29.6" r="2.5" fill="#000000" />
          <circle cx="40.6" cy="29.6" r="2.5" fill="#000000" fillOpacity="0.42" />
        </mask>
      </defs>

      {!bare && (
        <g>
          <circle cx="32" cy="32" r="30.5" fill={`url(#ch-disc-${uid})`} />
          <circle cx="32" cy="32" r="27" fill="none" stroke="#ffffff" strokeOpacity="0.28" strokeWidth="1.2" />
          <ellipse cx="32" cy="17.5" rx="18" ry="9" fill={`url(#ch-shine-${uid})`} />
        </g>
      )}

      {/* Full visual height: y=17..47.4 -> exact center 32.2 */}
      <g transform={bare ? 'translate(32 32) scale(1.14) translate(-32 -32)' : 'translate(0 -0.2)'}>
        <path
          mask={`url(#ch-dots-${uid})`}
          d="M 20.6 17 H 43.4 A 6.6 6.6 0 0 1 50 23.6 V 35.6 A 6.6 6.6 0 0 1 43.4 42.2 H 28.4 L 18.8 47.4 V 42.2 A 6.4 6.4 0 0 1 14 35.6 V 23.6 A 6.6 6.6 0 0 1 20.6 17 Z"
          fill={bare ? core : '#ffffff'}
          fillOpacity="0.96"
        />
        {/* Subtle lime typing glint dot */}
        <circle cx="40.6" cy="29.6" r="1.4" fill={lime} />
      </g>
    </svg>
  );
}
