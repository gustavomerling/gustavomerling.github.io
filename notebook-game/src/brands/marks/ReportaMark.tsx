import { useId } from 'react';
import type { BespokeMarkProps } from './types';

function safeId(raw: string) {
  return raw.replace(/[^a-zA-Z0-9_-]/g, '');
}

/**
 * Reporta brand mark (police-report — B.O. App analogue).
 * Palette: ['#F5F0E6', '#BFDBFE', '#1E40AF', '#172554', '#B45309']
 * Official dossier clipboard with ochre clasp, report bars, and stamped closed checkmark badge.
 */
export function ReportaMark({ size = 68, bare = false, palette, label = 'Reporta' }: BespokeMarkProps) {
  const uid = safeId(useId());
  const paper = palette?.[0] ?? '#F5F0E6';
  const light = palette?.[1] ?? '#BFDBFE';
  const blue = palette?.[2] ?? '#1E40AF';
  const navy = palette?.[3] ?? '#172554';
  const ochre = palette?.[4] ?? '#B45309';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      role="img"
      aria-label={`${label} mark`}
      style={{ display: 'block', flexShrink: 0 }}
    >
      <defs>
        <linearGradient id={`rp-paper-${uid}`} x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0%" stopColor="#FAF7F0" />
          <stop offset="55%" stopColor={paper} />
          <stop offset="100%" stopColor="#DDE4EE" />
        </linearGradient>
        <linearGradient id={`rp-board-${uid}`} x1="0" y1="0" x2="0.8" y2="1">
          <stop offset="0%" stopColor={blue} />
          <stop offset="100%" stopColor={navy} />
        </linearGradient>
        <mask id={`rp-badge-cut-${uid}`}>
          <rect x="0" y="0" width="64" height="64" fill="#ffffff" />
          {/* Transparent clearance ring around the overlapping case-closed seal */}
          <circle cx="43.8" cy="43.8" r="11.2" fill="#000000" />
        </mask>
      </defs>

      {!bare && (
        <g>
          <rect x="1" y="1" width="62" height="62" rx="12" fill={`url(#rp-paper-${uid})`} stroke={navy} strokeOpacity="0.18" strokeWidth="1.2" />
          <rect
            x="5.5"
            y="5.5"
            width="53"
            height="53"
            rx="8.2"
            fill="none"
            stroke={blue}
            strokeOpacity="0.22"
            strokeWidth="1.1"
            strokeDasharray="3 3"
          />
          <g stroke={ochre} strokeOpacity="0.45" strokeWidth="1.2" strokeLinecap="round">
            <path d="M9.5 13V9.5H13" fill="none" />
            <path d="M51 9.5H54.5V13" fill="none" />
            <path d="M9.5 51V54.5H13" fill="none" />
            <path d="M51 54.5H54.5V51" fill="none" />
          </g>
        </g>
      )}

      <g transform={bare ? 'translate(32 32) scale(1.14) translate(-32 -32)' : 'translate(-1 0.5)'}>
        {/* Clipboard body masked cleanly around the corner seal */}
        <g mask={`url(#rp-badge-cut-${uid})`}>
          <rect x="15.4" y="13.8" width="31.2" height="39.2" rx="4" fill={`url(#rp-board-${uid})`} />
          {/* Crisp inset dossier form sheet */}
          <rect x="19.6" y="19.2" width="22.8" height="29.4" rx="1.8" fill={bare ? '#F5F7FC' : paper} />
          {/* Soft blue header strip inside the form */}
          <rect x="22.4" y="23.2" width="17.2" height="3.2" rx="1.2" fill={light} />
          {/* Official report lines */}
          <rect x="22.4" y="29.6" width="17.2" height="2.8" rx="1.2" fill={navy} opacity="0.82" />
          <rect x="22.4" y="35.6" width="13.2" height="2.8" rx="1.2" fill={navy} opacity="0.58" />
          <rect x="22.4" y="41.6" width="9.2" height="2.8" rx="1.2" fill={navy} opacity="0.4" />
        </g>

        {/* Metallic ochre binder clasp with transparent eyelet */}
        <path
          fill={ochre}
          fillRule="evenodd"
          d="M 24.4 10.6 H 37.6 A 2 2 0 0 1 39.6 12.6 V 16.4 A 2 2 0 0 1 37.6 18.4 H 24.4 A 2 2 0 0 1 22.4 16.4 V 12.6 A 2 2 0 0 1 24.4 10.6 Z M 31 12.6 A 1.55 1.55 0 1 0 31.01 12.6 Z"
        />

        {/* Case-closed stamped ochre seal badge with crisp checkmark */}
        <circle cx="43.8" cy="43.8" r="9.4" fill={ochre} />
        <path
          d="M 39.4 43.9 L 42.5 47 L 48.5 40.8"
          fill="none"
          stroke={paper}
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
}
