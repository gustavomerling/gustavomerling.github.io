import { FamilyTile } from '../tiles/FamilyTile';
import type { AltMarkProps } from '../alt/types';
import { useSvgId } from './useSvgId';

/** Deadlines, refined: same calendar with a clock dial, now with binder rings, a glossy dial with ticks and an amber elapsed wedge. */
export function CalendarRefined({ size, palette, label }: AltMarkProps) {
  const uid = useSvgId();
  const tint = palette[0] ?? '#EDE9FE';
  const light = palette[1] ?? '#C4B5FD';
  const core = palette[2] ?? '#8B5CF6';
  const deep = palette[3] ?? '#5B21B6';
  const amber = palette[4] ?? '#F59E0B';
  const ticks = Array.from({ length: 12 }, (_, i) => i * 30);

  return (
    <FamilyTile family="tech" palette={palette} size={size} label={label}>
      <defs>
        <linearGradient id={`ca-body-${uid}`} x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0%" stopColor={core} />
          <stop offset="100%" stopColor="#6D3FE0" />
        </linearGradient>
        <linearGradient id={`ca-head-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7C3AED" />
          <stop offset="100%" stopColor={deep} />
        </linearGradient>
        <radialGradient id={`ca-dial-${uid}`} cx="0.4" cy="0.35" r="0.75">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor={tint} />
        </radialGradient>
      </defs>
      <rect x="13.6" y="17.6" width="38" height="35" rx="6" fill="#000000" opacity="0.16" />
      <rect x="13" y="16" width="38" height="35" rx="6" fill={`url(#ca-body-${uid})`} />
      <path d="M 13 22 A 6 6 0 0 1 19 16 H 45 A 6 6 0 0 1 51 22 V 25 H 13 Z" fill={`url(#ca-head-${uid})`} />
      <rect x="15" y="17.4" width="34" height="1.4" rx="0.7" fill="#ffffff" opacity="0.22" />
      {/* Binder rings with holes */}
      {[23.7, 40.3].map((x) => (
        <g key={x}>
          <circle cx={x} cy="20.5" r="2.4" fill="#2E1065" />
          <rect x={x - 2.2} y="10.8" width="4.4" height="9" rx="2.2" fill={light} />
          <rect x={x - 0.9} y="11.6" width="1.2" height="6" rx="0.6" fill="#ffffff" opacity="0.6" />
        </g>
      ))}
      {/* Dial */}
      <circle cx="32" cy="38.2" r="10.4" fill="#000000" opacity="0.15" />
      <circle cx="32" cy="37.5" r="10" fill={`url(#ca-dial-${uid})`} />
      <path d="M 32 37.5 L 32 28.5 A 9 9 0 0 1 40.7 39.8 Z" fill={amber} opacity="0.3" />
      {ticks.map((a) => {
        const rad = (a * Math.PI) / 180;
        const major = a % 90 === 0;
        return (
          <line
            key={a}
            x1={32 + 8.6 * Math.sin(rad)}
            y1={37.5 - 8.6 * Math.cos(rad)}
            x2={32 + (major ? 6.6 : 7.4) * Math.sin(rad)}
            y2={37.5 - (major ? 6.6 : 7.4) * Math.cos(rad)}
            stroke={deep}
            strokeWidth={major ? 1.4 : 0.8}
            strokeLinecap="round"
            opacity={major ? 0.8 : 0.45}
          />
        );
      })}
      <line x1="32" y1="37.5" x2="32" y2="31" stroke={deep} strokeWidth="2.4" strokeLinecap="round" />
      <line x1="32" y1="37.5" x2="38" y2="39.6" stroke={amber} strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="32" cy="37.5" r="1.9" fill={deep} />
      <circle cx="32" cy="37.5" r="0.8" fill={light} />
    </FamilyTile>
  );
}
