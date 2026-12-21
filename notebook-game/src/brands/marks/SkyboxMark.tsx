import { useId } from 'react';
import { OblivionPlate } from './OblivionPlate';
import type { BespokeMarkProps } from './types';

function safeId(raw: string) {
  return raw.replace(/[^a-zA-Z0-9_-]/g, '');
}

/**
 * Legacy Cloud brand mark (cloud).
 * Perfectly symmetric plump cloud centered on x=32, cradling an isometric cube centered optically on (32, 32).
 */
export function SkyboxMark({ size = 68, bare = false, palette, label = 'Legacy Cloud' }: BespokeMarkProps) {
  const uid = safeId(useId());
  const tint = palette?.[0] ?? '#F0F9FF';
  const light = palette?.[1] ?? '#BAE6FD';
  const core = palette?.[2] ?? '#38BDF8';
  const deep = palette?.[3] ?? '#0369A1';

  return (
    <OblivionPlate tint={tint} size={size} bare={bare} label={label}>
      <defs>
        <mask id={`sb-box-${uid}`}>
          <rect x="0" y="0" width="64" height="64" fill="#ffffff" />
          <path
            d="M 22.8 33.4 L 32 28.2 L 41.2 33.4 V 45.2 L 32 50.4 L 22.8 45.2 Z"
            fill="#000000"
            stroke="#000000"
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
        </mask>
      </defs>

      {/* Symmetric cloud: left lobe x=21 (r=9 -> edge 12), right lobe x=43 (r=9 -> edge 52), center dome x=32 (r=11.5 -> top 13.5) */}
      <g mask={`url(#sb-box-${uid})`} fill={core}>
        <circle cx="21" cy="31.2" r="8.8" />
        <circle cx="43" cy="31.2" r="8.8" />
        <circle cx="32" cy="24.2" r="11.2" />
        <rect x="21" y="29.4" width="22" height="10.6" />
      </g>

      {/* Symmetric isometric storage cube centered dead on x=32 */}
      <path d="M 32 29.2 L 40.4 34 L 32 38.8 L 23.6 34 Z" fill={light} />
      <path d="M 23.6 34 L 32 38.8 V 49 L 23.6 44.2 Z" fill={deep} />
      <path d="M 40.4 34 L 32 38.8 V 49 L 40.4 44.2 Z" fill={core} />
    </OblivionPlate>
  );
}
