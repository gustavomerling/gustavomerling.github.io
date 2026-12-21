import { useId } from 'react';
import { FamilyTile } from '../tiles/FamilyTile';
import type { AltMarkProps } from './types';

/** LeMail: a folded paper plane in flight, trailing a dashed amber loop. */
export function EmailAlt({ size, palette, label }: AltMarkProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const tint = palette[0] ?? '#FEE2E2';
  const light = palette[1] ?? '#FCA5A5';
  const core = palette[2] ?? '#EF4444';
  const deep = palette[3] ?? '#991B1B';
  const accent = palette[4] ?? '#F59E0B';

  return (
    <FamilyTile family="tech" palette={palette} size={size} label={label}>
      <defs>
        <linearGradient id={`pp-wing-${uid}`} x1="1" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="70%" stopColor={tint} />
          <stop offset="100%" stopColor={light} />
        </linearGradient>
        <linearGradient id={`pp-keel-${uid}`} x1="1" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={core} />
          <stop offset="100%" stopColor={deep} />
        </linearGradient>
        <linearGradient id={`pp-low-${uid}`} x1="1" y1="0" x2="0.2" y2="1">
          <stop offset="0%" stopColor={light} />
          <stop offset="100%" stopColor={core} />
        </linearGradient>
        <linearGradient id={`pp-trail-${uid}`} x1="1" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={accent} />
          <stop offset="100%" stopColor={accent} stopOpacity="0.35" />
        </linearGradient>
      </defs>

      {/* Dashed flight trail */}
      <path
        d="M25 43 C19 48 12.5 48.5 12 44 C11.6 40.4 16.6 39 18.6 42.4 C20.2 45.2 17 50.6 11 52"
        fill="none"
        stroke={`url(#pp-trail-${uid})`}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeDasharray="2.6 2.4"
      />

      {/* Plane shadow */}
      <path d="M52 15.6 L14 30.6 L26 35.6 L29.6 46.6 L33.6 39 L42.6 43.4 Z" fill={deep} opacity="0.14" />

      {/* Lower wing */}
      <path d="M51 13.8 L31.2 36.6 L41.4 41.4 Z" fill={`url(#pp-low-${uid})`} />
      {/* Keel fold */}
      <path d="M51 13.8 L24.6 33.8 L28.2 44.6 L31.2 36.6 Z" fill={`url(#pp-keel-${uid})`} />
      <path d="M51 13.8 L28.2 44.6" stroke="#FFFFFF" strokeOpacity="0.2" strokeWidth="0.6" />
      {/* Upper wing */}
      <path d="M51 13.8 L12.4 28.8 L24.6 33.8 Z" fill={`url(#pp-wing-${uid})`} stroke={core} strokeOpacity="0.35" strokeWidth="0.6" strokeLinejoin="round" />
      {/* Crease and sheen */}
      <path d="M51 13.8 L18.6 31.2" stroke={light} strokeWidth="0.8" strokeLinecap="round" />
      <path d="M45 17.6 L22 27.6" stroke="#FFFFFF" strokeWidth="1.1" strokeLinecap="round" opacity="0.9" />

      {/* Amber glint at the nose */}
      <path d="M51 10 L51.7 12.4 L54 13.1 L51.7 13.8 L51 16.2 L50.3 13.8 L48 13.1 L50.3 12.4 Z" fill={accent} />
    </FamilyTile>
  );
}
