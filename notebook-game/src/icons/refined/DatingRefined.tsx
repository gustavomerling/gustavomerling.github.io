import { FamilyTile } from '../tiles/FamilyTile';
import type { AltMarkProps } from '../alt/types';
import { useSvgId } from './useSvgId';

/** Singles, refined: same plump heart with the leaf sprout, now frosted with a gloss, a veined two-tone leaf and a tiny spark. */
export function DatingRefined({ size, palette, label }: AltMarkProps) {
  const uid = useSvgId();
  const light = palette[1] ?? '#F9A8D4';
  const core = palette[2] ?? '#EC4899';
  const deep = palette[3] ?? '#9D174D';
  const leaf = palette[4] ?? '#84CC16';
  const heart =
    'M 32 49.4 C 19.6 41.2 14.5 33.8 14.5 27.6 C 14.5 22.4 18.6 18.4 23.6 18.4 C 27.2 18.4 30.2 20.4 32 23.4 C 33.8 20.4 36.8 18.4 40.4 18.4 C 45.4 18.4 49.5 22.4 49.5 27.6 C 49.5 33.8 44.4 41.2 32 49.4 Z';

  return (
    <FamilyTile family="social" palette={palette} size={size} label={label}>
      <defs>
        <linearGradient id={`dr-heart-${uid}`} x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="75%" stopColor="#ffffff" stopOpacity="0.92" />
          <stop offset="100%" stopColor={light} />
        </linearGradient>
        <linearGradient id={`dr-leaf-${uid}`} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#4D7C0F" />
          <stop offset="100%" stopColor={leaf} />
        </linearGradient>
      </defs>
      <g transform="translate(0 0.6)">
        <path d={heart} fill={deep} opacity="0.35" transform="translate(0.8 1.8)" />
        {/* Leaf with a vein */}
        <path d="M 32.8 22.8 C 33.4 15 39.2 11.4 45.2 12.2 C 45 18.2 40.4 23 32.8 22.8 Z" fill={`url(#dr-leaf-${uid})`} />
        <path d="M 33.6 22 C 36.4 18.8 39.6 16 43.6 13.6" fill="none" stroke="#ECFCCB" strokeWidth="0.9" strokeLinecap="round" opacity="0.8" />
        <path d={heart} fill={`url(#dr-heart-${uid})`} />
        {/* Gloss and inner curve */}
        <path d="M 19.4 24.6 C 20.8 21.6 24.4 20.6 27 22.2" fill="none" stroke={light} strokeWidth="2.4" strokeLinecap="round" opacity="0.8" />
        <path d="M 36 44.6 C 40.6 41 44.6 36.8 46.4 32.4" fill="none" stroke={core} strokeWidth="1.6" strokeLinecap="round" opacity="0.35" />
        <path d="M 47.6 41.2 L 48.4 43 L 50.2 43.8 L 48.4 44.6 L 47.6 46.4 L 46.8 44.6 L 45 43.8 L 46.8 43 Z" fill="#ffffff" />
      </g>
    </FamilyTile>
  );
}
