import { useId } from 'react';
import { FamilyTile } from '../tiles/FamilyTile';
import type { AltMarkProps } from './types';

/** Terminal: thick slate code braces around a glowing green block cursor. */
export function TerminalAlt({ size, palette, label }: AltMarkProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const light = palette[1] ?? '#94A3B8';
  const core = palette[2] ?? '#475569';
  const deep = palette[3] ?? '#1E293B';
  const accent = palette[4] ?? '#22C55E';

  const left = 'M23.5 12.5 C18.5 12.5 18 15 18 19.5 V26.5 C18 29.6 16.4 31.6 13 32 C16.4 32.4 18 34.4 18 37.5 V44.5 C18 49 18.5 51.5 23.5 51.5';
  const right = 'M40.5 12.5 C45.5 12.5 46 15 46 19.5 V26.5 C46 29.6 47.6 31.6 51 32 C47.6 32.4 46 34.4 46 37.5 V44.5 C46 49 45.5 51.5 40.5 51.5';

  return (
    <FamilyTile family="tech" palette={palette} size={size} label={label}>
      <defs>
        <linearGradient id={`ta-brace-${uid}`} x1="0" y1="0" x2="0" y2="64" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={core} />
          <stop offset="55%" stopColor={deep} />
          <stop offset="100%" stopColor="#0B1220" />
        </linearGradient>
        <linearGradient id={`ta-cursor-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#86EFAC" />
          <stop offset="55%" stopColor={accent} />
          <stop offset="100%" stopColor="#15803D" />
        </linearGradient>
        <radialGradient id={`ta-glow-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={accent} stopOpacity="0.55" />
          <stop offset="60%" stopColor={accent} stopOpacity="0.18" />
          <stop offset="100%" stopColor={accent} stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Brace shadows */}
      <g fill="none" stroke={deep} strokeOpacity="0.2" strokeWidth="5.4" strokeLinecap="round" strokeLinejoin="round" transform="translate(0.8 1.4)">
        <path d={left} />
        <path d={right} />
      </g>
      {/* Braces */}
      <g fill="none" stroke={`url(#ta-brace-${uid})`} strokeWidth="5.4" strokeLinecap="round" strokeLinejoin="round">
        <path d={left} />
        <path d={right} />
      </g>
      {/* Brace highlights */}
      <g fill="none" stroke={light} strokeOpacity="0.6" strokeWidth="1" strokeLinecap="round">
        <path d="M22.5 11.6 C19.4 11.8 17.4 13.4 17.2 17.5" />
        <path d="M41.5 11.6 C44.6 11.8 46.6 13.4 46.8 17.5" />
      </g>

      {/* Cursor glow */}
      <ellipse cx="32" cy="34" rx="12" ry="13" fill={`url(#ta-glow-${uid})`} />
      {/* Block cursor */}
      <rect x="27" y="25" width="10" height="17" rx="1.8" fill="#14532D" transform="translate(0 1.2)" opacity="0.5" />
      <rect x="27" y="25" width="10" height="17" rx="1.8" fill={`url(#ta-cursor-${uid})`} />
      <rect x="28.2" y="26.2" width="2.2" height="14.6" rx="1.1" fill="#FFFFFF" opacity="0.45" />
      <rect x="28.2" y="26.2" width="7.6" height="1.4" rx="0.7" fill="#FFFFFF" opacity="0.35" />
      {/* Scanline texture */}
      <g stroke="#14532D" strokeOpacity="0.25" strokeWidth="0.5">
        <line x1="27" y1="30" x2="37" y2="30" />
        <line x1="27" y1="34" x2="37" y2="34" />
        <line x1="27" y1="38" x2="37" y2="38" />
      </g>
    </FamilyTile>
  );
}
