import { FamilyTile } from '../tiles/FamilyTile';
import type { AltMarkProps } from '../alt/types';
import { useSvgId } from './useSvgId';

/** Last Mile, refined: same crescent moon and speed trails, with a moon glow, craters, stars and gradient trails fading backwards. */
export function TransportMonopolyRefined({ size, palette, label }: AltMarkProps) {
  const uid = useSvgId();
  const cream = palette[0] ?? '#F4E2C4';
  const amber = palette[1] ?? '#E7A04A';
  const rust = palette[2] ?? '#D4652C';
  const red = palette[4] ?? '#E23B32';

  const trail = (id: string, color: string) => (
    <linearGradient id={`tm-${id}-${uid}`} x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stopColor={color} stopOpacity="0.15" />
      <stop offset="45%" stopColor={color} />
      <stop offset="100%" stopColor={color} />
    </linearGradient>
  );

  return (
    <FamilyTile family="transport" palette={palette} size={size} label={label}>
      <defs>
        <linearGradient id={`tm-moon-${uid}`} x1="0.1" y1="0" x2="0.9" y2="1">
          <stop offset="0%" stopColor={cream} />
          <stop offset="55%" stopColor={amber} />
          <stop offset="100%" stopColor={rust} />
        </linearGradient>
        <radialGradient id={`tm-glow-${uid}`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor={amber} stopOpacity="0.4" />
          <stop offset="100%" stopColor={amber} stopOpacity="0" />
        </radialGradient>
        <mask id={`tm-crescent-${uid}`}>
          <rect x="0" y="0" width="64" height="64" fill="#ffffff" />
          <circle cx="43.5" cy="18.7" r="10.2" fill="#000000" />
        </mask>
        {trail('a', amber)}
        {trail('b', rust)}
        {trail('c', red)}
      </defs>
      <circle cx="35" cy="24" r="19" fill={`url(#tm-glow-${uid})`} />
      <g mask={`url(#tm-crescent-${uid})`}>
        <circle cx="36.2" cy="24.1" r="12.6" fill={`url(#tm-moon-${uid})`} />
        <circle cx="28.6" cy="22" r="1.9" fill={rust} opacity="0.35" />
        <circle cx="31.6" cy="30.6" r="1.4" fill={rust} opacity="0.3" />
        <path d="M 25.2 17.6 A 12 12 0 0 1 31 13" fill="none" stroke="#ffffff" strokeOpacity="0.6" strokeWidth="1.3" strokeLinecap="round" />
      </g>
      {/* Stars */}
      <circle cx="46.2" cy="14.3" r="1.8" fill={cream} />
      <circle cx="51.6" cy="24" r="1" fill={cream} opacity="0.7" />
      <circle cx="15.4" cy="15.6" r="1" fill={cream} opacity="0.6" />
      {/* Speed trails, fading toward the left, with bright heads */}
      <rect x="11.4" y="33.1" width="24" height="4.2" rx="2.1" fill={`url(#tm-a-${uid})`} />
      <rect x="9.6" y="39.9" width="32" height="4.2" rx="2.1" fill={`url(#tm-b-${uid})`} />
      <rect x="14.2" y="46.7" width="18" height="4.2" rx="2.1" fill={`url(#tm-c-${uid})`} />
      <circle cx="33.3" cy="35.2" r="1.3" fill={cream} />
      <circle cx="39.5" cy="42" r="1.3" fill={cream} opacity="0.85" />
      <circle cx="36.8" cy="48.8" r="2.6" fill={red} opacity="0.35" />
      <circle cx="36.8" cy="48.8" r="2" fill={red} />
    </FamilyTile>
  );
}
