import { useId } from 'react';
import { FamilyTile } from '../tiles/FamilyTile';
import type { AltMarkProps } from './types';

/** Legacy Mobile: a tilted phone with a glowing lock ring on its screen and a pink notification bubble popping off the corner. */
export function MobileOsAlt({ size, palette, label }: AltMarkProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const tint = palette[0] ?? '#E0F2FE';
  const light = palette[1] ?? '#7DD3FC';
  const core = palette[2] ?? '#0EA5E9';
  const deep = palette[3] ?? '#075985';
  const accent = palette[4] ?? '#F472B6';

  return (
    <FamilyTile family="tech" palette={palette} size={size} label={label}>
      <defs>
        <linearGradient id={`mp-body-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#334155" />
          <stop offset="50%" stopColor="#1E293B" />
          <stop offset="100%" stopColor="#0B1220" />
        </linearGradient>
        <linearGradient id={`mp-screen-${uid}`} x1="0" y1="0" x2="0.35" y2="1">
          <stop offset="0%" stopColor={light} />
          <stop offset="50%" stopColor={core} />
          <stop offset="100%" stopColor={deep} />
        </linearGradient>
        <radialGradient id={`mp-glow-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.75" />
          <stop offset="55%" stopColor={tint} stopOpacity="0.35" />
          <stop offset="100%" stopColor={tint} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`mp-bubble-${uid}`} x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0%" stopColor="#FBCFE8" />
          <stop offset="45%" stopColor={accent} />
          <stop offset="100%" stopColor="#BE185D" />
        </linearGradient>
        <clipPath id={`mp-clip-${uid}`}>
          <rect x="22" y="13.2" width="20" height="38" rx="3.4" />
        </clipPath>
      </defs>

      <g transform="translate(32 33) rotate(-12) scale(0.9) translate(-32 -33)">
        {/* Drop shadow */}
        <rect x="20.8" y="11.6" width="24" height="44" rx="5.4" fill={deep} opacity="0.18" />
        {/* Side buttons */}
        <rect x="18.9" y="20" width="1.6" height="5" rx="0.8" fill="#475569" />
        <rect x="43.5" y="18" width="1.6" height="7.5" rx="0.8" fill="#475569" />
        {/* Body */}
        <rect x="20" y="10" width="24" height="44" rx="5.4" fill={`url(#mp-body-${uid})`} />
        <rect x="20.6" y="10.6" width="22.8" height="42.8" rx="4.9" fill="none" stroke="#FFFFFF" strokeOpacity="0.22" strokeWidth="0.7" />
        {/* Screen */}
        <g clipPath={`url(#mp-clip-${uid})`}>
          <rect x="22" y="13.2" width="20" height="38" fill={`url(#mp-screen-${uid})`} />
          <circle cx="32" cy="31" r="10" fill={`url(#mp-glow-${uid})`} />
          {/* Sheen */}
          <path d="M22 13.2 H35 L22 34 Z" fill="#FFFFFF" opacity="0.14" />
        </g>
        {/* Status pill */}
        <rect x="28.6" y="14.6" width="6.8" height="2" rx="1" fill="#0B1220" />
        {/* Lock ring */}
        <circle cx="32" cy="31" r="6.6" fill="none" stroke={tint} strokeOpacity="0.35" strokeWidth="2.8" />
        <circle cx="32" cy="31" r="6.6" fill="none" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" strokeDasharray="30 12" transform="rotate(-90 32 31)" />
        {/* Padlock */}
        <path d="M29.9 30.2 V28.6 A2.1 2.1 0 0 1 34.1 28.6 V30.2" fill="none" stroke="#FFFFFF" strokeWidth="1.2" strokeLinecap="round" />
        <rect x="28.9" y="30" width="6.2" height="4.4" rx="1" fill="#FFFFFF" />
        <circle cx="32" cy="31.9" r="0.7" fill={deep} />
        <rect x="31.65" y="32.1" width="0.7" height="1.3" rx="0.35" fill={deep} />
        {/* Pin dots */}
        {[27.5, 30.5, 33.5, 36.5].map((x, i) => (
          <circle key={x} cx={x} cy="42" r="0.9" fill="#FFFFFF" opacity={i < 2 ? 0.95 : 0.4} />
        ))}
        {/* Home bar */}
        <rect x="28" y="48.4" width="8" height="1.1" rx="0.55" fill="#FFFFFF" opacity="0.8" />
      </g>

      {/* Pop burst */}
      <g stroke={accent} strokeWidth="1.2" strokeLinecap="round">
        <line x1="39.4" y1="12.2" x2="38.2" y2="10.6" />
        <line x1="51.6" y1="22.4" x2="53.4" y2="23.2" />
        <line x1="50.6" y1="11.2" x2="52" y2="9.8" />
      </g>
      {/* Notification bubble */}
      <path d="M45.4 10.6 A6.4 6.4 0 1 1 41.6 21.3 L39.2 22.6 L40.1 19.8 A6.4 6.4 0 0 1 45.4 10.6 Z" fill={`url(#mp-bubble-${uid})`} stroke="#FFFFFF" strokeWidth="1.1" />
      <ellipse cx="43.8" cy="13.8" rx="2.4" ry="1.2" fill="#FFFFFF" opacity="0.5" transform="rotate(-25 43.8 13.8)" />
      {[43.6, 46.2, 48.8].map((x) => (
        <circle key={x} cx={x} cy="17.2" r="0.95" fill="#FFFFFF" />
      ))}
    </FamilyTile>
  );
}
