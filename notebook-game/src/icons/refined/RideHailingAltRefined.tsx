import { FamilyTile } from '../tiles/FamilyTile';
import type { AltMarkProps } from '../alt/types';
import { useSvgId } from './useSvgId';

/** Last Cab, refined: same map pin with the slashed zero, now with a pin gloss, a lit fare display bezel, a checker band and a glowing landing ring. */
export function RideHailingAltRefined({ size, palette, label }: AltMarkProps) {
  const uid = useSvgId();
  const cream = palette[0] ?? '#FFF4D6';
  const yellow = palette[1] ?? '#F6C445';
  const amber = palette[2] ?? '#E09A12';
  const brown = palette[3] ?? '#6B3A12';
  const teal = palette[4] ?? '#1F6F8A';
  const pin = 'M 32 9.2 C 22.8 9.2 15.8 15.8 15.8 24.4 C 15.8 34.4 26.8 43.4 30.8 46.8 A 1.9 1.9 0 0 0 33.2 46.8 C 37.2 43.4 48.2 34.4 48.2 24.4 C 48.2 15.8 41.2 9.2 32 9.2 Z';

  return (
    <FamilyTile family="transport" palette={palette} size={size} label={label}>
      <defs>
        <linearGradient id={`rc-pin-${uid}`} x1="0.15" y1="0" x2="0.85" y2="1">
          <stop offset="0%" stopColor={yellow} />
          <stop offset="58%" stopColor={amber} />
          <stop offset="100%" stopColor={brown} />
        </linearGradient>
        <radialGradient id={`rc-disp-${uid}`} cx="0.5" cy="0.4" r="0.6">
          <stop offset="0%" stopColor="#2E2114" />
          <stop offset="100%" stopColor="#120B05" />
        </radialGradient>
        <clipPath id={`rc-band-${uid}`}>
          <path d={pin} />
        </clipPath>
        <mask id={`rc-cut-${uid}`}>
          <rect x="0" y="0" width="64" height="64" fill="#ffffff" />
          <line x1="23.2" y1="32.2" x2="40.8" y2="16.2" stroke="#000000" strokeWidth="6" strokeLinecap="round" />
        </mask>
      </defs>
      <g transform="translate(0 -0.8)">
        {/* Landing ring */}
        <ellipse cx="32" cy="48.8" rx="11" ry="3.2" fill="none" stroke={amber} strokeWidth="1.2" opacity="0.5" />
        <ellipse cx="32" cy="48.8" rx="6" ry="1.8" fill={amber} opacity="0.35" />
        <rect x="14" y="47.8" width="5.5" height="2.2" rx="1.1" fill={amber} opacity="0.7" />
        <rect x="44.5" y="47.8" width="5.5" height="2.2" rx="1.1" fill={amber} opacity="0.7" />
        <path d={pin} fill={`url(#rc-pin-${uid})`} />
        {/* Taxi checker band near the tip */}
        <g clipPath={`url(#rc-band-${uid})`}>
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <rect key={i} x={20 + i * 3} y={i % 2 ? 37.6 : 39.4} width="3" height="1.8" fill="#1C130A" opacity="0.75" />
          ))}
        </g>
        <path d="M 19.4 20.6 C 20.8 15.6 25 12.4 29.8 11.8" fill="none" stroke="#ffffff" strokeOpacity="0.55" strokeWidth="1.6" strokeLinecap="round" />
        {/* Fare display with a bezel */}
        <circle cx="32" cy="24.2" r="11.6" fill={brown} />
        <circle cx="32" cy="24.2" r="10.4" fill={`url(#rc-disp-${uid})`} />
        <g mask={`url(#rc-cut-${uid})`}>
          <rect x="27.1" y="18.2" width="9.8" height="12" rx="4.9" fill="none" stroke={cream} strokeWidth="3" />
        </g>
        <line x1="23.2" y1="32.2" x2="40.8" y2="16.2" stroke="#7FD3E6" strokeWidth="5" strokeLinecap="round" opacity="0.25" />
        <line x1="23.2" y1="32.2" x2="40.8" y2="16.2" stroke={teal} strokeWidth="3.6" strokeLinecap="round" />
        <line x1="24.4" y1="30.6" x2="39.4" y2="17" stroke="#9BE2F2" strokeWidth="1" strokeLinecap="round" opacity="0.7" />
      </g>
    </FamilyTile>
  );
}
