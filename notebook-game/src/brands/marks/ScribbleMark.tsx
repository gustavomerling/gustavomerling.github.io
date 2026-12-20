import { OblivionPlate } from './OblivionPlate';
import type { BespokeMarkProps } from './types';

/** Scribble brand mark (notes): cream notepad page with loose organic ink squiggles. */
export function ScribbleMark({ size = 68, bare = false, palette, label = 'Scribble' }: BespokeMarkProps) {
  const tint = palette?.[0] ?? '#FEF3C7';
  const light = palette?.[1] ?? '#FCD34D';
  const core = palette?.[2] ?? '#D97706';
  const deep = palette?.[3] ?? '#92400E';
  const olive = palette?.[4] ?? '#4D7C0F';

  return (
    <OblivionPlate tint={tint} accent={olive} size={size} bare={bare} label={label}>
      <rect x="14.5" y="12" width="35" height="40" rx="5.5" fill={tint} stroke={core} strokeWidth="2.8" />
      <path d="M 14.5 17.5 A 5.5 5.5 0 0 1 20 12 H 44 A 5.5 5.5 0 0 1 49.5 17.5 V 21.5 H 14.5 Z" fill={core} />
      <circle cx="23" cy="16.8" r="1.8" fill={light} />
      <circle cx="32" cy="16.8" r="1.8" fill={light} />
      <circle cx="41" cy="16.8" r="1.8" fill={light} />
      {/* Loose messy ink squiggles */}
      <path d="M 20.5 30.8 C 24 26.2 27.2 35.2 31.4 30.4 C 35 26.4 38.6 33.4 43.2 29.2" fill="none" stroke={deep} strokeWidth="3.2" strokeLinecap="round" />
      <path d="M 20.5 40.6 C 24.4 44.2 28.4 36.8 33.2 41.2 C 36.6 44 39.6 39.2 42.4 41.8" fill="none" stroke={olive} strokeWidth="3.2" strokeLinecap="round" />
    </OblivionPlate>
  );
}
