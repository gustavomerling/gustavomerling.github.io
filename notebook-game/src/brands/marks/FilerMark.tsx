import { useId } from 'react';
import { OblivionPlate } from './OblivionPlate';
import type { BespokeMarkProps } from './types';

function safeId(raw: string) {
  return raw.replace(/[^a-zA-Z0-9_-]/g, '');
}

/** Files brand mark (files): warm yellow folder with a peeking sky-blue document sheet. */
export function FilerMark({ size = 68, bare = false, palette, label = 'Files' }: BespokeMarkProps) {
  const uid = safeId(useId());
  const tint = palette?.[0] ?? '#FEF9C3';
  const light = palette?.[1] ?? '#FDE047';
  const core = palette?.[2] ?? '#EAB308';
  const deep = palette?.[3] ?? '#A16207';
  const sky = palette?.[4] ?? '#0EA5E9';

  return (
    <OblivionPlate tint={tint} accent={sky} size={size} bare={bare} label={label}>
      <defs>
        <linearGradient id={`fl-front-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={light} />
          <stop offset="100%" stopColor={core} />
        </linearGradient>
      </defs>
      {/* Back folder tab */}
      <path d="M 11 19 A 4 4 0 0 1 15 15 H 26.8 L 31.2 20.5 H 49 A 4 4 0 0 1 53 24.5 V 46 A 4 4 0 0 1 49 50 H 15 A 4 4 0 0 1 11 46 Z" fill={deep} />
      {/* Peeking sky-blue document sheet */}
      <rect x="20" y="18.5" width="26" height="14" rx="2.5" fill={sky} />
      {/* Front folder flap */}
      <rect x="11" y="24.8" width="42" height="25.2" rx="4.5" fill={`url(#fl-front-${uid})`} />
      <rect x="17" y="34" width="14" height="3.2" rx="1.6" fill={deep} opacity="0.28" />
    </OblivionPlate>
  );
}
