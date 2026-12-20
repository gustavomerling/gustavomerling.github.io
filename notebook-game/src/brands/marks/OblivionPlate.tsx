import { useId, type ReactNode } from 'react';

function safeId(raw: string) {
  return raw.replace(/[^a-zA-Z0-9_-]/g, '');
}

interface OblivionPlateProps {
  tint: string;
  accent?: string;
  size: number;
  bare: boolean;
  label: string;
  children: ReactNode;
}

/** Shared clean white-to-tint squircle tile for Oblivion apps (no corner notification badge). */
export function OblivionPlate({ tint, size, bare, label, children }: OblivionPlateProps) {
  const uid = safeId(useId());
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" role="img" aria-label={`${label} mark`} style={{ display: 'block', flexShrink: 0 }}>
      <defs>
        <linearGradient id={`ob-paper-${uid}`} x1="0" y1="0" x2="0.15" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor={tint} />
        </linearGradient>
      </defs>
      {!bare && (
        <rect x="1" y="1" width="62" height="62" rx="15" fill={`url(#ob-paper-${uid})`} stroke="#CBD5E1" strokeOpacity="0.6" strokeWidth="1.2" />
      )}
      <g transform={bare ? 'translate(32 32) scale(1.16) translate(-32 -32)' : undefined}>{children}</g>
    </svg>
  );
}
