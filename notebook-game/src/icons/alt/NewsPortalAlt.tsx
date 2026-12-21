import { useId } from 'react';
import { FamilyTile } from '../tiles/FamilyTile';
import type { AltMarkProps } from './types';

/** Headlines, option C: vintage slatted broadcast microphone on an ochre yoke and stand, radiating air waves. */
export function NewsPortalAlt({ size, palette, label }: AltMarkProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const tint = palette[0] ?? '#F5F0E6';
  const light = palette[1] ?? '#D6C8AE';
  const accent = palette[4] ?? '#B45309';
  const ink = '#1E0F0C';

  const cx = 32;
  const cy = 23.5;
  const arc = (r: number, side: 1 | -1) => {
    const a = (22 * Math.PI) / 180;
    const dx = r * Math.cos(a) * side;
    const dy = r * Math.sin(a);
    return `M ${cx + dx} ${cy - dy} A ${r} ${r} 0 0 ${side === 1 ? 1 : 0} ${cx + dx} ${cy + dy}`;
  };

  return (
    <FamilyTile family="media" palette={palette} size={size} label={label}>
      <defs>
        <linearGradient id={`npa-metal-${uid}`} x1="0" y1="0" x2="1" y2="0.3">
          <stop offset="0%" stopColor={light} />
          <stop offset="35%" stopColor="#FFFBF2" />
          <stop offset="70%" stopColor={tint} />
          <stop offset="100%" stopColor="#9C8E78" />
        </linearGradient>
        <linearGradient id={`npa-grille-${uid}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#3A2A22" />
          <stop offset="45%" stopColor="#6B5A4C" />
          <stop offset="100%" stopColor="#2A1C16" />
        </linearGradient>
        <linearGradient id={`npa-yoke-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F0B868" />
          <stop offset="50%" stopColor={accent} />
          <stop offset="100%" stopColor="#6A2F05" />
        </linearGradient>
        <clipPath id={`npa-clip-${uid}`}>
          <rect x="23.8" y="13.3" width="16.4" height="20.4" rx="8.2" />
        </clipPath>
      </defs>

      {/* Air waves */}
      <g fill="none" strokeLinecap="round" stroke={tint}>
        <path d={arc(15, 1)} strokeWidth="2" strokeOpacity="0.9" />
        <path d={arc(19, 1)} strokeWidth="2" strokeOpacity="0.5" />
        <path d={arc(15, -1)} strokeWidth="2" strokeOpacity="0.9" />
        <path d={arc(19, -1)} strokeWidth="2" strokeOpacity="0.5" />
      </g>

      {/* Stand: base, neck, collar */}
      <ellipse cx="32.8" cy="52" rx="9.8" ry="1.2" fill="#000000" opacity="0.35" />
      <path d="M 22.5 51.8 Q 22.5 46.8 32 46.8 Q 41.5 46.8 41.5 51.8 Z" fill={`url(#npa-metal-${uid})`} />
      <path d="M 24.4 49.4 Q 26 47.8 32 47.7" fill="none" stroke="#FFFFFF" strokeOpacity="0.7" strokeWidth="0.6" strokeLinecap="round" />
      <rect x="30.5" y="36.6" width="3" height="10.6" fill={`url(#npa-metal-${uid})`} />
      <rect x="29.4" y="41" width="5.2" height="2" rx="0.8" fill={`url(#npa-yoke-${uid})`} />

      {/* Yoke cradling the capsule */}
      <path d="M 19.6 22 V 25 A 12.4 12.4 0 0 0 44.4 25 V 22" fill="none" stroke="#000000" strokeOpacity="0.35" strokeWidth="3" transform="translate(0.5 0.8)" />
      <path d="M 19.6 22 V 25 A 12.4 12.4 0 0 0 44.4 25 V 22" fill="none" stroke={`url(#npa-yoke-${uid})`} strokeWidth="2.8" />

      {/* Capsule: shadow, chrome shell, slatted grille */}
      <rect x="22.8" y="12.4" width="20" height="24" rx="10" fill="#000000" opacity="0.35" />
      <rect x="22" y="11.5" width="20" height="24" rx="10" fill={`url(#npa-metal-${uid})`} />
      <rect x="23.8" y="13.3" width="16.4" height="20.4" rx="8.2" fill={`url(#npa-grille-${uid})`} />
      <g clipPath={`url(#npa-clip-${uid})`}>
        {[14.6, 16.6, 18.6, 20.6, 22.6, 24.6, 26.6, 28.6, 30.6, 32.6].map((y) => (
          <rect key={y} x="23.8" y={y} width="16.4" height="1.05" fill={`url(#npa-metal-${uid})`} opacity="0.9" />
        ))}
        {/* Center spine */}
        <rect x="30.5" y="13" width="3" height="21" fill={`url(#npa-metal-${uid})`} />
        <line x1="31.2" y1="13" x2="31.2" y2="34" stroke="#FFFFFF" strokeOpacity="0.8" strokeWidth="0.5" />
        {/* Sheen */}
        <path d="M 23.8 13 H 29 Q 25.6 22 26.6 34 H 23.8 Z" fill="#FFFFFF" opacity="0.18" />
      </g>
      <rect x="23.8" y="13.3" width="16.4" height="20.4" rx="8.2" fill="none" stroke={ink} strokeOpacity="0.5" strokeWidth="0.5" />

      {/* Yoke pivot screws */}
      {[19.6, 44.4].map((x) => (
        <g key={x}>
          <circle cx={x} cy="22" r="2.3" fill={`url(#npa-yoke-${uid})`} />
          <circle cx={x} cy="22" r="0.9" fill={ink} />
        </g>
      ))}
    </FamilyTile>
  );
}
