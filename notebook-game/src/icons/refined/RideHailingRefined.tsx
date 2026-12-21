import { FamilyTile } from '../tiles/FamilyTile';
import type { AltMarkProps } from '../alt/types';
import { useSvgId } from './useSvgId';

/** Last Ride, refined: same hearse with the roof cross, now with tinted windows, a body sheen, chrome trim, spoked wheels and a headlight beam. */
export function RideHailingRefined({ size, palette, label }: AltMarkProps) {
  const uid = useSvgId();
  const cream = palette[0] ?? '#F8E7C4';
  const amber = palette[1] ?? '#F5B942';
  const orange = palette[2] ?? '#E36A2C';
  const asphalt = palette[3] ?? '#2A241E';
  const red = palette[4] ?? '#D7263D';
  const body = 'M 10.6 43.8 V 28.4 A 3.4 3.4 0 0 1 14 25 H 41.8 A 3.4 3.4 0 0 1 44.8 27 L 48.8 34.8 L 53.2 35.8 A 2.6 2.6 0 0 1 55.2 38.4 V 43.8 Z';

  return (
    <FamilyTile family="transport" palette={palette} size={size} label={label}>
      <defs>
        <linearGradient id={`rh-body-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={amber} />
          <stop offset="48%" stopColor={orange} />
          <stop offset="100%" stopColor="#B84918" />
        </linearGradient>
        <linearGradient id={`rh-glass-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#5A4A3C" />
          <stop offset="100%" stopColor="#1A140F" />
        </linearGradient>
        <linearGradient id={`rh-beam-${uid}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={cream} stopOpacity="0.55" />
          <stop offset="100%" stopColor={cream} stopOpacity="0" />
        </linearGradient>
        <mask id={`rh-wells-${uid}`}>
          <rect x="0" y="0" width="64" height="64" fill="#ffffff" />
          <circle cx="20" cy="43.8" r="6.4" fill="#000000" />
          <circle cx="44.2" cy="43.8" r="6.4" fill="#000000" />
        </mask>
      </defs>
      <g transform="translate(0 -1.8)">
        <ellipse cx="32.6" cy="50.6" rx="22" ry="1.8" fill="#000000" opacity="0.5" />
        <path d="M 55.4 37.6 L 63 34.6 V 43.2 L 55.4 40.6 Z" fill={`url(#rh-beam-${uid})`} />
        {/* Roof cross with a bevel */}
        <g fill={cream}>
          <rect x="25.2" y="12.6" width="3.6" height="12.8" rx="1.1" />
          <rect x="21.4" y="16.2" width="11.2" height="3.4" rx="1.1" />
        </g>
        <rect x="25.9" y="13.2" width="1" height="11.4" rx="0.5" fill="#ffffff" opacity="0.7" />
        <path mask={`url(#rh-wells-${uid})`} d={body} fill={`url(#rh-body-${uid})`} />
        {/* Sheen along the roofline and chrome rocker trim */}
        <path d="M 13 27.4 H 41.4" stroke="#ffffff" strokeOpacity="0.45" strokeWidth="1.2" strokeLinecap="round" />
        <rect x="26.6" y="40.4" width="11" height="1.4" rx="0.7" fill={cream} opacity="0.8" />
        {/* Tinted windows with a reflection */}
        <path d="M 15.6 29.2 H 31.6 V 35.8 H 15.6 Z" fill={`url(#rh-glass-${uid})`} />
        <path d="M 34.8 29.2 H 41.8 L 44.8 35.8 H 34.8 Z" fill={`url(#rh-glass-${uid})`} />
        <path d="M 17.4 35 L 22 29.8 H 24.4 L 19.8 35 Z" fill="#ffffff" opacity="0.18" />
        <line x1="17.8" y1="30.6" x2="29.4" y2="34.4" stroke={cream} strokeWidth="1.2" strokeLinecap="round" opacity="0.55" />
        <rect x="52.2" y="37.4" width="3.4" height="3.2" rx="1.1" fill={cream} />
        <rect x="9.6" y="37.4" width="2.8" height="3.6" rx="1" fill={red} />
        {/* Wheels: tire, rim, spokes */}
        {[20, 44.2].map((cx) => (
          <g key={cx}>
            <circle cx={cx} cy="43.8" r="5" fill="#120E0B" />
            <circle cx={cx} cy="43.8" r="3.6" fill={cream} />
            <g stroke={asphalt} strokeWidth="0.8" opacity="0.6">
              <line x1={cx - 3} y1="43.8" x2={cx + 3} y2="43.8" />
              <line x1={cx} y1="40.8" x2={cx} y2="46.8" />
            </g>
            <circle cx={cx} cy="43.8" r="1.6" fill={orange} />
          </g>
        ))}
      </g>
    </FamilyTile>
  );
}
