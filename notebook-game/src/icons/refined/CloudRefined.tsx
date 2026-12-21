import { FamilyTile } from '../tiles/FamilyTile';
import type { AltMarkProps } from '../alt/types';
import { useSvgId } from './useSvgId';

/** Legacy Cloud, refined: same cloud and storage cube, with a soft cloud gradient, rim light and a shaded cube with a glowing seam. */
export function CloudRefined({ size, palette, label }: AltMarkProps) {
  const uid = useSvgId();
  const tint = palette[0] ?? '#F0F9FF';
  const light = palette[1] ?? '#BAE6FD';
  const core = palette[2] ?? '#38BDF8';
  const deep = palette[3] ?? '#0369A1';

  return (
    <FamilyTile family="tech" palette={palette} size={size} label={label}>
      <defs>
        <linearGradient id={`cl-cloud-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={light} />
          <stop offset="55%" stopColor={core} />
          <stop offset="100%" stopColor="#0EA5E9" />
        </linearGradient>
        <linearGradient id={`cl-left-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={deep} />
          <stop offset="100%" stopColor="#0B4F7A" />
        </linearGradient>
        <linearGradient id={`cl-right-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={core} />
          <stop offset="100%" stopColor={deep} />
        </linearGradient>
        <mask id={`cl-box-${uid}`}>
          <rect x="0" y="0" width="64" height="64" fill="#ffffff" />
          <path d="M 22.8 33.4 L 32 28.2 L 41.2 33.4 V 45.2 L 32 50.4 L 22.8 45.2 Z" fill="#000000" stroke="#000000" strokeWidth="3.2" strokeLinejoin="round" />
        </mask>
      </defs>
      <g mask={`url(#cl-box-${uid})`}>
        <g fill="#000000" opacity="0.12" transform="translate(0.6 1.6)">
          <circle cx="21" cy="31.2" r="8.8" />
          <circle cx="43" cy="31.2" r="8.8" />
          <circle cx="32" cy="24.2" r="11.2" />
          <rect x="21" y="29.4" width="22" height="10.6" />
        </g>
        <g fill={`url(#cl-cloud-${uid})`}>
          <circle cx="21" cy="31.2" r="8.8" />
          <circle cx="43" cy="31.2" r="8.8" />
          <circle cx="32" cy="24.2" r="11.2" />
          <rect x="21" y="29.4" width="22" height="10.6" />
        </g>
        {/* Rim light on the top dome and left lobe */}
        <path d="M 23.4 21 A 11.2 11.2 0 0 1 36.6 14" fill="none" stroke="#ffffff" strokeOpacity="0.75" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M 13.6 28.6 A 8.8 8.8 0 0 1 18.4 22.8" fill="none" stroke="#ffffff" strokeOpacity="0.55" strokeWidth="1.5" strokeLinecap="round" />
      </g>
      {/* Storage cube */}
      <path d="M 32 29.2 L 40.4 34 L 32 38.8 L 23.6 34 Z" fill={tint} />
      <path d="M 32 30.8 L 37.6 34 L 32 37.2 L 26.4 34 Z" fill={light} opacity="0.7" />
      <path d="M 23.6 34 L 32 38.8 V 49 L 23.6 44.2 Z" fill={`url(#cl-left-${uid})`} />
      <path d="M 40.4 34 L 32 38.8 V 49 L 40.4 44.2 Z" fill={`url(#cl-right-${uid})`} />
      <path d="M 32 38.8 V 49" stroke={light} strokeWidth="0.9" opacity="0.8" />
      <rect x="34.4" y="41" width="4" height="1.3" rx="0.65" fill={tint} opacity="0.85" transform="rotate(-30 36.4 41.6)" />
    </FamilyTile>
  );
}
