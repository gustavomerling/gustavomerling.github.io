import { IronVaultMark } from '../../brands/marks/IronVaultMark';
import type { AltMarkProps } from '../alt/types';
import { PolishFrame } from './PolishFrame';

/** Estate, refined: the same vault door, with a light sweep, a star glint on the wheel rim and a glowing status jewel. */
export function FinanceMonopolyRefined({ size, palette, label }: AltMarkProps) {
  const tint = palette[0] ?? '#F6EBD3';
  const green = palette[4] ?? '#1E6B4A';
  return (
    <PolishFrame size={size} label={label} radius={12} base={<IronVaultMark size={64} palette={palette} label={label} />}>
      <rect x="25" y="5.8" width="14" height="5.6" rx="2.8" fill="#4ADE80" opacity="0.18" />
      <rect x="28.1" y="8" width="7.8" height="1.4" rx="0.7" fill={green} opacity="0.4" />
      <path d="M 24.4 23.4 L 25.2 25.4 L 27.2 26.2 L 25.2 27 L 24.4 29 L 23.6 27 L 21.6 26.2 L 23.6 25.4 Z" fill={tint} />
      <circle cx="32" cy="33.2" r="18.4" fill="none" stroke={tint} strokeOpacity="0.35" strokeWidth="0.6" strokeDasharray="6 40" transform="rotate(-140 32 33.2)" />
    </PolishFrame>
  );
}
