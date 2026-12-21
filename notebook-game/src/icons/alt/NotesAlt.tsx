import { useId } from 'react';
import { FamilyTile } from '../tiles/FamilyTile';
import type { AltMarkProps } from './types';

/** Notes: a pinned yellow sticky note with a curled corner, an olive push pin and a pencil lying across it. */
export function NotesAlt({ size, palette, label }: AltMarkProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const tint = palette[0] ?? '#FEF3C7';
  const light = palette[1] ?? '#FCD34D';
  const core = palette[2] ?? '#D97706';
  const deep = palette[3] ?? '#92400E';
  const accent = palette[4] ?? '#4D7C0F';

  return (
    <FamilyTile family="tech" palette={palette} size={size} label={label}>
      <defs>
        <linearGradient id={`na-note-${uid}`} x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0%" stopColor={tint} />
          <stop offset="45%" stopColor="#FDE68A" />
          <stop offset="100%" stopColor={light} />
        </linearGradient>
        <linearGradient id={`na-curl-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFFBEB" />
          <stop offset="60%" stopColor={light} />
          <stop offset="100%" stopColor={core} />
        </linearGradient>
        <radialGradient id={`na-pin-${uid}`} cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#BEF264" />
          <stop offset="45%" stopColor={accent} />
          <stop offset="100%" stopColor="#1A2E05" />
        </radialGradient>
        <linearGradient id={`na-pencil-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={light} />
          <stop offset="50%" stopColor={core} />
          <stop offset="100%" stopColor={deep} />
        </linearGradient>
      </defs>

      <g transform="rotate(-4 32 32)">
        {/* Note shadow */}
        <path d="M14.6 14.6 H51.4 V41 L41 51.4 H14.6 Z" fill={deep} opacity="0.18" transform="translate(1.2 1.6)" />
        {/* Note face with the bottom-right corner cut for the curl */}
        <path d="M13 13 H51 V41 L41 51 H13 Z" fill={`url(#na-note-${uid})`} stroke={core} strokeOpacity="0.4" strokeWidth="0.8" strokeLinejoin="round" />
        {/* Ruled lines */}
        <g stroke={deep} strokeOpacity="0.22" strokeWidth="1.1" strokeLinecap="round">
          <line x1="18" y1="24" x2="45" y2="24" />
          <line x1="18" y1="30" x2="42" y2="30" />
          <line x1="18" y1="36" x2="36" y2="36" />
        </g>
        {/* Curled corner */}
        <path d="M41 51 L51 41 C47.5 42.2 43.8 42 41.6 41.6 C42 43.8 42.2 47.5 41 51 Z" fill={`url(#na-curl-${uid})`} stroke={core} strokeOpacity="0.55" strokeWidth="0.7" strokeLinejoin="round" />
        <path d="M41 51 L51 41" stroke={deep} strokeOpacity="0.25" strokeWidth="0.8" />
      </g>

      {/* Pencil lying across the note */}
      <g transform="translate(17 49) rotate(-38)">
        {/* Eraser + ferrule */}
        <rect x="-1.5" y="-2.6" width="4.5" height="5.2" rx="1.6" fill="#FDA4AF" />
        <rect x="2.6" y="-2.6" width="3.8" height="5.2" fill="#CBD5E1" />
        <line x1="3.8" y1="-2.6" x2="3.8" y2="2.6" stroke="#94A3B8" strokeWidth="0.6" />
        <line x1="5.2" y1="-2.6" x2="5.2" y2="2.6" stroke="#94A3B8" strokeWidth="0.6" />
        {/* Body */}
        <rect x="6.4" y="-2.6" width="22" height="5.2" fill={`url(#na-pencil-${uid})`} />
        <rect x="6.4" y="-2" width="22" height="1" fill="#FFFFFF" opacity="0.4" />
        {/* Sharpened wood + graphite */}
        <path d="M28.4 -2.6 L34.4 0 L28.4 2.6 Z" fill="#FDE6C4" />
        <path d="M32.2 -0.95 L34.4 0 L32.2 0.95 Z" fill="#1F2937" />
      </g>

      {/* Push pin */}
      <ellipse cx="33.4" cy="18.6" rx="3.6" ry="1.4" fill={deep} opacity="0.22" />
      <circle cx="32" cy="15.5" r="4.4" fill={`url(#na-pin-${uid})`} />
      <ellipse cx="30.6" cy="14" rx="1.5" ry="1" fill="#FFFFFF" opacity="0.75" />
    </FamilyTile>
  );
}
