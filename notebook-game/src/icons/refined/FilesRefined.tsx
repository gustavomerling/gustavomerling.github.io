import { FamilyTile } from '../tiles/FamilyTile';
import type { AltMarkProps } from '../alt/types';
import { useSvgId } from './useSvgId';

/** Files, refined: same folder with the peeking sheet, now with two papers, a paper-clip and a glossy front flap with a label slot. */
export function FilesRefined({ size, palette, label }: AltMarkProps) {
  const uid = useSvgId();
  const tint = palette[0] ?? '#FEF9C3';
  const light = palette[1] ?? '#FDE047';
  const core = palette[2] ?? '#EAB308';
  const deep = palette[3] ?? '#A16207';
  const sky = palette[4] ?? '#0EA5E9';

  return (
    <FamilyTile family="tech" palette={palette} size={size} label={label}>
      <defs>
        <linearGradient id={`fi-front-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={light} />
          <stop offset="100%" stopColor={core} />
        </linearGradient>
        <linearGradient id={`fi-back-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={core} />
          <stop offset="100%" stopColor={deep} />
        </linearGradient>
      </defs>
      <rect x="11.6" y="26.6" width="42" height="25.2" rx="4.5" fill="#000000" opacity="0.14" />
      {/* Back folder with tab */}
      <path d="M 11 19 A 4 4 0 0 1 15 15 H 26.8 L 31.2 20.5 H 49 A 4 4 0 0 1 53 24.5 V 46 A 4 4 0 0 1 49 50 H 15 A 4 4 0 0 1 11 46 Z" fill={`url(#fi-back-${uid})`} />
      {/* Two papers: a white one behind the sky case sheet, with a clip */}
      <rect x="22.6" y="16.6" width="24" height="14" rx="2" fill="#ffffff" transform="rotate(4 34 23)" />
      <rect x="19" y="18.5" width="26" height="14" rx="2.5" fill={sky} />
      <rect x="22" y="21.4" width="14" height="1.8" rx="0.9" fill="#ffffff" opacity="0.75" />
      <rect x="22" y="24.8" width="10" height="1.6" rx="0.8" fill="#ffffff" opacity="0.5" />
      <path d="M 40.4 16.2 V 23.4 A 1.8 1.8 0 0 0 44 23.4 V 18" fill="none" stroke="#94A3B8" strokeWidth="1.3" strokeLinecap="round" />
      {/* Front flap with highlight, label slot and a small sky dot */}
      <rect x="11" y="24.8" width="42" height="25.2" rx="4.5" fill={`url(#fi-front-${uid})`} />
      <rect x="12.6" y="25.8" width="38.8" height="1.6" rx="0.8" fill="#ffffff" opacity="0.55" />
      <rect x="16.6" y="33.4" width="15" height="4.6" rx="1.4" fill={tint} opacity="0.9" />
      <rect x="18.4" y="35" width="9" height="1.4" rx="0.7" fill={deep} opacity="0.5" />
      <circle cx="46.4" cy="44.4" r="2" fill={sky} />
    </FamilyTile>
  );
}
