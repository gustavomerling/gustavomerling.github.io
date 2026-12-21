import { useId } from 'react';
import { FamilyTile } from '../tiles/FamilyTile';
import type { AltMarkProps } from './types';

/** Estate monopoly, option C: ornate antique brass key laid diagonally, ledger-green jewel set in the bow. */
export function FinanceMonopolyAlt({ size, palette, label }: AltMarkProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const tint = palette[0] ?? '#F6EBD3';
  const light = palette[1] ?? '#E2C58A';
  const core = palette[2] ?? '#B8893E';
  const accent = palette[4] ?? '#1E6B4A';
  const brass = `url(#fma-brass-${uid})`;
  const engrave = '#3E2A0C';

  // Spokes of the bow rosette (local coordinates, bow center 21,32).
  const spokes = [45, 135, 225, 315].map((deg) => {
    const rad = (deg * Math.PI) / 180;
    return {
      x1: 21 + Math.cos(rad) * 3.6,
      y1: 32 + Math.sin(rad) * 3.6,
      x2: 21 + Math.cos(rad) * 6.4,
      y2: 32 + Math.sin(rad) * 6.4,
    };
  });

  return (
    <FamilyTile family="finance" palette={palette} size={size} label={label}>
      <defs>
        <linearGradient id={`fma-brass-${uid}`} x1="0.1" y1="0" x2="0.9" y2="1">
          <stop offset="0%" stopColor={tint} />
          <stop offset="30%" stopColor={light} />
          <stop offset="70%" stopColor={core} />
          <stop offset="100%" stopColor="#6E4C1A" />
        </linearGradient>
        <linearGradient id={`fma-shaft-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={tint} />
          <stop offset="40%" stopColor={light} />
          <stop offset="100%" stopColor="#7A5620" />
        </linearGradient>
        <radialGradient id={`fma-jewel-${uid}`} cx="38%" cy="34%" r="70%">
          <stop offset="0%" stopColor="#7FE0B0" />
          <stop offset="45%" stopColor="#2FA070" />
          <stop offset="100%" stopColor={accent} />
        </radialGradient>
        {/* Key silhouette, reused for the cast shadow */}
        <g id={`fma-sil-${uid}`}>
          <path d="M 21 22.8 A 9.2 9.2 0 1 1 20.99 22.8 Z" />
          <circle cx="12.4" cy="32" r="2.8" />
          <circle cx="21" cy="22.6" r="2.8" />
          <circle cx="21" cy="41.4" r="2.8" />
          <rect x="29.4" y="28.5" width="2.2" height="7" rx="1" />
          <rect x="30" y="30.3" width="20" height="3.4" rx="1.3" />
          <path d="M 41.5 33 H 49.5 V 40.5 H 41.5 Z" />
        </g>
      </defs>

      {/* Cast shadow on the navy plate */}
      <g transform="translate(1 1.5)" opacity="0.6" fill="#050A14">
        <use href={`#fma-sil-${uid}`} transform="rotate(-45 32 32)" />
      </g>

      <g transform="rotate(-45 32 32)">
        {/* Trefoil lobes of the bow, each pierced */}
        {[
          [12.4, 32],
          [21, 22.6],
          [21, 41.4],
        ].map(([cx, cy], i) => (
          <g key={i}>
            <path
              d={`M ${cx} ${cy - 2.8} A 2.8 2.8 0 1 1 ${cx - 0.01} ${cy - 2.8} Z M ${cx} ${cy - 1} A 1 1 0 1 0 ${cx + 0.01} ${cy - 1} Z`}
              fill={brass}
              fillRule="evenodd"
            />
            <circle cx={cx} cy={cy} r="2.1" fill="none" stroke={engrave} strokeOpacity="0.45" strokeWidth="0.45" />
          </g>
        ))}

        {/* Bow ring with open window */}
        <path
          d="M 21 22.8 A 9.2 9.2 0 1 1 20.99 22.8 Z M 21 26 A 6 6 0 1 0 21.01 26 Z"
          fill={brass}
          fillRule="evenodd"
        />
        {/* Engraved inner channel of the ring */}
        <circle cx="21" cy="32" r="7.6" fill="none" stroke={engrave} strokeOpacity="0.5" strokeWidth="0.6" />
        <circle cx="21" cy="32" r="7.6" fill="none" stroke={tint} strokeOpacity="0.35" strokeWidth="0.4" strokeDasharray="0.8 1.6" />

        {/* Rosette spokes bridging the window */}
        {spokes.map((s, i) => (
          <line key={i} x1={s.x1} y1={s.y1} x2={s.x2} y2={s.y2} stroke={brass} strokeWidth="1.6" strokeLinecap="round" />
        ))}

        {/* Jewel setting and ledger-green stone */}
        <circle cx="21" cy="32" r="3.9" fill={brass} />
        <circle cx="21" cy="32" r="3.9" fill="none" stroke={engrave} strokeOpacity="0.55" strokeWidth="0.5" />
        <circle cx="21" cy="32" r="2.8" fill={`url(#fma-jewel-${uid})`} />
        <circle cx="20.1" cy="31.1" r="0.85" fill="#E8FFF4" opacity="0.85" />

        {/* Shaft */}
        <rect x="30" y="30.3" width="20" height="3.4" rx="1.3" fill={`url(#fma-shaft-${uid})`} />
        <line x1="32" y1="32.9" x2="49" y2="32.9" stroke={engrave} strokeOpacity="0.4" strokeWidth="0.5" />
        <line x1="32" y1="31" x2="48.6" y2="31" stroke={tint} strokeOpacity="0.75" strokeWidth="0.5" strokeLinecap="round" />

        {/* Collars where the bow meets the shaft */}
        <rect x="29.4" y="28.5" width="2.2" height="7" rx="1" fill={brass} />
        <rect x="33" y="29.3" width="1.6" height="5.4" rx="0.8" fill={brass} />
        <line x1="31.6" y1="29.2" x2="31.6" y2="34.8" stroke={engrave} strokeOpacity="0.5" strokeWidth="0.5" />
        <line x1="33" y1="29.8" x2="33" y2="34.2" stroke={engrave} strokeOpacity="0.4" strokeWidth="0.4" />

        {/* Bit with cut wards */}
        <path
          d="M 41.5 33 H 49.5 V 40.5 H 47.2 V 37.4 H 45.6 V 40.5 H 43.7 V 38.4 H 41.5 Z"
          fill={brass}
          stroke={engrave}
          strokeOpacity="0.35"
          strokeWidth="0.4"
          strokeLinejoin="round"
        />
        <line x1="42.2" y1="35.4" x2="48.8" y2="35.4" stroke={engrave} strokeOpacity="0.45" strokeWidth="0.5" />

        {/* Sheen along the top of the bow */}
        <path d="M 14.2 27.4 A 8.2 8.2 0 0 1 24.6 24.6" fill="none" stroke="#FFF8E8" strokeOpacity="0.7" strokeWidth="0.8" strokeLinecap="round" />
      </g>
    </FamilyTile>
  );
}
