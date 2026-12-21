import { FamilyTile } from '../tiles/FamilyTile';
import type { AltMarkProps } from '../alt/types';
import { useSvgId } from './useSvgId';

/** Report, refined: same tilted official stamp with the check, plus ink grain, a ribbon under the seal and a glossy center. */
export function PoliceReportRefined({ size, palette, label }: AltMarkProps) {
  const uid = useSvgId();
  const paper = palette[0] ?? '#F5F0E6';
  const light = palette[1] ?? '#BFDBFE';
  const navy = palette[3] ?? '#172554';
  const ochre = palette[4] ?? '#B45309';
  const stars = [0, 72, 144, 216, 288];

  return (
    <FamilyTile family="media" palette={palette} size={size} label={label}>
      <defs>
        <radialGradient id={`pr-center-${uid}`} cx="0.4" cy="0.35" r="0.8">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor={paper} />
        </radialGradient>
        <linearGradient id={`pr-ring-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#E08A2E" />
          <stop offset="100%" stopColor={ochre} />
        </linearGradient>
      </defs>
      <g transform="rotate(-12 32 31)">
        {/* Ribbon tails */}
        <path d="M 24.6 44 L 22 53.4 L 25.8 51.4 L 28.2 54.4 L 30.6 45.6 Z" fill={ochre} />
        <path d="M 39.4 44 L 42 53.4 L 38.2 51.4 L 35.8 54.4 L 33.4 45.6 Z" fill="#8A3F07" />
        <circle cx="32" cy="31" r="18" fill={ochre} opacity="0.16" />
        <circle cx="32" cy="31" r="17.5" fill="none" stroke={`url(#pr-ring-${uid})`} strokeWidth="2.8" />
        <circle cx="32" cy="31" r="13.6" fill="none" stroke={ochre} strokeWidth="1.2" strokeDasharray="2 2.2" />
        {stars.map((a) => (
          <circle key={a} cx={32 + 15.55 * Math.sin((a * Math.PI) / 180)} cy={31 - 15.55 * Math.cos((a * Math.PI) / 180)} r="1.1" fill={light} />
        ))}
        {/* Ink grain on the ring */}
        <g fill={navy} opacity="0.5">
          <circle cx="17" cy="27" r="0.6" />
          <circle cx="45.4" cy="38.6" r="0.7" />
          <circle cx="40" cy="15.6" r="0.5" />
        </g>
        <circle cx="32" cy="31" r="9.6" fill={`url(#pr-center-${uid})`} />
        <path d="M 25.4 27.6 A 8 8 0 0 1 31 23.6" fill="none" stroke="#ffffff" strokeWidth="1.2" strokeLinecap="round" />
        <path d="M 27 31.4 L 30.6 35 L 37.4 27.6" fill="none" stroke={navy} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </FamilyTile>
  );
}
