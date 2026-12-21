import { OblivionPlate } from './OblivionPlate';
import type { BespokeMarkProps } from './types';

/** Deadlines brand mark (calendar): purple calendar tile carrying a minimal clock dial. */
export function SchedMark({ size = 68, bare = false, palette, label = 'Deadlines' }: BespokeMarkProps) {
  const tint = palette?.[0] ?? '#EDE9FE';
  const light = palette?.[1] ?? '#C4B5FD';
  const core = palette?.[2] ?? '#8B5CF6';
  const deep = palette?.[3] ?? '#5B21B6';
  const amber = palette?.[4] ?? '#F59E0B';

  return (
    <OblivionPlate tint={tint} accent={amber} size={size} bare={bare} label={label}>
      <rect x="13" y="16" width="38" height="35" rx="6" fill={core} />
      <path d="M 13 22 A 6 6 0 0 1 19 16 H 45 A 6 6 0 0 1 51 22 V 25 H 13 Z" fill={deep} />
      <rect x="21.5" y="11.5" width="4.4" height="8" rx="2.2" fill={deep} />
      <rect x="38.1" y="11.5" width="4.4" height="8" rx="2.2" fill={deep} />
      <circle cx="32" cy="37.5" r="9.4" fill={tint} />
      <line x1="32" y1="37.5" x2="32" y2="31.5" stroke={deep} strokeWidth="2.4" strokeLinecap="round" />
      <line x1="32" y1="37.5" x2="37.4" y2="37.5" stroke={amber} strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="32" cy="37.5" r="1.8" fill={light} />
    </OblivionPlate>
  );
}
