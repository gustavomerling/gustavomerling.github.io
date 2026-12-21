import type { ReactNode } from 'react';
import { useSvgId } from './useSvgId';

interface PolishFrameProps {
  size: number;
  label: string;
  /** Corner radius of the tile, so the light sweep stays inside it. */
  radius: number;
  /** The original mark, drawn at 64 inside this frame. */
  base: ReactNode;
  /** Extra details on top of the mark. */
  children?: ReactNode;
}

/** Refined version of an already detailed mark: the original plus a diagonal light sweep and extra details on top. */
export function PolishFrame({ size, label, radius, base, children }: PolishFrameProps) {
  const uid = useSvgId();
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" role="img" aria-label={`${label} icon`} style={{ display: 'block', flexShrink: 0 }}>
      <defs>
        <clipPath id={`pf-clip-${uid}`}>
          <rect x="1" y="1" width="62" height="62" rx={radius} />
        </clipPath>
        <linearGradient id={`pf-sweep-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.16" />
          <stop offset="38%" stopColor="#ffffff" stopOpacity="0.05" />
          <stop offset="39%" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
      </defs>
      {base}
      {children}
      <rect x="1" y="1" width="62" height="62" rx={radius} fill={`url(#pf-sweep-${uid})`} clipPath={`url(#pf-clip-${uid})`} pointerEvents="none" />
    </svg>
  );
}
