import { FamilyTile } from '../tiles/FamilyTile';
import type { AltMarkProps } from '../alt/types';
import { useSvgId } from './useSvgId';

/** Legacy Mobile, refined: same phone with a glossy bezel, side buttons, app dots on the screen and a glowing pink badge. */
export function MobileOsRefined({ size, palette, label }: AltMarkProps) {
  const uid = useSvgId();
  const tint = palette[0] ?? '#E0F2FE';
  const light = palette[1] ?? '#7DD3FC';
  const core = palette[2] ?? '#0EA5E9';
  const deep = palette[3] ?? '#075985';
  const pink = palette[4] ?? '#F472B6';

  return (
    <FamilyTile family="tech" palette={palette} size={size} label={label}>
      <defs>
        <linearGradient id={`mo-body-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0B7BB0" />
          <stop offset="100%" stopColor={deep} />
        </linearGradient>
        <linearGradient id={`mo-scr-${uid}`} x1="0" y1="0" x2="0.6" y2="1">
          <stop offset="0%" stopColor={tint} />
          <stop offset="45%" stopColor={light} />
          <stop offset="100%" stopColor={core} />
        </linearGradient>
        <radialGradient id={`mo-badge-${uid}`} cx="0.35" cy="0.3" r="0.8">
          <stop offset="0%" stopColor="#FFD1E8" />
          <stop offset="100%" stopColor={pink} />
        </radialGradient>
      </defs>
      <rect x="20.2" y="12.6" width="26" height="42" rx="6.5" fill="#000000" opacity="0.16" />
      {/* Side buttons */}
      <rect x="17.6" y="20" width="2" height="6" rx="1" fill={deep} />
      <rect x="44.4" y="22" width="2" height="9" rx="1" fill={deep} />
      <rect x="19" y="11" width="26" height="42" rx="6.5" fill={`url(#mo-body-${uid})`} />
      <rect x="22" y="14.5" width="20" height="30.5" rx="3.8" fill={`url(#mo-scr-${uid})`} />
      {/* Dynamic-island pill and app dots */}
      <rect x="28.5" y="16.5" width="7" height="2" rx="1" fill={deep} opacity="0.7" />
      <g fill="#ffffff" opacity="0.75">
        <rect x="25" y="31" width="4.4" height="4.4" rx="1.3" />
        <rect x="29.8" y="31" width="4.4" height="4.4" rx="1.3" />
        <rect x="34.6" y="31" width="4.4" height="4.4" rx="1.3" />
        <rect x="25" y="36.6" width="4.4" height="4.4" rx="1.3" opacity="0.7" />
        <rect x="29.8" y="36.6" width="4.4" height="4.4" rx="1.3" opacity="0.7" />
      </g>
      {/* Glass sheen across the screen */}
      <path d="M 22 25 L 36 14.5 H 41 L 22 30 Z" fill="#ffffff" opacity="0.22" />
      <circle cx="32" cy="48.8" r="2" fill={tint} opacity="0.9" />
      {/* Notification badge with halo */}
      <circle cx="38.6" cy="22.2" r="5.6" fill={pink} opacity="0.25" />
      <circle cx="38.6" cy="22.2" r="3.6" fill={`url(#mo-badge-${uid})`} stroke="#ffffff" strokeWidth="1.1" />
    </FamilyTile>
  );
}
