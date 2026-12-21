import { FamilyTile } from '../tiles/FamilyTile';
import type { AltMarkProps } from '../alt/types';
import { useSvgId } from './useSvgId';

/** LeMail, refined: same open envelope and rising letter, with depth on the flaps, a glossy wax seal and a glowing unread dot. */
export function EmailRefined({ size, palette, label }: AltMarkProps) {
  const uid = useSvgId();
  const tint = palette[0] ?? '#FEE2E2';
  const light = palette[1] ?? '#FCA5A5';
  const core = palette[2] ?? '#EF4444';
  const deep = palette[3] ?? '#991B1B';
  const amber = palette[4] ?? '#F59E0B';

  return (
    <FamilyTile family="tech" palette={palette} size={size} label={label}>
      <defs>
        <linearGradient id={`em-env-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={core} />
          <stop offset="100%" stopColor={deep} />
        </linearGradient>
        <linearGradient id={`em-back-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#6E1212" />
          <stop offset="100%" stopColor={deep} />
        </linearGradient>
        <linearGradient id={`em-paper-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor={tint} />
        </linearGradient>
        <radialGradient id={`em-seal-${uid}`} cx="0.35" cy="0.3" r="0.8">
          <stop offset="0%" stopColor={core} />
          <stop offset="100%" stopColor="#5E0F0F" />
        </radialGradient>
      </defs>
      <ellipse cx="32" cy="52.4" rx="20" ry="2.2" fill="#000000" opacity="0.12" />
      {/* Open back flap */}
      <path d="M 11 29 L 32 14.5 L 53 29 Z" fill={`url(#em-back-${uid})`} />
      {/* Letter rising out, with its own shadow and a fold line */}
      <rect x="17.6" y="18.4" width="30" height="24" rx="2.4" fill="#000000" opacity="0.18" />
      <rect x="17" y="17.5" width="30" height="24" rx="2.4" fill={`url(#em-paper-${uid})`} />
      <rect x="21" y="22" width="15" height="2.2" rx="1.1" fill={core} opacity="0.75" />
      <rect x="21" y="26.4" width="22" height="2.2" rx="1.1" fill={light} />
      <rect x="21" y="30.4" width="18" height="2.2" rx="1.1" fill={light} opacity="0.7" />
      {/* Front pocket with side folds and a top lip highlight */}
      <path d="M 11 29 L 32 42 L 53 29 V 46 A 5 5 0 0 1 48 51 H 16 A 5 5 0 0 1 11 46 Z" fill={`url(#em-env-${uid})`} />
      <path d="M 11 29 L 32 42 L 53 29" fill="none" stroke={light} strokeWidth="1.2" strokeOpacity="0.8" strokeLinejoin="round" />
      <path d="M 11.8 49.6 L 27 38.6 M 52.2 49.6 L 37 38.6" stroke={tint} strokeWidth="1.8" strokeLinecap="round" opacity="0.35" />
      {/* Wax seal: drips, gloss and pressed heart */}
      <path d="M 26.6 43.4 C 25.4 46.6 27 48.4 28.2 47.2 Z" fill="#5E0F0F" />
      <circle cx="32" cy="41.4" r="6.4" fill={`url(#em-seal-${uid})`} stroke={light} strokeWidth="1.1" />
      <circle cx="32" cy="41.4" r="4.6" fill="none" stroke="#000000" strokeOpacity="0.2" strokeWidth="0.8" />
      <path d="M 32 44.6 L 28.9 41.6 A 1.9 1.9 0 0 1 32 39.1 A 1.9 1.9 0 0 1 35.1 41.6 Z" fill={tint} />
      <path d="M 28 38.6 A 4.6 4.6 0 0 1 31 36.6" fill="none" stroke="#ffffff" strokeOpacity="0.6" strokeWidth="1" strokeLinecap="round" />
      {/* Unread dot with halo */}
      <circle cx="50.5" cy="15.5" r="6.2" fill={amber} opacity="0.22" />
      <circle cx="50.5" cy="15.5" r="4.2" fill={amber} stroke="#ffffff" strokeWidth="1.1" />
    </FamilyTile>
  );
}
