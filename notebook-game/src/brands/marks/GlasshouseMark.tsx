import { useId } from 'react';
import type { BespokeMarkProps } from './types';

function safeId(raw: string) {
  return raw.replace(/[^a-zA-Z0-9_-]/g, '');
}

/**
 * Glasshouse monopoly emblem (social).
 * House palette: ['#F8E8F7', '#F0A8E0', '#D23CC8', '#3C1458', '#C6F25A']
 * Pure hypnotic glassy eye centered dead on (32, 32).
 */
export function GlasshouseMark({ size = 72, bare = false, palette, label = 'Glasshouse' }: BespokeMarkProps) {
  const uid = safeId(useId());
  const light = palette?.[1] ?? '#F0A8E0';
  const core = palette?.[2] ?? '#D23CC8';
  const deep = palette?.[3] ?? '#3C1458';
  const lime = palette?.[4] ?? '#C6F25A';

  return (
    <svg width={size} height={size} viewBox="0 0 64 64" role="img" aria-label={`${label} mark`} style={{ display: 'block', flexShrink: 0 }}>
      <defs>
        <linearGradient id={`gh-disc-${uid}`} x1="0.15" y1="0" x2="0.85" y2="1">
          <stop offset="0%" stopColor={light} />
          <stop offset="48%" stopColor={core} />
          <stop offset="100%" stopColor={deep} />
        </linearGradient>
        <linearGradient id={`gh-shine-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.52" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
        <radialGradient id={`gh-iris-${uid}`} cx="42%" cy="38%" r="64%">
          <stop offset="0%" stopColor={light} />
          <stop offset="52%" stopColor={core} />
          <stop offset="100%" stopColor={deep} />
        </radialGradient>
        <clipPath id={`gh-sclera-${uid}`}>
          <path d="M 10.5 32 Q 32 14.2 53.5 32 Q 32 49.8 10.5 32 Z" />
        </clipPath>
      </defs>

      {!bare && (
        <g>
          <circle cx="32" cy="32" r="30.5" fill={`url(#gh-disc-${uid})`} />
          <circle cx="32" cy="32" r="27" fill="none" stroke="#ffffff" strokeOpacity="0.28" strokeWidth="1.2" />
          <ellipse cx="32" cy="17.5" rx="18" ry="9" fill={`url(#gh-shine-${uid})`} />
        </g>
      )}

      <g transform={bare ? 'translate(32 32) scale(1.16) translate(-32 -32)' : undefined}>
        {/* Crisp almond eye sclera */}
        <path
          d="M 10.5 32 Q 32 14.2 53.5 32 Q 32 49.8 10.5 32 Z"
          fill={bare ? deep : '#ffffff'}
          fillOpacity={bare ? 0.14 : 0.96}
          stroke={bare ? deep : 'none'}
          strokeWidth={bare ? 2.4 : 0}
        />
        {/* Iris & pupil clipped cleanly inside the eye opening */}
        <g clipPath={`url(#gh-sclera-${uid})`}>
          <circle cx="32" cy="32" r="10.4" fill={`url(#gh-iris-${uid})`} />
          <circle cx="32" cy="32" r="5.2" fill={deep} />
          {/* Sharp neon-lime glass reflection */}
          <circle cx="28.4" cy="28.2" r="2.3" fill={lime} />
          <circle cx="35.6" cy="35.4" r="1.2" fill="#ffffff" opacity="0.72" />
        </g>
      </g>
    </svg>
  );
}
