import { useId } from 'react';
import type { BespokeMarkProps } from './types';

function safeId(raw: string) {
  return raw.replace(/[^a-zA-Z0-9_-]/g, '');
}

/**
 * Chirp brand mark (microblog).
 * Palette: ['#E0F2FE', '#38BDF8', '#0EA5E9', '#075985', '#F97316']
 * Original side-profile chirping bird head with crest tuft, open orange beak,
 * hollow round eye, and crisp soundwave arcs — no full-bird silhouette.
 */
export function ChirpMark({ size = 68, bare = false, palette, label = 'Chirp' }: BespokeMarkProps) {
  const uid = safeId(useId());
  const light = palette?.[1] ?? '#38BDF8';
  const core = palette?.[2] ?? '#0EA5E9';
  const deep = palette?.[3] ?? '#075985';
  const orange = palette?.[4] ?? '#F97316';
  const mainFill = bare ? core : '#ffffff';

  return (
    <svg width={size} height={size} viewBox="0 0 64 64" role="img" aria-label={`${label} mark`} style={{ display: 'block', flexShrink: 0 }}>
      <defs>
        <linearGradient id={`cp-disc-${uid}`} x1="0.15" y1="0" x2="0.85" y2="1">
          <stop offset="0%" stopColor={light} />
          <stop offset="52%" stopColor={core} />
          <stop offset="100%" stopColor={deep} />
        </linearGradient>
        <linearGradient id={`cp-shine-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.48" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
      </defs>

      {!bare && (
        <g>
          <circle cx="32" cy="32" r="30.5" fill={`url(#cp-disc-${uid})`} />
          <circle cx="32" cy="32" r="27" fill="none" stroke="#ffffff" strokeOpacity="0.28" strokeWidth="1.2" />
          <ellipse cx="32" cy="17.5" rx="18" ry="9" fill={`url(#cp-shine-${uid})`} />
        </g>
      )}

      {/* Full bbox x=14.2..53.2 (center 33.7) -> shift -1.7px left; y=19.2..44.8 -> exact center 32.0 */}
      <g transform={bare ? 'translate(32 32) scale(1.16) translate(-33.7 -32)' : 'translate(-1.7 0)'}>
        {/* Open orange beak mid-chirp (upper + lower mandibles) */}
        <path d="M 35.6 28.4 L 45.8 25.2 L 37.6 31.6 Z" fill={orange} />
        <path d="M 36.2 33 L 44.4 36.8 L 36.6 35.8 Z" fill={orange} />

        {/* Chirping songbird head with swept crest tuft and hollow round eye */}
        <path
          fill={mainFill}
          fillRule="evenodd"
          d="M 18 44.8 C 14.8 40.8 14.2 35.4 15.6 30.2 C 16.4 27 18.6 24.4 21.6 22.8 C 19.6 22.4 18.4 21.6 17.6 20 C 20.6 19.2 23.6 19.6 26.2 21.2 C 32.8 21.4 38.4 26.4 38.4 33 C 38.4 38.8 34.2 43.6 28.6 44.6 Z M 30.6 27.6 A 2 2 0 1 0 30.61 27.6 Z"
        />

        {/* Crisp chirp soundwaves radiating from the open beak */}
        <path
          d="M 47.4 28.2 A 6.2 6.2 0 0 1 47.4 34.6"
          fill="none"
          stroke={bare ? deep : '#ffffff'}
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M 51.2 25.4 A 10.6 10.6 0 0 1 51.2 37.4"
          fill="none"
          stroke={bare ? core : '#ffffff'}
          strokeWidth="2.4"
          strokeLinecap="round"
          opacity="0.7"
        />
      </g>
    </svg>
  );
}
