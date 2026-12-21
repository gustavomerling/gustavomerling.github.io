import { useId } from 'react';
import { FamilyTile } from '../tiles/FamilyTile';
import type { AltMarkProps } from './types';

/** Phone: a glossy green classic handset with three signal arcs ringing out. */
export function PhoneAlt({ size, palette, label }: AltMarkProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const tint = palette[0] ?? '#DCFCE7';
  const light = palette[1] ?? '#86EFAC';
  const core = palette[2] ?? '#16A34A';
  const deep = palette[3] ?? '#14532D';
  const accent = palette[4] ?? '#16A34A';

  // Handset in a 24-unit box: ear cup top-left, mouth cup bottom-right, curved grip between.
  const handset =
    'M4 3 H8.5 C9.3 3 9.8 3.6 9.9 4.3 L10.4 7.6 C10.5 8.2 10.2 8.8 9.7 9.1 L7.8 10.3 C9.2 13.3 11 15.1 13.9 16.4 L15.1 14.5 C15.4 14 16 13.7 16.6 13.8 L19.9 14.3 C20.6 14.4 21.2 14.9 21.2 15.7 V20 C21.2 20.9 20.5 21.5 19.6 21.4 C10.5 20.8 3.4 13.7 2.8 4.6 C2.7 3.7 3.2 3 4 3 Z';

  return (
    <FamilyTile family="tech" palette={palette} size={size} label={label}>
      <defs>
        <linearGradient id={`ph-body-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={light} />
          <stop offset="40%" stopColor={core} />
          <stop offset="100%" stopColor={deep} />
        </linearGradient>
        <linearGradient id={`ph-gloss-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.75" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
        <clipPath id={`ph-clip-${uid}`}>
          <path d={handset} />
        </clipPath>
      </defs>

      <g transform="translate(7.5 9.5) scale(1.85)">
        {/* Drop shadow */}
        <path d={handset} fill={deep} opacity="0.22" transform="translate(0.5 0.8)" />
        {/* Body */}
        <path d={handset} fill={`url(#ph-body-${uid})`} />
        {/* Gloss band along the grip */}
        <g clipPath={`url(#ph-clip-${uid})`}>
          <path d="M2 2 H10 L5.2 9 C7.5 14 11 17.4 16 19 L15 23 L2 23 Z" fill={`url(#ph-gloss-${uid})`} opacity="0.55" />
          <path d="M3.9 4.4 C4.5 12.3 10.5 18.6 18.6 19.9" fill="none" stroke="#FFFFFF" strokeOpacity="0.5" strokeWidth="0.55" strokeLinecap="round" />
        </g>
        {/* Cup seams */}
        <path d="M4 8.9 L8.4 8.4" stroke={deep} strokeOpacity="0.35" strokeWidth="0.45" strokeLinecap="round" />
        <path d="M15.6 15.3 L15.2 19.9" stroke={deep} strokeOpacity="0.35" strokeWidth="0.45" strokeLinecap="round" />
        <path d={handset} fill="none" stroke={deep} strokeOpacity="0.45" strokeWidth="0.4" />
      </g>

      {/* Signal arcs */}
      <g fill="none" strokeLinecap="round">
        <path d="M35 22.5 A 6.5 6.5 0 0 1 41.5 29" stroke={accent} strokeWidth="3" />
        <path d="M35 16.5 A 12.5 12.5 0 0 1 47.5 29" stroke={core} strokeWidth="3" opacity="0.75" />
        <path d="M35 10.5 A 18.5 18.5 0 0 1 53.5 29" stroke={light} strokeWidth="3" opacity="0.85" />
        <path d="M35.6 23.4 A 5.6 5.6 0 0 1 38.6 24.8" stroke={tint} strokeWidth="0.9" />
      </g>
    </FamilyTile>
  );
}
