import { useId } from 'react';
import { FamilyTile } from '../tiles/FamilyTile';
import type { AltMarkProps } from './types';

/** Daily Leak monopoly, option C: an eye peering through a jagged tear in a tilted newspaper front page. */
export function MediaMonopolyAlt({ size, palette, label }: AltMarkProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const tint = palette[0] ?? '#F3EBDD';
  const light = palette[1] ?? '#D8CBB6';
  const deep = palette[3] ?? '#261612';
  const accent = palette[4] ?? '#C4842A';
  const ink = '#1C110E';

  const tear =
    'M 15.6 31.2 L 16.4 28.4 L 19 25.8 L 22.4 27.6 L 26 24.6 L 29.4 26.8 L 33 24.2 L 36.4 26.6 L 40 24.8 L 43 27 L 45.2 28.6 L 45.8 32 ' +
    'L 44.8 35.6 L 41.8 37.6 L 38.4 36 L 35 38.8 L 31.4 36.8 L 28 39.4 L 24.4 37.2 L 21 39 L 18 36.6 L 16 34.6 Z';
  const tearTop = 'M 16.4 28.4 L 19 25.8 L 22.4 27.6 L 26 24.6 L 29.4 26.8 L 33 24.2 L 36.4 26.6 L 40 24.8 L 43 27 L 45.2 28.6';

  return (
    <FamilyTile family="media" palette={palette} size={size} label={label}>
      <defs>
        <linearGradient id={`mma-paper-${uid}`} x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0%" stopColor="#FFFAF0" />
          <stop offset="55%" stopColor={tint} />
          <stop offset="100%" stopColor={light} />
        </linearGradient>
        <radialGradient id={`mma-iris-${uid}`} cx="45%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#F2C36B" />
          <stop offset="55%" stopColor={accent} />
          <stop offset="100%" stopColor="#6B3D0C" />
        </radialGradient>
        <radialGradient id={`mma-white-${uid}`} cx="50%" cy="45%" r="60%">
          <stop offset="0%" stopColor="#FFFDF7" />
          <stop offset="100%" stopColor={light} />
        </radialGradient>
        <clipPath id={`mma-gap-${uid}`}>
          <path d={tear} />
        </clipPath>
      </defs>

      <g transform="rotate(-4 30 32)">
        {/* Sheet shadow and paper */}
        <rect x="14.2" y="14.6" width="34" height="38" rx="1" fill="#000000" opacity="0.35" />
        <rect x="13" y="13" width="34" height="38" rx="1" fill={`url(#mma-paper-${uid})`} />

        {/* Masthead and rules */}
        <rect x="16" y="15.6" width="28" height="3.2" rx="0.4" fill={ink} />
        <line x1="16" y1="20.4" x2="44" y2="20.4" stroke={ink} strokeWidth="0.6" />
        <line x1="16" y1="21.5" x2="44" y2="21.5" stroke={ink} strokeWidth="0.3" />

        {/* Body copy in two columns */}
        <g fill={ink} opacity="0.55">
          {[42.4, 44.6, 46.8, 49].map((y, i) => (
            <g key={y}>
              <rect x="16" y={y} width={i === 3 ? 8 : 12.4} height="1.1" rx="0.3" />
              <rect x="31.6" y={y} width={i === 2 ? 9 : 12.4} height="1.1" rx="0.3" />
            </g>
          ))}
        </g>
        <line x1="30" y1="42" x2="30" y2="50.2" stroke={ink} strokeOpacity="0.45" strokeWidth="0.35" />

        {/* Torn fibers around the gap */}
        <path d={tear} fill={light} transform="translate(30.7 31.6) scale(1.09 1.18) translate(-30.7 -31.6)" />
        <path d={tear} fill="#FFFFFF" opacity="0.5" transform="translate(30.7 31.6) scale(1.05 1.09) translate(-30.7 -31.6)" />

        {/* The gap: darkness, and someone looking back */}
        <path d={tear} fill={deep} />
        <g clipPath={`url(#mma-gap-${uid})`}>
          <path d={tear} fill="#0B0605" />
          <path d="M 19.5 32 Q 30.7 21.8 42 32 Q 30.7 42.2 19.5 32 Z" fill={`url(#mma-white-${uid})`} />
          <circle cx="30.7" cy="32" r="4.8" fill={`url(#mma-iris-${uid})`} />
          <circle cx="30.7" cy="32" r="4.8" fill="none" stroke="#3A1E06" strokeOpacity="0.7" strokeWidth="0.6" />
          <circle cx="30.7" cy="32" r="2.1" fill={ink} />
          <circle cx="29.3" cy="30.5" r="0.95" fill="#FFFFFF" opacity="0.9" />
          {/* Upper lid shadow */}
          <path d="M 19.5 32 Q 30.7 21.8 42 32 Q 30.7 24.6 19.5 32 Z" fill={ink} opacity="0.45" />
          {/* Shadow cast by the upper torn edge */}
          <path d={tearTop} transform="translate(0 1.4)" fill="none" stroke="#000000" strokeOpacity="0.55" strokeWidth="2" />
        </g>

        {/* Curled flap of paper hanging into the tear */}
        <path d="M 26 24.6 L 29.2 29.6 L 31.6 25.4 Z" fill={light} />
        <path d="M 26 24.6 L 29.2 29.6" stroke="#8B7A60" strokeWidth="0.4" />
        <path d="M 27.2 25.8 L 29.1 28.5 L 30.6 25.9 Z" fill="#FFFFFF" opacity="0.4" />
      </g>
    </FamilyTile>
  );
}
