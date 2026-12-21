import { useId } from 'react';
import type { BespokeMarkProps } from './types';

function safeId(raw: string) {
  return raw.replace(/[^a-zA-Z0-9_-]/g, '');
}

/**
 * Exposure brand mark (photo-social — Instagram analogue).
 * Palette: ['#FAE8FF', '#E879F9', '#D946EF', '#86198F', '#FBBF24']
 */
export function PictaMark({ size = 68, bare = false, palette, label = 'Exposure' }: BespokeMarkProps) {
  const uid = safeId(useId());
  const light = palette?.[1] ?? '#E879F9';
  const core = palette?.[2] ?? '#D946EF';
  const deep = palette?.[3] ?? '#86198F';
  const gold = palette?.[4] ?? '#FBBF24';

  return (
    <svg width={size} height={size} viewBox="0 0 64 64" role="img" aria-label={`${label} mark`} style={{ display: 'block', flexShrink: 0 }}>
      <defs>
        <linearGradient id={`pc-disc-${uid}`} x1="0.1" y1="0" x2="0.9" y2="1">
          <stop offset="0%" stopColor={gold} />
          <stop offset="44%" stopColor={core} />
          <stop offset="100%" stopColor={deep} />
        </linearGradient>
        <linearGradient id={`pc-shine-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`pc-ring-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={gold} />
          <stop offset="52%" stopColor={light} />
          <stop offset="100%" stopColor={core} />
        </linearGradient>
      </defs>

      {!bare && (
        <g>
          <circle cx="32" cy="32" r="30.5" fill={`url(#pc-disc-${uid})`} />
          <circle cx="32" cy="32" r="27" fill="none" stroke="#ffffff" strokeOpacity="0.28" strokeWidth="1.2" />
          <ellipse cx="32" cy="17.5" rx="18" ry="9" fill={`url(#pc-shine-${uid})`} />
        </g>
      )}

      <g transform={bare ? 'translate(32 32) scale(1.16) translate(-32 -32)' : undefined}>
        {/* Rounded camera outline */}
        <rect
          x="15.5"
          y="15.5"
          width="33"
          height="33"
          rx="9.5"
          fill="none"
          stroke={bare ? deep : '#ffffff'}
          strokeWidth="3.6"
        />
        {/* Rainbow gradient lens aperture ring */}
        <circle cx="32" cy="32" r="8.2" fill="none" stroke={`url(#pc-ring-${uid})`} strokeWidth="3.6" />
        <circle cx="32" cy="32" r="4.2" fill={bare ? core : '#ffffff'} fillOpacity="0.92" />
        {/* Flash dot */}
        <circle cx="41.4" cy="22.6" r="2.1" fill={gold} />
      </g>
    </svg>
  );
}
