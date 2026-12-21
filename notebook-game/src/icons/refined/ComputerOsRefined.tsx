import { FamilyTile } from '../tiles/FamilyTile';
import type { AltMarkProps } from '../alt/types';
import { useSvgId } from './useSvgId';

/** Legacy OS, refined: same rising sun over the taskbar, with a glow, tapered rays and a glassy taskbar. */
export function ComputerOsRefined({ size, palette, label }: AltMarkProps) {
  const uid = useSvgId();
  const tint = palette[0] ?? '#FEF3C7';
  const light = palette[1] ?? '#FBBF24';
  const core = palette[2] ?? '#F59E0B';
  const deep = palette[3] ?? '#B45309';
  const navy = palette[4] ?? '#1E3A8A';
  const rays = [-90, -135, -45, -180, 0, -112.5, -67.5, -157.5, -22.5];

  return (
    <FamilyTile family="tech" palette={palette} size={size} label={label}>
      <defs>
        <linearGradient id={`co-sun-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFF7D6" />
          <stop offset="35%" stopColor={light} />
          <stop offset="100%" stopColor={deep} />
        </linearGradient>
        <radialGradient id={`co-glow-${uid}`} cx="0.5" cy="1" r="0.75">
          <stop offset="0%" stopColor={light} stopOpacity="0.55" />
          <stop offset="100%" stopColor={light} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`co-bar-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3355B0" />
          <stop offset="100%" stopColor={navy} />
        </linearGradient>
      </defs>
      <ellipse cx="32" cy="38" rx="22" ry="17" fill={`url(#co-glow-${uid})`} />
      {/* Tapered rays: long on the main axes, short in between */}
      {rays.map((a, i) => {
        const long = i < 5;
        const r1 = 15.5;
        const r2 = long ? 22.5 : 19.6;
        const rad = (a * Math.PI) / 180;
        return (
          <line
            key={a}
            x1={32 + r1 * Math.cos(rad)}
            y1={37 + r1 * Math.sin(rad)}
            x2={32 + r2 * Math.cos(rad)}
            y2={37 + r2 * Math.sin(rad)}
            stroke={long ? core : light}
            strokeWidth={long ? 3.2 : 2.2}
            strokeLinecap="round"
          />
        );
      })}
      {/* Half sun with a soft inner highlight */}
      <path d="M 19.8 37 A 12.2 12.2 0 0 1 44.2 37 Z" fill={`url(#co-sun-${uid})`} />
      <path d="M 24.2 32.2 A 8.4 8.4 0 0 1 31 28.4" fill="none" stroke="#ffffff" strokeOpacity="0.7" strokeWidth="1.8" strokeLinecap="round" />
      {/* Taskbar: shadow, glass body, top sheen, start pill, tray icons */}
      <rect x="12.6" y="40.6" width="38.8" height="10" rx="3.4" fill="#000000" opacity="0.18" />
      <rect x="12.6" y="39.2" width="38.8" height="10" rx="3.4" fill={`url(#co-bar-${uid})`} />
      <rect x="14" y="40.1" width="36" height="1.6" rx="0.8" fill="#ffffff" opacity="0.2" />
      <rect x="16.6" y="42.6" width="11.4" height="3.4" rx="1.7" fill={tint} />
      <circle cx="39.6" cy="44.3" r="1.5" fill={tint} opacity="0.55" />
      <circle cx="44.6" cy="44.3" r="1.9" fill={light} />
    </FamilyTile>
  );
}
