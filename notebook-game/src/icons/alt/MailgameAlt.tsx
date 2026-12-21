import { useId } from 'react';
import { FamilyTile } from '../tiles/FamilyTile';
import type { AltMarkProps } from './types';

/** Email game: a blue envelope with a check mark on its front and a bullseye target badge on its corner. */
export function MailgameAlt({ size, palette, label }: AltMarkProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const tint = palette[0] ?? '#DBEAFE';
  const light = palette[1] ?? '#93C5FD';
  const core = palette[2] ?? '#2563EB';
  const deep = palette[3] ?? '#1E3A8A';
  const accent = palette[4] ?? '#2563EB';

  const bx = 44;
  const by = 21;

  return (
    <FamilyTile family="tech" palette={palette} size={size} label={label}>
      <defs>
        <linearGradient id={`mg-paper-${uid}`} x1="0" y1="0" x2="0.2" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor={tint} />
        </linearGradient>
        <linearGradient id={`mg-flap-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={light} />
          <stop offset="100%" stopColor={core} />
        </linearGradient>
        <radialGradient id={`mg-ring-${uid}`} cx="40%" cy="35%" r="70%">
          <stop offset="0%" stopColor={light} />
          <stop offset="50%" stopColor={accent} />
          <stop offset="100%" stopColor={deep} />
        </radialGradient>
      </defs>

      {/* Envelope shadow + body */}
      <rect x="11.2" y="25.4" width="36" height="25" rx="3.4" fill={deep} opacity="0.18" />
      <rect x="10" y="24" width="36" height="25" rx="3.4" fill={`url(#mg-paper-${uid})`} stroke={deep} strokeOpacity="0.55" strokeWidth="1" />
      {/* Side folds */}
      <path d="M11 48 L23.5 37.5 M45 48 L32.5 37.5" stroke={light} strokeWidth="1" strokeLinecap="round" />
      {/* Flap */}
      <path d="M11.2 25.2 L28 38.2 L44.8 25.2 Z" fill={`url(#mg-flap-${uid})`} stroke={deep} strokeOpacity="0.55" strokeWidth="0.9" strokeLinejoin="round" />
      <path d="M13.6 25.8 L28 36.6" stroke="#FFFFFF" strokeOpacity="0.55" strokeWidth="0.8" strokeLinecap="round" />

      {/* Check mark on the front */}
      <path d="M22.5 43 L26.4 46.4 L33.6 39.6" fill="none" stroke="#FFFFFF" strokeWidth="4.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M22.5 43 L26.4 46.4 L33.6 39.6" fill="none" stroke={deep} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />

      {/* Bullseye badge */}
      <circle cx={bx + 0.6} cy={by + 1.2} r="10.2" fill={deep} opacity="0.2" />
      <circle cx={bx} cy={by} r="10.2" fill="#FFFFFF" />
      <circle cx={bx} cy={by} r="9" fill={`url(#mg-ring-${uid})`} />
      <circle cx={bx} cy={by} r="6.6" fill="#FFFFFF" />
      <circle cx={bx} cy={by} r="4.4" fill={core} />
      <circle cx={bx} cy={by} r="2.2" fill="#FFFFFF" />
      <circle cx={bx} cy={by} r="1.1" fill={deep} />
      <path d={`M ${bx - 7.2} ${by - 3.4} A 8 8 0 0 1 ${bx - 2.6} ${by - 7.6}`} fill="none" stroke="#FFFFFF" strokeOpacity="0.6" strokeWidth="1" strokeLinecap="round" />
    </FamilyTile>
  );
}
