import { OblivionPlate } from './OblivionPlate';
import type { BespokeMarkProps } from './types';

/** Calculator brand mark (calculator): slate keypad body displaying a stylized amber-slashed 7. */
export function NumMark({ size = 68, bare = false, palette, label = 'Calculator' }: BespokeMarkProps) {
  const tint = palette?.[0] ?? '#F1F5F9';
  const light = palette?.[1] ?? '#CBD5E1';
  const core = palette?.[2] ?? '#64748B';
  const deep = palette?.[3] ?? '#334155';
  const amber = palette?.[4] ?? '#F59E0B';

  return (
    <OblivionPlate tint={tint} accent={amber} size={size} bare={bare} label={label}>
      <rect x="14.5" y="11" width="35" height="42" rx="7" fill={deep} />
      {/* Stylized bold geometric 7 */}
      <path d="M 21.5 18.8 H 42.5 L 29.8 45.2" fill="none" stroke={tint} strokeWidth="5.2" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="25.2" y1="31.5" x2="38.8" y2="31.5" stroke={amber} strokeWidth="4.2" strokeLinecap="round" />
      {/* Subtle keypad indicator dots */}
      <circle cx="22.5" cy="45" r="2.2" fill={light} opacity="0.65" />
      <circle cx="41.5" cy="45" r="2.2" fill={core} />
    </OblivionPlate>
  );
}
