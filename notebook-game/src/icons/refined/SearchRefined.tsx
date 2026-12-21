import { FamilyTile } from '../tiles/FamilyTile';
import type { AltMarkProps } from '../alt/types';
import { useSvgId } from './useSvgId';

/** Search Party, refined: same magnifier with the red X, now with a metal ring, grip ridges, glass gradient and a lens glint. */
export function SearchRefined({ size, palette, label }: AltMarkProps) {
  const uid = useSvgId();
  const tint = palette[0] ?? '#DBEAFE';
  const light = palette[1] ?? '#60A5FA';
  const core = palette[2] ?? '#2563EB';
  const deep = palette[3] ?? '#1E3A8A';
  const red = palette[4] ?? '#DC2626';

  return (
    <FamilyTile family="tech" palette={palette} size={size} label={label}>
      <defs>
        <linearGradient id={`se-ring-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={light} />
          <stop offset="50%" stopColor={core} />
          <stop offset="100%" stopColor={deep} />
        </linearGradient>
        <radialGradient id={`se-glass-${uid}`} cx="0.35" cy="0.3" r="0.85">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor={tint} />
        </radialGradient>
        <linearGradient id={`se-grip-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#2B4BA6" />
          <stop offset="100%" stopColor={deep} />
        </linearGradient>
      </defs>
      {/* Handle with ferrule and grip ridges */}
      <line x1="39.6" y1="41.2" x2="51.6" y2="53.2" stroke="#000000" strokeOpacity="0.15" strokeWidth="7" strokeLinecap="round" />
      <line x1="38.4" y1="38.4" x2="50.5" y2="50.5" stroke={`url(#se-grip-${uid})`} strokeWidth="6.6" strokeLinecap="round" />
      <line x1="38.6" y1="38.6" x2="41.6" y2="41.6" stroke={light} strokeWidth="7" strokeLinecap="butt" />
      <g stroke="#ffffff" strokeOpacity="0.3" strokeWidth="1" strokeLinecap="round">
        <line x1="44.2" y1="46.8" x2="46.8" y2="44.2" />
        <line x1="46.4" y1="49" x2="49" y2="46.4" />
      </g>
      {/* Lens */}
      <circle cx="28.6" cy="29.4" r="14.4" fill="#000000" opacity="0.14" />
      <circle cx="28" cy="28" r="14.2" fill={`url(#se-glass-${uid})`} stroke={`url(#se-ring-${uid})`} strokeWidth="4.8" />
      <circle cx="28" cy="28" r="11.6" fill="none" stroke={deep} strokeOpacity="0.18" strokeWidth="0.8" />
      <path d="M 19.8 23.4 A 9.6 9.6 0 0 1 27.4 18.4" fill="none" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="18.8" cy="27" r="1.1" fill="#ffffff" />
      {/* Red X with a soft shadow */}
      <g stroke={red} strokeWidth="3" strokeLinecap="round">
        <line x1="24" y1="24" x2="32" y2="32" />
        <line x1="32" y1="24" x2="24" y2="32" />
      </g>
      <circle cx="28" cy="28" r="1.2" fill="#ffffff" opacity="0.8" />
    </FamilyTile>
  );
}
