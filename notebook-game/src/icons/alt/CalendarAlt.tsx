import { useId } from 'react';
import { FamilyTile } from '../tiles/FamilyTile';
import type { AltMarkProps } from './types';

/** Deadlines: a stopwatch with a purple bezel ring and an amber wedge of elapsed time. */
export function CalendarAlt({ size, palette, label }: AltMarkProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const tint = palette[0] ?? '#EDE9FE';
  const light = palette[1] ?? '#C4B5FD';
  const core = palette[2] ?? '#8B5CF6';
  const deep = palette[3] ?? '#5B21B6';
  const accent = palette[4] ?? '#F59E0B';
  const cx = 32;
  const cy = 35;
  const wedgeR = 10.6;
  const sweep = (125 * Math.PI) / 180;
  const ex = cx + Math.sin(sweep) * wedgeR;
  const ey = cy - Math.cos(sweep) * wedgeR;
  const hx = cx + Math.sin(sweep) * 9.4;
  const hy = cy - Math.cos(sweep) * 9.4;
  const ticks = Array.from({ length: 12 }, (_, i) => (i * Math.PI) / 6);

  return (
    <FamilyTile family="tech" palette={palette} size={size} label={label}>
      <defs>
        <linearGradient id={`sw-ring-${uid}`} x1="0.2" y1="0" x2="0.8" y2="1">
          <stop offset="0%" stopColor={light} />
          <stop offset="45%" stopColor={core} />
          <stop offset="100%" stopColor={deep} />
        </linearGradient>
        <radialGradient id={`sw-face-${uid}`} cx="40%" cy="35%" r="75%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor={tint} />
        </radialGradient>
        <linearGradient id={`sw-wedge-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FCD34D" />
          <stop offset="100%" stopColor={accent} />
        </linearGradient>
        <linearGradient id={`sw-metal-${uid}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={deep} />
          <stop offset="50%" stopColor={core} />
          <stop offset="100%" stopColor={deep} />
        </linearGradient>
      </defs>

      {/* Crown and stem */}
      <rect x="30.4" y="15.4" width="3.2" height="4.4" fill={`url(#sw-metal-${uid})`} />
      <rect x="27.6" y="11.6" width="8.8" height="4.4" rx="1.6" fill={`url(#sw-metal-${uid})`} />
      <rect x="28.6" y="12.3" width="6.8" height="0.9" rx="0.45" fill="#FFFFFF" opacity="0.4" />
      {/* Side pusher */}
      <g transform={`rotate(45 ${cx} ${cy})`}>
        <rect x="30.6" y="15.8" width="2.8" height="4" fill={`url(#sw-metal-${uid})`} />
        <rect x="29.4" y="13.6" width="5.2" height="3" rx="1.1" fill={`url(#sw-metal-${uid})`} />
      </g>

      {/* Shadow */}
      <circle cx={cx} cy={cy + 1.4} r="16.4" fill={deep} opacity="0.18" />
      {/* Purple bezel ring */}
      <circle cx={cx} cy={cy} r="16.4" fill={`url(#sw-ring-${uid})`} />
      <path d={`M${cx - 13.4} ${cy - 6} A14.6 14.6 0 0 1 ${cx + 4} ${cy - 14.2}`} fill="none" stroke="#FFFFFF" strokeOpacity="0.5" strokeWidth="1.2" strokeLinecap="round" />
      {/* Face */}
      <circle cx={cx} cy={cy} r="12.6" fill={`url(#sw-face-${uid})`} stroke={deep} strokeOpacity="0.35" strokeWidth="0.8" />

      {/* Elapsed wedge */}
      <path d={`M${cx} ${cy} L${cx} ${cy - wedgeR} A${wedgeR} ${wedgeR} 0 0 1 ${ex} ${ey} Z`} fill={`url(#sw-wedge-${uid})`} opacity="0.9" />

      {/* Ticks */}
      {ticks.map((a, i) => {
        const r1 = i % 3 === 0 ? 9.4 : 10.4;
        return (
          <line
            key={i}
            x1={cx + Math.sin(a) * r1}
            y1={cy - Math.cos(a) * r1}
            x2={cx + Math.sin(a) * 11.6}
            y2={cy - Math.cos(a) * 11.6}
            stroke={deep}
            strokeWidth={i % 3 === 0 ? 1.3 : 0.8}
            strokeLinecap="round"
          />
        );
      })}

      {/* Hand */}
      <line x1={cx} y1={cy} x2={hx} y2={hy} stroke={deep} strokeWidth="1.6" strokeLinecap="round" />
      <line x1={cx} y1={cy} x2={cx - Math.sin(sweep) * 3} y2={cy + Math.cos(sweep) * 3} stroke={deep} strokeWidth="1.6" strokeLinecap="round" />
      <circle cx={cx} cy={cy} r="2.2" fill={deep} />
      <circle cx={cx} cy={cy} r="0.9" fill={accent} />
    </FamilyTile>
  );
}
