import { useId, type ReactNode } from 'react';

interface GlassTileProps {
  light: string;
  core: string;
  deep: string;
  size: number;
  label: string;
  children: ReactNode;
}

/** Glasshouse family tile: glossy glass disc with inner rim and top sheen. */
export function GlassTile({ light, core, deep, size, label, children }: GlassTileProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" role="img" aria-label={`${label} icon`} style={{ display: 'block', flexShrink: 0 }}>
      <defs>
        <linearGradient id={`gt-disc-${uid}`} x1="0.15" y1="0" x2="0.85" y2="1">
          <stop offset="0%" stopColor={light} />
          <stop offset="50%" stopColor={core} />
          <stop offset="100%" stopColor={deep} />
        </linearGradient>
        <linearGradient id={`gt-shine-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <circle cx="32" cy="32" r="30.5" fill={`url(#gt-disc-${uid})`} />
      <circle cx="32" cy="32" r="27" fill="none" stroke="#ffffff" strokeOpacity="0.28" strokeWidth="1.2" />
      <ellipse cx="32" cy="17.5" rx="18" ry="9" fill={`url(#gt-shine-${uid})`} />
      {children}
    </svg>
  );
}
