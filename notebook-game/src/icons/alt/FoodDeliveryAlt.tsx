import { useId } from 'react';
import { FamilyTile } from '../tiles/FamilyTile';
import type { AltMarkProps } from './types';

/** Takeout, option C: an insulated delivery backpack box with a gold reflective band and steam rising off the lid. */
export function FoodDeliveryAlt({ size, palette, label }: AltMarkProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const cream = palette[0] ?? '#FDE8C8';
  const light = palette[1] ?? '#F0A05A';
  const core = palette[2] ?? '#C5362B';
  const deep = palette[3] ?? '#6E1414';
  const gold = palette[4] ?? '#E2C56A';

  return (
    <FamilyTile family="transport" palette={palette} size={size} label={label}>
      <defs>
        <linearGradient id={`fda-front-${uid}`} x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0%" stopColor={core} />
          <stop offset="100%" stopColor="#8E2218" />
        </linearGradient>
        <linearGradient id={`fda-top-${uid}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={light} />
          <stop offset="100%" stopColor={core} />
        </linearGradient>
        <linearGradient id={`fda-steam-${uid}`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor={cream} stopOpacity="0.95" />
          <stop offset="100%" stopColor={cream} stopOpacity="0.1" />
        </linearGradient>
      </defs>

      {/* Steam */}
      <g fill="none" stroke={`url(#fda-steam-${uid})`} strokeWidth="2.4" strokeLinecap="round">
        <path d="M 24 20.4 C 21.4 17.6 26.6 15.6 24 12.4 C 22.6 10.8 23.6 9.6 24.4 9" />
        <path d="M 31.6 20.4 C 29 17.4 34.2 15.2 31.6 11.8" />
        <path d="M 39.2 20.4 C 36.6 17.6 41.8 15.6 39.2 12.4 C 37.8 10.8 38.8 9.6 39.6 9" />
      </g>

      {/* Shadow */}
      <ellipse cx="32" cy="54" rx="20" ry="1.6" fill="#000000" opacity="0.4" />

      {/* Side face */}
      <path d="M 41 28 L 50 22 V 47 L 41 53 Z" fill={deep} stroke={deep} strokeWidth="1" strokeLinejoin="round" />
      {/* Shoulder strap peeking on the side */}
      <path d="M 45 27 V 47.6" stroke="#3A0A0A" strokeWidth="2.6" strokeLinecap="round" />
      {/* Top face (lid) */}
      <path d="M 13 28 L 22 22 H 50 L 41 28 Z" fill={`url(#fda-top-${uid})`} stroke={light} strokeWidth="1" strokeLinejoin="round" />
      {/* Lid handle */}
      <path d="M 26.6 25.6 Q 31.4 21.2 36.4 25" fill="none" stroke={deep} strokeWidth="1.8" strokeLinecap="round" />
      {/* Front face */}
      <rect x="13" y="28" width="28" height="25" rx="1.6" fill={`url(#fda-front-${uid})`} />
      {/* Zipper seam under the lid */}
      <path d="M 13 31.6 H 41" stroke={deep} strokeWidth="1.2" />
      <path d="M 14.6 31.6 H 39.4" stroke={cream} strokeOpacity="0.55" strokeWidth="0.8" strokeDasharray="1.2 1.2" />
      <rect x="35.6" y="30.6" width="2.4" height="3.6" rx="0.8" fill={gold} />
      {/* Front edge highlight */}
      <path d="M 14.2 29 H 39.8" stroke={light} strokeOpacity="0.8" strokeWidth="1" strokeLinecap="round" />

      {/* Gold reflective band, front and side */}
      <rect x="13" y="40" width="28" height="4.4" fill={gold} />
      <path d="M 41 40 L 50 34 V 38.4 L 41 44.4 Z" fill={gold} opacity="0.72" />
      <path d="M 13 40.8 H 41" stroke="#ffffff" strokeOpacity="0.55" strokeWidth="0.8" />

      {/* Insulated quilt stitching */}
      <g stroke={deep} strokeOpacity="0.55" strokeWidth="0.8" strokeDasharray="1.4 1.2">
        <path d="M 16 48.6 H 38" />
      </g>
    </FamilyTile>
  );
}
