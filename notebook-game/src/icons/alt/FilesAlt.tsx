import { useId } from 'react';
import { FamilyTile } from '../tiles/FamilyTile';
import type { AltMarkProps } from './types';

/** Files: a filing cabinet with its lower drawer pulled open, folder tabs sticking out, cyan label plates. */
export function FilesAlt({ size, palette, label }: AltMarkProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const tint = palette[0] ?? '#FEF9C3';
  const light = palette[1] ?? '#FDE047';
  const core = palette[2] ?? '#EAB308';
  const deep = palette[3] ?? '#A16207';
  const accent = palette[4] ?? '#0EA5E9';

  return (
    <FamilyTile family="tech" palette={palette} size={size} label={label}>
      <defs>
        <linearGradient id={`fa-shell-${uid}`} x1="0" y1="0" x2="0.25" y2="1">
          <stop offset="0%" stopColor="#64748B" />
          <stop offset="100%" stopColor="#334155" />
        </linearGradient>
        <linearGradient id={`fa-front-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F8FAFC" />
          <stop offset="100%" stopColor="#CBD5E1" />
        </linearGradient>
        <linearGradient id={`fa-folder-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={light} />
          <stop offset="100%" stopColor={core} />
        </linearGradient>
        <linearGradient id={`fa-cyan-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7DD3FC" />
          <stop offset="100%" stopColor={accent} />
        </linearGradient>
      </defs>

      {/* Cabinet shell */}
      <rect x="14" y="9.5" width="36" height="40" rx="3.5" fill={`url(#fa-shell-${uid})`} />
      <rect x="14.6" y="10.1" width="34.8" height="1.6" rx="0.8" fill="#FFFFFF" opacity="0.25" />

      {/* Closed upper drawer */}
      <rect x="17" y="13" width="30" height="12.5" rx="2" fill={`url(#fa-front-${uid})`} stroke="#94A3B8" strokeWidth="0.7" />
      <rect x="27" y="15.2" width="10" height="3.6" rx="0.8" fill={`url(#fa-cyan-${uid})`} />
      <rect x="28" y="16.2" width="6" height="0.9" rx="0.45" fill="#FFFFFF" opacity="0.75" />
      <rect x="26" y="20.6" width="12" height="2.4" rx="1.2" fill="#475569" />
      <rect x="26.8" y="20.9" width="10.4" height="0.8" rx="0.4" fill="#FFFFFF" opacity="0.4" />

      {/* Dark opening of the pulled drawer */}
      <rect x="17" y="28" width="30" height="12" rx="1.5" fill="#0F172A" />

      {/* Drawer side walls in perspective */}
      <path d="M17 30 L12 40 H52 L47 30 Z" fill="#94A3B8" />

      {/* Folders standing in the drawer, tabs sticking out */}
      <g>
        <path d="M15.5 39 V31.5 Q15.5 30.5 16.5 30.5 H20 L21.5 28 H27 L28.5 30.5 H47.5 Q48.5 30.5 48.5 31.5 V39 Z" fill={deep} />
        <path d="M14.2 40.5 V34 Q14.2 33 15.2 33 H32 L33.5 30.5 H40.5 L42 33 H48.8 Q49.8 33 49.8 34 V40.5 Z" fill={core} />
        <path d="M13 41.5 V36.5 Q13 35.5 14 35.5 H18 L19.5 33 H26.5 L28 35.5 H50 Q51 35.5 51 36.5 V41.5 Z" fill={`url(#fa-folder-${uid})`} />
        <rect x="20" y="33.9" width="5.5" height="0.9" rx="0.45" fill={tint} opacity="0.9" />
        <rect x="34.6" y="31.4" width="5" height="0.9" rx="0.45" fill={tint} opacity="0.7" />
        <rect x="22.5" y="29" width="3.8" height="0.9" rx="0.45" fill={tint} opacity="0.5" />
      </g>

      {/* Drawer front, closer and larger */}
      <rect x="10" y="39.5" width="44" height="14" rx="2.8" fill={`url(#fa-front-${uid})`} stroke="#64748B" strokeWidth="0.9" />
      <rect x="11" y="40.3" width="42" height="1.4" rx="0.7" fill="#FFFFFF" opacity="0.8" />
      <rect x="25.5" y="42.6" width="13" height="4.2" rx="0.9" fill={`url(#fa-cyan-${uid})`} stroke="#0369A1" strokeOpacity="0.5" strokeWidth="0.6" />
      <rect x="27" y="43.7" width="7.5" height="1" rx="0.5" fill="#FFFFFF" opacity="0.8" />
      <rect x="24" y="48.6" width="16" height="2.8" rx="1.4" fill="#475569" />
      <rect x="25" y="48.9" width="14" height="0.9" rx="0.45" fill="#FFFFFF" opacity="0.4" />
    </FamilyTile>
  );
}
