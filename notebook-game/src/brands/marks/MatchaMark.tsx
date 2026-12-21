import { useId } from 'react';
import type { BespokeMarkProps } from './types';

function safeId(raw: string) {
  return raw.replace(/[^a-zA-Z0-9_-]/g, '');
}

/**
 * Singles brand mark (dating — generic dating app analogue).
 * Palette: ['#FCE7F3', '#F9A8D4', '#EC4899', '#9D174D', '#84CC16']
 */
export function MatchaMark({ size = 68, bare = false, palette, label = 'Singles' }: BespokeMarkProps) {
  const uid = safeId(useId());
  const light = palette?.[1] ?? '#F9A8D4';
  const core = palette?.[2] ?? '#EC4899';
  const deep = palette?.[3] ?? '#9D174D';
  const leaf = palette?.[4] ?? '#84CC16';

  return (
    <svg width={size} height={size} viewBox="0 0 64 64" role="img" aria-label={`${label} mark`} style={{ display: 'block', flexShrink: 0 }}>
      <defs>
        <linearGradient id={`mt-disc-${uid}`} x1="0.15" y1="0" x2="0.85" y2="1">
          <stop offset="0%" stopColor={light} />
          <stop offset="50%" stopColor={core} />
          <stop offset="100%" stopColor={deep} />
        </linearGradient>
        <linearGradient id={`mt-shine-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.48" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
      </defs>

      {!bare && (
        <g>
          <circle cx="32" cy="32" r="30.5" fill={`url(#mt-disc-${uid})`} />
          <circle cx="32" cy="32" r="27" fill="none" stroke="#ffffff" strokeOpacity="0.28" strokeWidth="1.2" />
          <ellipse cx="32" cy="17.5" rx="18" ry="9" fill={`url(#mt-shine-${uid})`} />
        </g>
      )}

      {/* Full bbox y=12.2..49.4 (center 30.8) -> shift +0.6px down for clean optical center */}
      <g transform={bare ? 'translate(32 32) scale(1.16) translate(-32 -30.8)' : 'translate(0 0.6)'}>
        {/* Singles leaf sprouting playfully from the top cleft */}
        <path d="M 32.8 22.8 C 33.4 15 39.2 11.4 45.2 12.2 C 45 18.2 40.4 23 32.8 22.8 Z" fill={leaf} />
        {/* Plump heart */}
        <path
          d="M 32 49.4 C 19.6 41.2 14.5 33.8 14.5 27.6 C 14.5 22.4 18.6 18.4 23.6 18.4 C 27.2 18.4 30.2 20.4 32 23.4 C 33.8 20.4 36.8 18.4 40.4 18.4 C 45.4 18.4 49.5 22.4 49.5 27.6 C 49.5 33.8 44.4 41.2 32 49.4 Z"
          fill={bare ? core : '#ffffff'}
          fillOpacity="0.96"
        />
        {/* Inner leaf vein accent curve */}
        <path
          d="M 22.4 24.4 C 20.2 25.8 19.6 28.4 20.4 30.6"
          fill="none"
          stroke={bare ? '#ffffff' : light}
          strokeWidth="2.2"
          strokeLinecap="round"
          opacity="0.7"
        />
      </g>
    </svg>
  );
}
