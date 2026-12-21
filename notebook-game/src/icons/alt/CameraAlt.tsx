import { useId } from 'react';
import { FamilyTile } from '../tiles/FamilyTile';
import type { AltMarkProps } from './types';

/** Camera: a big lens seen head-on, knurled barrel, layered glass rings, aperture blades and reflections. */
export function CameraAlt({ size, palette, label }: AltMarkProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const tint = palette[0] ?? '#E2E8F0';
  const light = palette[1] ?? '#CBD5E1';
  const core = palette[2] ?? '#475569';
  const deep = palette[3] ?? '#0F172A';

  const blades = Array.from({ length: 6 }, (_, i) => {
    const a = (i * Math.PI) / 3 + Math.PI / 6;
    return `${(32 + 5.6 * Math.cos(a)).toFixed(2)},${(32 + 5.6 * Math.sin(a)).toFixed(2)}`;
  }).join(' ');

  return (
    <FamilyTile family="tech" palette={palette} size={size} label={label}>
      <defs>
        <linearGradient id={`cm-barrel-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={core} />
          <stop offset="50%" stopColor="#1E293B" />
          <stop offset="100%" stopColor={deep} />
        </linearGradient>
        <linearGradient id={`cm-metal-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={tint} />
          <stop offset="45%" stopColor={light} />
          <stop offset="100%" stopColor={core} />
        </linearGradient>
        <radialGradient id={`cm-glass-${uid}`} cx="45%" cy="40%" r="65%">
          <stop offset="0%" stopColor="#3B4A7A" />
          <stop offset="45%" stopColor="#1E1B4B" />
          <stop offset="85%" stopColor="#0B1020" />
          <stop offset="100%" stopColor="#020617" />
        </radialGradient>
        <linearGradient id={`cm-coat-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#22D3EE" />
          <stop offset="100%" stopColor="#A855F7" />
        </linearGradient>
      </defs>

      {/* Drop shadow */}
      <circle cx="32.6" cy="33.6" r="21.5" fill={deep} opacity="0.18" />

      {/* Outer barrel with knurled grip */}
      <circle cx="32" cy="32" r="21.5" fill={`url(#cm-barrel-${uid})`} />
      <circle cx="32" cy="32" r="19.6" fill="none" stroke={light} strokeOpacity="0.35" strokeWidth="2.2" strokeDasharray="1 1.4" />

      {/* Polished metal ring */}
      <circle cx="32" cy="32" r="17.2" fill={`url(#cm-metal-${uid})`} />
      <circle cx="32" cy="32" r="15.4" fill={deep} />
      <circle cx="32" cy="32" r="15.4" fill="none" stroke={core} strokeWidth="0.8" />

      {/* Glass */}
      <circle cx="32" cy="32" r="13.4" fill={`url(#cm-glass-${uid})`} />
      <circle cx="32" cy="32" r="10.6" fill="none" stroke="#475569" strokeOpacity="0.55" strokeWidth="0.8" />
      <circle cx="32" cy="32" r="8" fill="none" stroke="#334155" strokeOpacity="0.6" strokeWidth="0.6" />

      {/* Aperture blades */}
      <polygon points={blades} fill="#020617" stroke="#334155" strokeWidth="0.6" />
      <g stroke="#334155" strokeWidth="0.5" strokeOpacity="0.8">
        {Array.from({ length: 6 }, (_, i) => {
          const a = (i * Math.PI) / 3 + Math.PI / 6;
          const b = a + Math.PI / 3;
          return (
            <line
              key={i}
              x1={(32 + 5.6 * Math.cos(a)).toFixed(2)}
              y1={(32 + 5.6 * Math.sin(a)).toFixed(2)}
              x2={(32 + 8 * Math.cos(b)).toFixed(2)}
              y2={(32 + 8 * Math.sin(b)).toFixed(2)}
            />
          );
        })}
      </g>

      {/* Coating reflections */}
      <path d="M22.4 26 A 11 11 0 0 1 30 21.2" fill="none" stroke={`url(#cm-coat-${uid})`} strokeWidth="1.6" strokeLinecap="round" opacity="0.85" />
      <path d="M41.6 38 A 11 11 0 0 1 36 42.6" fill="none" stroke="#A855F7" strokeWidth="1.2" strokeLinecap="round" opacity="0.7" />

      {/* Glints */}
      <ellipse cx="26.6" cy="27" rx="3.6" ry="2.1" transform="rotate(-40 26.6 27)" fill="#FFFFFF" opacity="0.85" />
      <circle cx="30.6" cy="24.4" r="1" fill="#FFFFFF" opacity="0.8" />
      <circle cx="38.2" cy="38.6" r="1.3" fill="#FFFFFF" opacity="0.5" />

      {/* Rim highlight */}
      <path d="M14.8 26 A 18.5 18.5 0 0 1 26 13.8" fill="none" stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="1.1" strokeLinecap="round" />
    </FamilyTile>
  );
}
