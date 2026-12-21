import { useId } from 'react';
import type { BespokeMarkProps } from './types';

function safeId(raw: string) {
  return raw.replace(/[^a-zA-Z0-9_-]/g, '');
}

/**
 * Careers brand mark (professional — LinkedIn analogue).
 * Palette: ['#DBEAFE', '#60A5FA', '#1D4ED8', '#1E3A8A', '#14B8A6']
 */
export function WorknetMark({ size = 68, bare = false, palette, label = 'Careers' }: BespokeMarkProps) {
  const uid = safeId(useId());
  const light = palette?.[1] ?? '#60A5FA';
  const core = palette?.[2] ?? '#1D4ED8';
  const deep = palette?.[3] ?? '#1E3A8A';
  const teal = palette?.[4] ?? '#14B8A6';

  return (
    <svg width={size} height={size} viewBox="0 0 64 64" role="img" aria-label={`${label} mark`} style={{ display: 'block', flexShrink: 0 }}>
      <defs>
        <linearGradient id={`wn-disc-${uid}`} x1="0.15" y1="0" x2="0.85" y2="1">
          <stop offset="0%" stopColor={light} />
          <stop offset="50%" stopColor={core} />
          <stop offset="100%" stopColor={deep} />
        </linearGradient>
        <linearGradient id={`wn-shine-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
      </defs>

      {!bare && (
        <g>
          <circle cx="32" cy="32" r="30.5" fill={`url(#wn-disc-${uid})`} />
          <circle cx="32" cy="32" r="27" fill="none" stroke="#ffffff" strokeOpacity="0.28" strokeWidth="1.2" />
          <ellipse cx="32" cy="17.5" rx="18" ry="9" fill={`url(#wn-shine-${uid})`} />
        </g>
      )}

      {/* Top node y=12.8, bottom nodes y=47 -> center 29.9 -> shift +2.1px down to exact 32.0 */}
      <g transform={bare ? 'translate(32 32) scale(1.16) translate(-32 -29.9)' : 'translate(0 2.1)'}>
        {/* Connection beams */}
        <g stroke={bare ? deep : '#ffffff'} strokeWidth="3.2" strokeLinecap="round" opacity="0.88">
          <line x1="32" y1="33" x2="32" y2="18.2" />
          <line x1="32" y1="33" x2="18.5" y2="41.8" />
          <line x1="32" y1="33" x2="45.5" y2="41.8" />
          <line x1="18.5" y1="41.8" x2="45.5" y2="41.8" strokeOpacity="0.42" strokeWidth="2.2" />
        </g>
        {/* Outer nodes */}
        <circle cx="32" cy="17.6" r="4.8" fill={bare ? core : '#ffffff'} />
        <circle cx="18.2" cy="42.2" r="4.8" fill={bare ? core : '#ffffff'} />
        <circle cx="45.8" cy="42.2" r="4.8" fill={bare ? core : '#ffffff'} />
        {/* Highlighted central hub node */}
        <circle cx="32" cy="33" r="6.6" fill={bare ? deep : '#ffffff'} />
        <circle cx="32" cy="33" r="3.4" fill={teal} />
      </g>
    </svg>
  );
}
