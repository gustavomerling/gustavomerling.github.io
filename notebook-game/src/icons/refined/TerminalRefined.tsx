import { FamilyTile } from '../tiles/FamilyTile';
import type { AltMarkProps } from '../alt/types';
import { useSvgId } from './useSvgId';

/** Terminal, refined: same window with prompt and cursor, now with traffic-light dots, faint scanlines, a code line and a glowing green prompt. */
export function TerminalRefined({ size, palette, label }: AltMarkProps) {
  const uid = useSvgId();
  const tint = palette[0] ?? '#F1F5F9';
  const light = palette[1] ?? '#94A3B8';
  const core = palette[2] ?? '#475569';
  const green = palette[4] ?? '#22C55E';

  return (
    <FamilyTile family="tech" palette={palette} size={size} label={label}>
      <defs>
        <linearGradient id={`te-screen-${uid}`} x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0%" stopColor="#273449" />
          <stop offset="100%" stopColor="#0F172A" />
        </linearGradient>
        <linearGradient id={`te-bar-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#64748B" />
          <stop offset="100%" stopColor={core} />
        </linearGradient>
        <clipPath id={`te-clip-${uid}`}>
          <rect x="10.5" y="22.8" width="43" height="26.7" />
        </clipPath>
        <filter id={`te-glow-${uid}`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="1.2" />
        </filter>
      </defs>
      <rect x="11.1" y="16" width="43" height="35" rx="6" fill="#000000" opacity="0.18" />
      <rect x="10.5" y="14.5" width="43" height="35" rx="6" fill={`url(#te-screen-${uid})`} />
      <path d="M 10.5 20.5 A 6 6 0 0 1 16.5 14.5 H 47.5 A 6 6 0 0 1 53.5 20.5 V 22.8 H 10.5 Z" fill={`url(#te-bar-${uid})`} />
      <rect x="13" y="15.4" width="38" height="1.2" rx="0.6" fill="#ffffff" opacity="0.25" />
      <circle cx="16.4" cy="18.7" r="1.6" fill="#F87171" />
      <circle cx="21.2" cy="18.7" r="1.6" fill="#FBBF24" />
      <circle cx="26" cy="18.7" r="1.6" fill={green} />
      {/* Scanlines */}
      <g clipPath={`url(#te-clip-${uid})`} stroke="#ffffff" strokeOpacity="0.04" strokeWidth="0.8">
        {[25, 28, 31, 34, 37, 40, 43, 46].map((y) => (
          <line key={y} x1="10" y1={y} x2="54" y2={y} />
        ))}
      </g>
      <rect x="15.4" y="26.2" width="16" height="1.8" rx="0.9" fill={light} opacity="0.45" />
      {/* Glowing prompt and cursor */}
      <path d="M 17.6 31 L 25.2 36.8 L 17.6 42.6" fill="none" stroke={green} strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" filter={`url(#te-glow-${uid})`} opacity="0.6" />
      <path d="M 17.6 31 L 25.2 36.8 L 17.6 42.6" fill="none" stroke={green} strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="29.6" y="38.2" width="13.8" height="4.4" rx="1.2" fill={tint} />
      <rect x="29.6" y="38.2" width="13.8" height="1.4" rx="0.7" fill="#ffffff" />
    </FamilyTile>
  );
}
