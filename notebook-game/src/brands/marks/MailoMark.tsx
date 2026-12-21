import { useId } from 'react';
import { OblivionPlate } from './OblivionPlate';
import type { BespokeMarkProps } from './types';

function safeId(raw: string) {
  return raw.replace(/[^a-zA-Z0-9_-]/g, '');
}

/** LeMail brand mark (email): rounded envelope with curved flap and amber badge. */
export function MailoMark({ size = 68, bare = false, palette, label = 'LeMail' }: BespokeMarkProps) {
  const uid = safeId(useId());
  const tint = palette?.[0] ?? '#FEE2E2';
  const light = palette?.[1] ?? '#FCA5A5';
  const core = palette?.[2] ?? '#EF4444';
  const deep = palette?.[3] ?? '#991B1B';
  const amber = palette?.[4] ?? '#F59E0B';

  return (
    <OblivionPlate tint={tint} accent={amber} size={size} bare={bare} label={label}>
      <defs>
        <linearGradient id={`ml-env-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={core} />
          <stop offset="100%" stopColor={deep} />
        </linearGradient>
      </defs>
      <rect x="11" y="18.5" width="42" height="28" rx="5.5" fill={`url(#ml-env-${uid})`} />
      <path d="M 12.6 20.6 L 29.2 33.6 A 4.5 4.5 0 0 0 34.8 33.6 L 51.4 20.6 Z" fill={light} />
      <path d="M 12.8 44.6 L 25.4 33.6 M 51.2 44.6 L 38.6 33.6" stroke={tint} strokeWidth="2.4" strokeLinecap="round" opacity="0.55" />
      <circle cx="48.5" cy="42.5" r="5" fill={amber} />
    </OblivionPlate>
  );
}
