import { OblivionPlate } from './OblivionPlate';
import type { BespokeMarkProps } from './types';

/** Terminal brand mark (terminal): dark slate screen with emerald prompt and block cursor. */
export function ConsoleMark({ size = 68, bare = false, palette, label = 'Terminal' }: BespokeMarkProps) {
  const tint = palette?.[0] ?? '#F1F5F9';
  const light = palette?.[1] ?? '#94A3B8';
  const core = palette?.[2] ?? '#475569';
  const deep = palette?.[3] ?? '#1E293B';
  const green = palette?.[4] ?? '#22C55E';

  return (
    <OblivionPlate tint={tint} accent={green} size={size} bare={bare} label={label}>
      <rect x="10.5" y="14.5" width="43" height="35" rx="6" fill={deep} />
      <path d="M 10.5 20.5 A 6 6 0 0 1 16.5 14.5 H 47.5 A 6 6 0 0 1 53.5 20.5 V 22.8 H 10.5 Z" fill={core} />
      <circle cx="17" cy="18.7" r="1.7" fill={light} />
      <circle cx="22.4" cy="18.7" r="1.7" fill={light} opacity="0.6" />
      <path d="M 18.6 30 L 26.2 35.8 L 18.6 41.6" fill="none" stroke={green} strokeWidth="3.8" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="30.6" y="37.2" width="13.8" height="4.4" rx="1.2" fill={tint} />
    </OblivionPlate>
  );
}
