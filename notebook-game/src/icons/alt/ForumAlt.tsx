import { useId } from 'react';
import { FamilyTile } from '../tiles/FamilyTile';
import type { AltMarkProps } from './types';

/** Forum, option C: three indented thread cards joined by reply arrows, the top post marked in ochre with a hooded faceless avatar. */
export function ForumAlt({ size, palette, label }: AltMarkProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const tint = palette[0] ?? '#F5F0E6';
  const light = palette[1] ?? '#C4B5FD';
  const core = palette[2] ?? '#6D28D9';
  const deep = palette[3] ?? '#3B0764';
  const accent = palette[4] ?? '#A16207';
  const ink = '#1A0B2E';

  const replies = [
    { x: 19, y: 28.6, w: 33, h: 10.4, fade: 0.9, from: 15.4, fromY: 25.6 },
    { x: 27, y: 41.6, w: 25, h: 9.6, fade: 0.78, from: 23.4, fromY: 39 },
  ];

  return (
    <FamilyTile family="media" palette={palette} size={size} label={label}>
      <defs>
        <linearGradient id={`foa-card-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFCF5" />
          <stop offset="100%" stopColor={tint} />
        </linearGradient>
        <linearGradient id={`foa-hood-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={light} />
          <stop offset="100%" stopColor={core} />
        </linearGradient>
        <clipPath id={`foa-av-${uid}`}>
          <circle cx="18.4" cy="18.6" r="4.6" />
        </clipPath>
      </defs>

      {/* Reply connectors with arrowheads */}
      <g fill="none" stroke={light} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        {replies.map((r) => {
          const my = r.y + r.h / 2;
          return (
            <g key={r.y}>
              <path d={`M ${r.from} ${r.fromY} V ${my - 2.2} Q ${r.from} ${my} ${r.from + 2.2} ${my} H ${r.x - 1.4}`} />
              <path d={`M ${r.x - 3.4} ${my - 1.8} L ${r.x - 1.2} ${my} L ${r.x - 3.4} ${my + 1.8}`} />
            </g>
          );
        })}
      </g>

      {/* Reply cards */}
      {replies.map((r, i) => (
        <g key={r.y} opacity={r.fade}>
          <rect x={r.x} y={r.y + 1.2} width={r.w} height={r.h} rx="2.4" fill="#000000" opacity="0.3" />
          <rect x={r.x} y={r.y} width={r.w} height={r.h} rx="2.4" fill={`url(#foa-card-${uid})`} />
          <circle cx={r.x + 4.4} cy={r.y + r.h / 2} r="2.4" fill={light} />
          <circle cx={r.x + 4.4} cy={r.y + r.h / 2} r="2.4" fill="none" stroke={core} strokeOpacity="0.5" strokeWidth="0.5" />
          <rect x={r.x + 8.6} y={r.y + 2.8} width={r.w - 12.6} height="1.6" rx="0.6" fill={ink} opacity="0.7" />
          <rect x={r.x + 8.6} y={r.y + 5.8} width={(r.w - 12.6) * (i === 0 ? 0.7 : 0.55)} height="1.3" rx="0.6" fill={ink} opacity="0.4" />
        </g>
      ))}

      {/* Top post, highlighted */}
      <rect x="11" y="13.2" width="36" height="13.4" rx="2.6" fill="#000000" opacity="0.35" />
      <rect x="11" y="12" width="36" height="13.4" rx="2.6" fill={`url(#foa-card-${uid})`} />
      <path d="M 13.6 12 H 14.6 V 25.4 H 13.6 A 2.6 2.6 0 0 1 11 22.8 V 14.6 A 2.6 2.6 0 0 1 13.6 12 Z" fill={accent} />
      <rect x="11.5" y="12.5" width="35" height="12.4" rx="2.2" fill="none" stroke={accent} strokeWidth="1" />

      {/* Hooded anonymous avatar */}
      <circle cx="18.4" cy="18.6" r="4.6" fill={deep} />
      <g clipPath={`url(#foa-av-${uid})`}>
        <path d="M 14.4 24 Q 14 14.6 18.4 14.3 Q 22.8 14.6 22.4 24 Z" fill={`url(#foa-hood-${uid})`} />
        <ellipse cx="18.4" cy="19.3" rx="1.9" ry="2.4" fill="#07030E" />
        <circle cx="17.7" cy="19" r="0.35" fill={tint} />
        <circle cx="19.1" cy="19" r="0.35" fill={tint} />
        <path d="M 16.6 15.6 Q 18.4 14.8 20.2 15.6" fill="none" stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="0.5" />
      </g>
      <circle cx="18.4" cy="18.6" r="4.6" fill="none" stroke={accent} strokeWidth="0.8" />

      {/* Post copy */}
      <rect x="25.4" y="15.4" width="18" height="2" rx="0.7" fill={ink} opacity="0.85" />
      <rect x="25.4" y="19.4" width="14" height="1.5" rx="0.6" fill={ink} opacity="0.45" />
      <rect x="25.4" y="22.1" width="9" height="1.5" rx="0.6" fill={ink} opacity="0.45" />
    </FamilyTile>
  );
}
