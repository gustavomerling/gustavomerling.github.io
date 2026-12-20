import { useId } from 'react';
import type { BespokeMarkProps } from './types';

function safeId(raw: string) {
  return raw.replace(/[^a-zA-Z0-9_-]/g, '');
}

/**
 * GhostFace brand mark (general-social — Facebook analogue).
 * Palette: ['#E0E7FF', '#818CF8', '#4F46E5', '#1E40AF', '#38BDF8']
 */
export function GhostFaceMark({ size = 68, bare = false, palette, label = 'GhostFace' }: BespokeMarkProps) {
  const uid = safeId(useId());
  const light = palette?.[1] ?? '#818CF8';
  const core = palette?.[2] ?? '#4F46E5';
  const deep = palette?.[3] ?? '#1E40AF';
  const sky = palette?.[4] ?? '#38BDF8';

  return (
    <svg width={size} height={size} viewBox="0 0 64 64" role="img" aria-label={`${label} mark`} style={{ display: 'block', flexShrink: 0 }}>
      <defs>
        <linearGradient id={`gf-disc-${uid}`} x1="0.15" y1="0" x2="0.85" y2="1">
          <stop offset="0%" stopColor={sky} />
          <stop offset="48%" stopColor={core} />
          <stop offset="100%" stopColor={deep} />
        </linearGradient>
        <linearGradient id={`gf-fade-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={bare ? core : '#ffffff'} stopOpacity="0.98" />
          <stop offset="68%" stopColor={bare ? light : '#ffffff'} stopOpacity="0.72" />
          <stop offset="100%" stopColor={bare ? light : '#ffffff'} stopOpacity="0.18" />
        </linearGradient>
        <linearGradient id={`gf-shine-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
        <mask id={`gf-eyes-${uid}`}>
          <rect x="0" y="0" width="64" height="64" fill="#ffffff" />
          <ellipse cx="26.2" cy="29.4" rx="2.6" ry="3.2" fill="#000000" />
          <ellipse cx="37.8" cy="29.4" rx="2.6" ry="3.2" fill="#000000" />
          <rect x="27" y="37.6" width="10" height="2.2" rx="1.1" fill="#000000" />
        </mask>
      </defs>

      {!bare && (
        <g>
          <circle cx="32" cy="32" r="30.5" fill={`url(#gf-disc-${uid})`} />
          <circle cx="32" cy="32" r="27" fill="none" stroke="#ffffff" strokeOpacity="0.28" strokeWidth="1.2" />
          <ellipse cx="32" cy="17.5" rx="18" ry="9" fill={`url(#gf-shine-${uid})`} />
        </g>
      )}

      {/* Body y=13.5..50.5 -> exact center 32.0 */}
      <g transform={bare ? 'translate(32 32) scale(1.16) translate(-32 -32)' : undefined}>
        {/* Fading friendly face/ghost silhouette */}
        <path
          mask={`url(#gf-eyes-${uid})`}
          d="M 18 29 C 18 19.8 24 13.5 32 13.5 C 40 13.5 46 19.8 46 29 V 48.2 C 46 50 43.8 50.8 42.4 49.4 C 40.2 47.2 38.2 47.2 36.4 49.4 C 34.4 51.6 32.8 51.6 32 49.8 C 31.2 51.6 29.6 51.6 27.6 49.4 C 25.8 47.2 23.8 47.2 21.6 49.4 C 20.2 50.8 18 50 18 48.2 Z"
          fill={`url(#gf-fade-${uid})`}
        />
      </g>
    </svg>
  );
}
