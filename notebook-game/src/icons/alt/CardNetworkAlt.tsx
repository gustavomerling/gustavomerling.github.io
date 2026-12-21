import { useId } from 'react';
import { FamilyTile } from '../tiles/FamilyTile';
import type { AltMarkProps } from './types';

/** Debit, option C: oversized brushed-gold EMV contact chip in a recessed bed, contactless wave arcs beside it. */
export function CardNetworkAlt({ size, palette, label }: AltMarkProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const tint = palette[0] ?? '#E0E7FF';
  const light = palette[1] ?? '#A5B4FC';
  const core = palette[2] ?? '#4F46E5';
  const gold = palette[4] ?? '#C9A227';
  const engrave = '#4A3608';

  const cx = 37;
  const cy = 32;
  const waves = [7, 11, 15].map((r) => {
    const dx = r * Math.cos((42 * Math.PI) / 180);
    const dy = r * Math.sin((42 * Math.PI) / 180);
    return `M ${cx + dx} ${cy - dy} A ${r} ${r} 0 0 1 ${cx + dx} ${cy + dy}`;
  });

  return (
    <FamilyTile family="finance" palette={palette} size={size} label={label}>
      <defs>
        <linearGradient id={`cna-gold-${uid}`} x1="0.05" y1="0" x2="0.95" y2="1">
          <stop offset="0%" stopColor="#FFF4CF" />
          <stop offset="30%" stopColor="#E9CB6A" />
          <stop offset="68%" stopColor={gold} />
          <stop offset="100%" stopColor="#7A5A12" />
        </linearGradient>
        <linearGradient id={`cna-pad-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F3DC8E" />
          <stop offset="100%" stopColor={gold} />
        </linearGradient>
        <linearGradient id={`cna-bed-${uid}`} x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0%" stopColor="#0A0B22" />
          <stop offset="100%" stopColor={core} stopOpacity="0.55" />
        </linearGradient>
        <linearGradient id={`cna-wave-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={tint} />
          <stop offset="100%" stopColor={light} />
        </linearGradient>
        <clipPath id={`cna-chip-${uid}`}>
          <rect x="11" y="20" width="26" height="24" rx="4.4" />
        </clipPath>
      </defs>

      {/* Recessed bed the chip sits in */}
      <rect x="9.6" y="18.6" width="28.8" height="26.8" rx="5.4" fill={`url(#cna-bed-${uid})`} />
      <rect x="9.6" y="18.6" width="28.8" height="26.8" rx="5.4" fill="none" stroke={light} strokeOpacity="0.35" strokeWidth="0.6" />
      <rect x="11.8" y="21.2" width="26" height="24" rx="4.4" fill="#04050F" opacity="0.6" />

      {/* Chip body */}
      <rect x="11" y="20" width="26" height="24" rx="4.4" fill={`url(#cna-gold-${uid})`} />
      <g clipPath={`url(#cna-chip-${uid})`}>
        {/* Brushed texture */}
        {[22, 24.5, 27, 29.5, 32, 34.5, 37, 39.5, 42].map((y) => (
          <line key={y} x1="11" y1={y} x2="37" y2={y + 0.6} stroke="#FFF6D8" strokeOpacity="0.12" strokeWidth="0.5" />
        ))}
        {/* Contact separations */}
        <g fill="none" stroke={engrave} strokeOpacity="0.7" strokeWidth="0.9" strokeLinecap="round">
          <path d="M 11 28 H 17.2 Q 19.4 28 19.4 25.8 V 20" />
          <path d="M 11 36 H 17.2 Q 19.4 36 19.4 38.2 V 44" />
          <path d="M 37 28 H 30.8 Q 28.6 28 28.6 25.8 V 20" />
          <path d="M 37 36 H 30.8 Q 28.6 36 28.6 38.2 V 44" />
          <path d="M 19.4 32 H 11" />
          <path d="M 28.6 32 H 37" />
        </g>
        {/* Central die pad */}
        <rect x="20.6" y="24.4" width="6.8" height="15.2" rx="1.8" fill={`url(#cna-pad-${uid})`} stroke={engrave} strokeOpacity="0.7" strokeWidth="0.8" />
        <rect x="22.2" y="27.6" width="3.6" height="8.8" rx="1" fill="none" stroke={engrave} strokeOpacity="0.35" strokeWidth="0.5" />
        {/* Diagonal sheen */}
        <path d="M 11 20 H 22 L 11 34 Z" fill="#FFFFFF" opacity="0.22" />
      </g>
      <rect x="11.4" y="20.4" width="25.2" height="23.2" rx="4" fill="none" stroke="#FFF7DC" strokeOpacity="0.55" strokeWidth="0.6" />

      {/* Contactless waves with a soft drop shadow */}
      <g fill="none" strokeLinecap="round" transform="translate(0.6 1)" stroke="#04050F" strokeOpacity="0.55">
        {waves.map((d, i) => (
          <path key={i} d={d} strokeWidth="2.8" />
        ))}
      </g>
      <g fill="none" strokeLinecap="round" stroke={`url(#cna-wave-${uid})`}>
        {waves.map((d, i) => (
          <path key={i} d={d} strokeWidth="2.8" opacity={1 - i * 0.18} />
        ))}
      </g>
      <circle cx="40.6" cy="32" r="1.3" fill={tint} />
    </FamilyTile>
  );
}
