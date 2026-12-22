import { memo, useId, useMemo } from 'react';
import { RIDGES, SUN_POS, WALL, WALL_PALETTES, starField, type WallTheme } from './wallpaperScene';

interface WallpaperProps {
  theme: WallTheme;
  className?: string;
}

// Layered mountain landscape at dawn, dusk or night: the wallpaper of both Legacy systems.
export const Wallpaper = memo(function Wallpaper({ theme, className = '' }: WallpaperProps) {
  const p = WALL_PALETTES[theme];
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const stars = useMemo(() => starField(p.stars), [p.stars]);
  const id = (name: string) => `${uid}-${name}`;
  const isNight = theme === 'night';

  return (
    <svg
      className={`sh-wallpaper ${className}`}
      viewBox={`0 0 ${WALL.w} ${WALL.h}`}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden
    >
      <defs>
        <linearGradient id={id('sky')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={p.sky[0]} />
          <stop offset="0.48" stopColor={p.sky[1]} />
          <stop offset="0.72" stopColor={p.sky[2]} />
        </linearGradient>
        <radialGradient id={id('glow')} cx={SUN_POS.x} cy={SUN_POS.y} r="520" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor={p.glow} stopOpacity={isNight ? 0.45 : 0.85} />
          <stop offset="0.35" stopColor={p.glow} stopOpacity={isNight ? 0.14 : 0.3} />
          <stop offset="1" stopColor={p.glow} stopOpacity="0" />
        </radialGradient>
        <radialGradient id={id('sun')} cx="0.5" cy="0.42" r="0.6">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor={p.sun} />
        </radialGradient>
        <linearGradient id={id('haze')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={p.haze} stopOpacity="0" />
          <stop offset="1" stopColor={p.haze} stopOpacity={isNight ? 0.18 : 0.42} />
        </linearGradient>
        {p.ridges.map((c, i) => (
          <linearGradient key={c} id={id(`r${i}`)} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={c} />
            <stop offset="1" stopColor={p.ridges[Math.min(3, i + 1)]} />
          </linearGradient>
        ))}
      </defs>

      <rect width={WALL.w} height={WALL.h} fill={`url(#${id('sky')})`} />
      {stars.map((s, i) => (
        <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="#fff" opacity={s.o} />
      ))}
      <rect width={WALL.w} height={WALL.h} fill={`url(#${id('glow')})`} />
      <circle cx={SUN_POS.x} cy={SUN_POS.y - 40} r={isNight ? 46 : 74} fill={`url(#${id('sun')})`} />

      {RIDGES.map((d, i) => (
        <g key={i}>
          <path d={d} fill={`url(#${id(`r${i}`)})`} />
          {i < 3 && <rect y={560 + i * 90} width={WALL.w} height={WALL.h} fill={`url(#${id('haze')})`} opacity={0.6 - i * 0.15} />}
        </g>
      ))}
    </svg>
  );
});
