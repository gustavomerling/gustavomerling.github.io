import { useId, type ReactNode } from 'react';

interface VaultTileProps {
  deep: string;
  brass: string;
  size: number;
  label: string;
  children: ReactNode;
}

/** Estate family tile: chamfered navy plate, engraved brass rim and corner rivets. */
export function VaultTile({ deep, brass, size, label, children }: VaultTileProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" role="img" aria-label={`${label} icon`} style={{ display: 'block', flexShrink: 0 }}>
      <defs>
        <linearGradient id={`vt-plate-${uid}`} x1="0" y1="0" x2="0.45" y2="1">
          <stop offset="0%" stopColor="#24355C" />
          <stop offset="48%" stopColor={deep} />
          <stop offset="100%" stopColor="#0C1426" />
        </linearGradient>
      </defs>
      <rect x="1" y="1" width="62" height="62" rx="12" fill={`url(#vt-plate-${uid})`} />
      <rect x="1.75" y="1.75" width="60.5" height="60.5" rx="11.25" fill="none" stroke={brass} strokeOpacity="0.55" strokeWidth="1.2" />
      <rect x="5.2" y="5.2" width="53.6" height="53.6" rx="8.2" fill="none" stroke={brass} strokeOpacity="0.22" strokeWidth="1" />
      {[
        [10.2, 10.2],
        [53.8, 10.2],
        [10.2, 53.8],
        [53.8, 53.8],
      ].map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r="1.4" fill={brass} opacity="0.7" />
      ))}
      {children}
    </svg>
  );
}
