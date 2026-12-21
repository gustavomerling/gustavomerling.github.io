import { BancoMark } from '../../brands/marks/BancoMark';
import type { AltMarkProps } from '../alt/types';
import { PolishFrame } from './PolishFrame';
import { useSvgId } from './useSvgId';

/** Estate Bank, refined: the same colonnade, with a warm light in the vault doorway, a pediment glint and a light sweep. */
export function BankRefined({ size, palette, label }: AltMarkProps) {
  const uid = useSvgId();
  const tint = palette[0] ?? '#F5E6C8';
  const gold = palette[1] ?? '#C9A227';
  return (
    <PolishFrame size={size} label={label} radius={12} base={<BancoMark size={64} palette={palette} label={label} />}>
      <defs>
        <radialGradient id={`bk-door-${uid}`} cx="0.5" cy="1" r="0.9">
          <stop offset="0%" stopColor={gold} stopOpacity="0.9" />
          <stop offset="100%" stopColor={gold} stopOpacity="0" />
        </radialGradient>
      </defs>
      <path d="M 29.9 45.3 L 29.9 37 A 2.1 2.1 0 0 1 34.1 37 L 34.1 45.3 Z" fill={`url(#bk-door-${uid})`} />
      <path d="M 32 9.4 L 32.8 11.4 L 34.8 12.2 L 32.8 13 L 32 15 L 31.2 13 L 29.2 12.2 L 31.2 11.4 Z" fill={tint} opacity="0.9" />
    </PolishFrame>
  );
}
