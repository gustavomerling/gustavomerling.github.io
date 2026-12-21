import { FamilyTile } from '../tiles/FamilyTile';
import type { AltMarkProps } from '../alt/types';
import { useSvgId } from './useSvgId';

/** Gallery, refined: same torn photo with sun and mountains, with a sky gradient, a sun glow, a second ridge and a curled torn edge. */
export function PhotosRefined({ size, palette, label }: AltMarkProps) {
  const uid = useSvgId();
  const tint = palette[0] ?? '#FFE4E6';
  const light = palette[1] ?? '#FB7185';
  const core = palette[2] ?? '#E11D48';
  const deep = palette[3] ?? '#881337';
  const amber = palette[4] ?? '#F59E0B';
  const frame = 'M 12 19 A 4 4 0 0 1 16 15 H 36 L 39.2 21.8 L 44.5 21 L 47.4 27.6 L 52 29.2 V 45 A 4 4 0 0 1 48 49 H 16 A 4 4 0 0 1 12 45 Z';

  return (
    <FamilyTile family="tech" palette={palette} size={size} label={label}>
      <defs>
        <clipPath id={`ph-frame-${uid}`}>
          <path d={frame} />
        </clipPath>
        <linearGradient id={`ph-sky-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={tint} />
          <stop offset="60%" stopColor={light} />
          <stop offset="100%" stopColor={core} />
        </linearGradient>
        <radialGradient id={`ph-sun-${uid}`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#FFE7A8" />
          <stop offset="60%" stopColor={amber} />
          <stop offset="100%" stopColor={amber} stopOpacity="0" />
        </radialGradient>
      </defs>
      <path d={frame} fill="#000000" opacity="0.16" transform="translate(0.7 1.6)" />
      <g clipPath={`url(#ph-frame-${uid})`}>
        <rect x="12" y="15" width="40" height="34" fill={`url(#ph-sky-${uid})`} />
        <circle cx="24" cy="26.5" r="8.4" fill={`url(#ph-sun-${uid})`} opacity="0.6" />
        <circle cx="24" cy="26.5" r="4.6" fill={amber} />
        <path d="M 30 49 L 41.6 34.4 L 54 49 Z" fill={core} opacity="0.85" />
        <path d="M 10 49 L 25.5 32.5 L 36.2 42.5 L 43 36 L 54 49 Z" fill={deep} />
        <path d="M 25.5 32.5 L 29 36 L 26.6 36.2 L 25.5 35 L 23.6 37 L 22.6 35.6 Z" fill={tint} opacity="0.9" />
      </g>
      {/* White photo border and the curled torn corner */}
      <path d={frame} fill="none" stroke="#ffffff" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M 36 15 L 39.2 21.8 L 44.5 21 L 47.4 27.6 L 52 29.2 L 45.4 30 L 42.4 24 L 37.6 24.6 Z" fill={tint} />
      <path d="M 36 15 L 39.2 21.8 L 44.5 21 L 47.4 27.6 L 52 29.2" fill="none" stroke={deep} strokeWidth="1.2" strokeLinejoin="round" opacity="0.45" />
    </FamilyTile>
  );
}
