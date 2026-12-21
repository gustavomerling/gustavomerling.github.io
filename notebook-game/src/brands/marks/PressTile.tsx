import { useId, type ReactNode } from 'react';

function safeId(raw: string) {
  return raw.replace(/[^a-zA-Z0-9_-]/g, '');
}

interface PressTileProps {
  /** Top color of the ink tile. */
  base: string;
  /** Bottom color of the ink tile. */
  deep: string;
  /** Color of the folded newspaper corner. */
  fold: string;
  size: number;
  bare: boolean;
  label: string;
  children: ReactNode;
}

/** Shared Daily Leak tile: solid press-ink square with a folded newsprint corner (dog-ear). */
export function PressTile({ base, deep, fold, size, bare, label, children }: PressTileProps) {
  const uid = safeId(useId());
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" role="img" aria-label={`${label} mark`} style={{ display: 'block', flexShrink: 0 }}>
      <defs>
        <linearGradient id={`pt-ink-${uid}`} x1="0" y1="0" x2="0.35" y2="1">
          <stop offset="0%" stopColor={base} />
          <stop offset="100%" stopColor={deep} />
        </linearGradient>
      </defs>
      {!bare && (
        <g>
          <path d="M 11 1 H 49 L 63 15 V 53 A 10 10 0 0 1 53 63 H 11 A 10 10 0 0 1 1 53 V 11 A 10 10 0 0 1 11 1 Z" fill={`url(#pt-ink-${uid})`} />
          {/* Faint press grain */}
          <g stroke="#ffffff" strokeOpacity="0.05" strokeWidth="1">
            <line x1="5" y1="20" x2="59" y2="20" />
            <line x1="5" y1="34" x2="59" y2="34" />
            <line x1="5" y1="48" x2="59" y2="48" />
          </g>
          {/* Folded corner */}
          <path d="M 49 1 V 12 A 3 3 0 0 0 52 15 H 63 Z" fill={fold} />
          <path d="M 49 1 L 63 15" stroke="#000000" strokeOpacity="0.18" strokeWidth="0.8" />
        </g>
      )}
      <g transform={bare ? 'translate(32 32) scale(1.12) translate(-32 -32)' : undefined}>{children}</g>
    </svg>
  );
}
