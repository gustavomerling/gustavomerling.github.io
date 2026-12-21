import { OblivionPlate } from './OblivionPlate';
import type { BespokeMarkProps } from './types';

/** Sheets brand mark (spreadsheet): clean 2x2 rounded cells with dark active selection. */
export function GridMark({ size = 68, bare = false, palette, label = 'Sheets' }: BespokeMarkProps) {
  const tint = palette?.[0] ?? '#DCFCE7';
  const light = palette?.[1] ?? '#4ADE80';
  const core = palette?.[2] ?? '#22C55E';
  const deep = palette?.[3] ?? '#166534';
  const slate = palette?.[4] ?? '#334155';

  return (
    <OblivionPlate tint={tint} accent={slate} size={size} bare={bare} label={label}>
      <rect x="13" y="13" width="17.2" height="17.2" rx="4" fill={deep} />
      <rect x="33.8" y="13" width="17.2" height="17.2" rx="4" fill={core} />
      <rect x="13" y="33.8" width="17.2" height="17.2" rx="4" fill={light} />
      <rect x="33.8" y="33.8" width="17.2" height="17.2" rx="4" fill={slate} />
      {/* Tiny inner cell highlight inside the active dark cell */}
      <rect x="38.4" y="38.4" width="8" height="8" rx="1.8" fill={tint} opacity="0.28" />
    </OblivionPlate>
  );
}
