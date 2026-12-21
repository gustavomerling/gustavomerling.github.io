import { useId } from 'react';
import { FamilyTile } from '../tiles/FamilyTile';
import type { AltMarkProps } from './types';

/** Legacy monopoly: steel-framed hourglass with glowing blue sand and an amber spark at the neck. */
export function TechMonopolyAlt({ size, palette, label }: AltMarkProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const tint = palette[0] ?? '#E6EDF7';
  const light = palette[1] ?? '#B7C6DE';
  const core = palette[2] ?? '#3C6FE0';
  const deep = palette[3] ?? '#1A2744';
  const accent = palette[4] ?? '#E29A3C';
  const glass = 'M21.5 17 H42.5 C42.5 25 35 28.6 33.3 32 C35 35.4 42.5 39 42.5 47 H21.5 C21.5 39 29 35.4 30.7 32 C29 28.6 21.5 25 21.5 17 Z';

  return (
    <FamilyTile family="tech" palette={palette} size={size} label={label}>
      <defs>
        <linearGradient id={`hg-frame-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3A4A6E" />
          <stop offset="55%" stopColor={deep} />
          <stop offset="100%" stopColor="#0E1528" />
        </linearGradient>
        <linearGradient id={`hg-post-${uid}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={deep} />
          <stop offset="45%" stopColor="#4A5B80" />
          <stop offset="100%" stopColor={deep} />
        </linearGradient>
        <linearGradient id={`hg-glass-${uid}`} x1="0" y1="0" x2="1" y2="0.3">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.9" />
          <stop offset="50%" stopColor={tint} stopOpacity="0.55" />
          <stop offset="100%" stopColor={light} stopOpacity="0.75" />
        </linearGradient>
        <linearGradient id={`hg-sand-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#9DBBFF" />
          <stop offset="45%" stopColor={core} />
          <stop offset="100%" stopColor="#2448A8" />
        </linearGradient>
        <radialGradient id={`hg-halo-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={core} stopOpacity="0.38" />
          <stop offset="100%" stopColor={core} stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`hg-spark-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFF3D6" />
          <stop offset="35%" stopColor={accent} stopOpacity="0.85" />
          <stop offset="100%" stopColor={accent} stopOpacity="0" />
        </radialGradient>
        <clipPath id={`hg-clip-${uid}`}>
          <path d={glass} />
        </clipPath>
      </defs>

      {/* Soft glow behind the glass */}
      <ellipse cx="32" cy="33" rx="17" ry="19" fill={`url(#hg-halo-${uid})`} />

      {/* Glass bulbs */}
      <path d={glass} fill={`url(#hg-glass-${uid})`} />
      <g clipPath={`url(#hg-clip-${uid})`}>
        {/* Upper sand, draining through the neck */}
        <path d="M23.2 23.2 H40.8 C39 26.8 34.6 29.4 32.7 32 H31.3 C29.4 29.4 25 26.8 23.2 23.2 Z" fill={`url(#hg-sand-${uid})`} />
        <path d="M23.2 23.2 H40.8" stroke="#C9DAFF" strokeWidth="1" strokeOpacity="0.9" />
        {/* Falling stream */}
        <rect x="31.45" y="31" width="1.1" height="9" rx="0.55" fill={core} />
        {/* Lower pile */}
        <path d="M21 47.5 C22.4 41.2 28.6 38.6 32 38.2 C35.4 38.6 41.6 41.2 43 47.5 Z" fill={`url(#hg-sand-${uid})`} />
        <path d="M26.5 42 C28.4 40.3 30.4 39.4 32 39.1" stroke="#C9DAFF" strokeWidth="0.9" fill="none" strokeLinecap="round" strokeOpacity="0.85" />
        {/* Glass sheen */}
        <path d="M24 18.5 C24.4 23.4 27.4 26.4 29.6 28.6" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" fill="none" strokeOpacity="0.9" />
        <path d="M24.2 45.2 C24.6 42.6 25.8 40.8 27.2 39.6" stroke="#FFFFFF" strokeWidth="1.2" strokeLinecap="round" fill="none" strokeOpacity="0.6" />
      </g>
      <path d={glass} fill="none" stroke={deep} strokeOpacity="0.35" strokeWidth="0.9" />

      {/* Side posts */}
      <rect x="17.8" y="16" width="2.6" height="32" rx="1.3" fill={`url(#hg-post-${uid})`} />
      <rect x="43.6" y="16" width="2.6" height="32" rx="1.3" fill={`url(#hg-post-${uid})`} />

      {/* Caps */}
      <rect x="15.5" y="12" width="33" height="5.2" rx="2.2" fill={`url(#hg-frame-${uid})`} />
      <rect x="15.5" y="46.8" width="33" height="5.2" rx="2.2" fill={`url(#hg-frame-${uid})`} />
      <rect x="17" y="12.8" width="30" height="1" rx="0.5" fill="#FFFFFF" opacity="0.28" />
      <rect x="17" y="47.6" width="30" height="1" rx="0.5" fill="#FFFFFF" opacity="0.28" />

      {/* Amber spark at the neck: the warm leak */}
      <circle cx="32" cy="32" r="5" fill={`url(#hg-spark-${uid})`} />
      <path d="M32 28.6 L32.75 31.25 L35.4 32 L32.75 32.75 L32 35.4 L31.25 32.75 L28.6 32 L31.25 31.25 Z" fill="#FFF6E0" />
      <circle cx="32" cy="32" r="0.9" fill={accent} />
    </FamilyTile>
  );
}
