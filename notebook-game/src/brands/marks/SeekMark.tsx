import { OblivionPlate } from './OblivionPlate';
import type { BespokeMarkProps } from './types';

/** Search Party brand mark (search): magnifying glass with red zero-results cross inside the lens. */
export function SeekMark({ size = 68, bare = false, palette, label = 'Search Party' }: BespokeMarkProps) {
  const tint = palette?.[0] ?? '#DBEAFE';
  const light = palette?.[1] ?? '#60A5FA';
  const core = palette?.[2] ?? '#2563EB';
  const deep = palette?.[3] ?? '#1E3A8A';
  const red = palette?.[4] ?? '#DC2626';

  return (
    <OblivionPlate tint={tint} size={size} bare={bare} label={label}>
      <line x1="38.4" y1="38.4" x2="50.5" y2="50.5" stroke={deep} strokeWidth="6.4" strokeLinecap="round" />
      <circle cx="28" cy="28" r="14.2" fill={tint} stroke={core} strokeWidth="4.6" />
      <path d="M 20.6 22.8 A 9.6 9.6 0 0 1 28.4 18.6" fill="none" stroke={light} strokeWidth="2.2" strokeLinecap="round" opacity="0.8" />
      {/* Subtle crimson X: "Finding none." */}
      <g stroke={red} strokeWidth="2.8" strokeLinecap="round">
        <line x1="24.2" y1="24.2" x2="31.8" y2="31.8" />
        <line x1="31.8" y1="24.2" x2="24.2" y2="31.8" />
      </g>
    </OblivionPlate>
  );
}
