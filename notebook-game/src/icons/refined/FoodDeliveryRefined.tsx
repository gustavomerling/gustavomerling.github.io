import { FamilyTile } from '../tiles/FamilyTile';
import type { AltMarkProps } from '../alt/types';
import { useSvgId } from './useSvgId';

/** Takeout, refined: same skull burger, with a glossy bun, a lettuce frill, dripping cheese, a seared patty and steam. */
export function FoodDeliveryRefined({ size, palette, label }: AltMarkProps) {
  const uid = useSvgId();
  const cream = palette[0] ?? '#FDE8C8';
  const bun = palette[1] ?? '#F0A05A';
  const red = palette[2] ?? '#C5362B';
  const maroon = palette[3] ?? '#6E1414';
  const cheese = palette[4] ?? '#E2C56A';

  return (
    <FamilyTile family="transport" palette={palette} size={size} label={label}>
      <defs>
        <linearGradient id={`fd-bun-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F8C38E" />
          <stop offset="55%" stopColor={bun} />
          <stop offset="100%" stopColor="#C97232" />
        </linearGradient>
        <linearGradient id={`fd-patty-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={red} />
          <stop offset="100%" stopColor={maroon} />
        </linearGradient>
        <mask id={`fd-skull-${uid}`}>
          <rect x="0" y="0" width="64" height="64" fill="#ffffff" />
          <circle cx="24.2" cy="34.8" r="3.4" fill="#000000" />
          <circle cx="39.8" cy="34.8" r="3.4" fill="#000000" />
          <path d="M 32 35.8 L 34.4 39.2 L 29.6 39.2 Z" fill="#000000" />
          <rect x="26.4" y="40.6" width="2.1" height="3.6" rx="0.7" fill="#000000" />
          <rect x="30.95" y="40.6" width="2.1" height="3.6" rx="0.7" fill="#000000" />
          <rect x="35.5" y="40.6" width="2.1" height="3.6" rx="0.7" fill="#000000" />
        </mask>
      </defs>
      <g transform="translate(0 -1.2)">
        {/* Steam */}
        <g fill="none" stroke={cream} strokeWidth="1.4" strokeLinecap="round" opacity="0.55">
          <path d="M 25 10.6 C 23.6 8.8 26.2 7.6 24.8 5.6" />
          <path d="M 39 10.6 C 37.6 8.8 40.2 7.6 38.8 5.6" />
        </g>
        <ellipse cx="32" cy="53.6" rx="20" ry="1.8" fill="#000000" opacity="0.5" />
        {/* Top bun with gloss and seeds */}
        <path d="M 12.6 25.4 C 12.6 15.8 21.2 11.4 32 11.4 C 42.8 11.4 51.4 15.8 51.4 25.4 Z" fill={`url(#fd-bun-${uid})`} />
        <path d="M 17.4 19.4 C 20 15.6 25 13.6 30 13.4" fill="none" stroke="#ffffff" strokeOpacity="0.5" strokeWidth="1.6" strokeLinecap="round" />
        {[
          [22.8, 18.6, -18],
          [32, 16.2, 0],
          [41.2, 18.6, 18],
          [27.4, 21.8, -8],
          [36.6, 21.8, 8],
        ].map(([cx, cy, r]) => (
          <ellipse key={`${cx}-${cy}`} cx={cx} cy={cy} rx="1.7" ry="1.05" fill={cream} transform={`rotate(${r} ${cx} ${cy})`} />
        ))}
        {/* Lettuce frill */}
        <path d="M 11 25.4 Q 13.6 28.4 16.2 25.6 Q 18.8 28.4 21.4 25.6 Q 24 28.4 26.6 25.6 Q 29.2 28.4 31.8 25.6 Q 34.4 28.4 37 25.6 Q 39.6 28.4 42.2 25.6 Q 44.8 28.4 47.4 25.6 Q 50 28.4 53 25.4 Z" fill="#7BA23A" />
        {/* Cheese with drips */}
        <path d="M 11.2 26.8 H 52.8 V 29.2 L 45.2 29.2 L 42.4 32.6 L 39.2 29.2 H 21.4 L 18.6 32.2 L 15.8 29.2 H 11.2 Z" fill={cheese} />
        <circle cx="42.4" cy="33.2" r="1" fill={cheese} />
        {/* Patty with the carved skull and sear marks */}
        <rect x="10.4" y="29.6" width="43.2" height="14.2" rx="4.6" fill={`url(#fd-patty-${uid})`} mask={`url(#fd-skull-${uid})`} />
        <g stroke="#3A0A0A" strokeWidth="1" strokeLinecap="round" opacity="0.45">
          <line x1="13.4" y1="33" x2="16.4" y2="31" />
          <line x1="47.6" y1="33" x2="50.6" y2="31" />
          <line x1="13.4" y1="40.6" x2="16.4" y2="38.6" />
          <line x1="47.6" y1="40.6" x2="50.6" y2="38.6" />
        </g>
        <rect x="12.4" y="30.4" width="39.2" height="1.2" rx="0.6" fill="#ffffff" opacity="0.18" />
        {/* Bottom bun */}
        <path d="M 12.6 45.2 H 51.4 V 46.8 A 6 6 0 0 1 45.4 52.8 H 18.6 A 6 6 0 0 1 12.6 46.8 Z" fill={`url(#fd-bun-${uid})`} />
        <rect x="14.6" y="46" width="34.8" height="1.1" rx="0.55" fill="#ffffff" opacity="0.3" />
      </g>
    </FamilyTile>
  );
}
