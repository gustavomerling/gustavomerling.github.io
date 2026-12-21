import { useId, type ReactNode } from 'react';

interface AsphaltTileProps {
  edge: string;
  size: number;
  label: string;
  children: ReactNode;
}

/** Last Mile family tile: dark night-asphalt slab with a faint headlight rim. */
export function AsphaltTile({ edge, size, label, children }: AsphaltTileProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" role="img" aria-label={`${label} icon`} style={{ display: 'block', flexShrink: 0 }}>
      <defs>
        <linearGradient id={`at-slab-${uid}`} x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0%" stopColor="#35281A" />
          <stop offset="55%" stopColor="#24190E" />
          <stop offset="100%" stopColor="#120C06" />
        </linearGradient>
      </defs>
      <rect x="1" y="1" width="62" height="62" rx="12" fill={`url(#at-slab-${uid})`} />
      <rect x="1.6" y="1.6" width="60.8" height="60.8" rx="11.4" fill="none" stroke={edge} strokeOpacity="0.3" strokeWidth="1.2" />
      {children}
    </svg>
  );
}
