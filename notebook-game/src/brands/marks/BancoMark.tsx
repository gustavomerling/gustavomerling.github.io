import { useId } from 'react';
import type { BespokeMarkProps } from './types';

function safeId(raw: string) {
  return raw.replace(/[^a-zA-Z0-9_-]/g, '');
}

/**
 * Estate Bank brand mark (bank — Bank of Brazil analogue).
 * Palette: ['#F5E6C8', '#C9A227', '#8B5E34', '#1E3A8A', '#16213E']
 * Monolithic neoclassical bank facade with 4 fluted-style solid pillars,
 * recessed colonnade shadow, coin-ring tympanum, and stepped marble plinth.
 */
export function BancoMark({ size = 68, bare = false, palette, label = 'Estate Bank' }: BespokeMarkProps) {
  const uid = safeId(useId());
  const tint = palette?.[0] ?? '#F5E6C8';
  const gold = palette?.[1] ?? '#C9A227';
  const bronze = palette?.[2] ?? '#8B5E34';
  const navy = palette?.[3] ?? '#1E3A8A';
  const midnight = palette?.[4] ?? '#16213E';

  // Exact symmetric 4-column layout centered around x = 32
  const columns = [16.0, 25.2, 34.4, 43.6]; // width 4.4, gap 4.8 (centers: 18.2, 27.4, 36.6, 45.8)

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      role="img"
      aria-label={`${label} mark`}
      style={{ display: 'block', flexShrink: 0 }}
    >
      <defs>
        <linearGradient id={`bc-plate-${uid}`} x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0%" stopColor={navy} />
          <stop offset="52%" stopColor={midnight} />
          <stop offset="100%" stopColor="#0C1326" />
        </linearGradient>
        <linearGradient id={`bc-gold-${uid}`} x1="0.1" y1="0" x2="0.9" y2="1">
          <stop offset="0%" stopColor={tint} />
          <stop offset="32%" stopColor={gold} />
          <stop offset="78%" stopColor="#A67E1E" />
          <stop offset="100%" stopColor={bronze} />
        </linearGradient>
        <linearGradient id={`bc-col-${uid}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={tint} />
          <stop offset="42%" stopColor={gold} />
          <stop offset="100%" stopColor={bronze} />
        </linearGradient>
        <linearGradient id={`bc-navy-col-${uid}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={navy} />
          <stop offset="60%" stopColor={midnight} />
          <stop offset="100%" stopColor="#0D152B" />
        </linearGradient>
      </defs>

      {!bare && (
        <g>
          <rect x="1" y="1" width="62" height="62" rx="12" fill={`url(#bc-plate-${uid})`} />
          <rect
            x="1.75"
            y="1.75"
            width="60.5"
            height="60.5"
            rx="11.25"
            fill="none"
            stroke={`url(#bc-gold-${uid})`}
            strokeOpacity="0.65"
            strokeWidth="1.2"
          />
          <rect
            x="5.2"
            y="5.2"
            width="53.6"
            height="53.6"
            rx="8.2"
            fill="none"
            stroke={gold}
            strokeOpacity="0.24"
            strokeWidth="1"
          />
          {/* Corner diamond flourishes typical of banknotes & sovereign seals */}
          {[
            [10.2, 10.2],
            [53.8, 10.2],
            [10.2, 53.8],
            [53.8, 53.8],
          ].map(([cx, cy], i) => (
            <rect
              key={i}
              x={cx - 1.4}
              y={cy - 1.4}
              width="2.8"
              height="2.8"
              rx="0.4"
              fill={gold}
              opacity="0.72"
              transform={`rotate(45 ${cx} ${cy})`}
            />
          ))}
        </g>
      )}

      <g transform={bare ? 'translate(32 32) scale(1.16) translate(-32 -32)' : 'translate(0 0.5)'}>
        {/* Deep dark interior colonnade backing on the tiled icon */}
        {!bare && (
          <g>
            <rect x="16.2" y="28.2" width="31.6" height="16.6" fill="#091022" opacity="0.62" />
            {/* Subtle centered vault arch void in the heart of the bank */}
            <path d="M 29.5 44.8 L 29.5 36.2 A 2.5 2.5 0 0 1 34.5 36.2 L 34.5 44.8 Z" fill="#060A16" opacity="0.82" />
          </g>
        )}

        {/* Triangular classical pediment with true transparent tympanum cutout */}
        <path
          d="M 32 11.4 L 53.2 23.8 L 10.8 23.8 Z M 32 15.2 L 19.6 21.8 L 44.4 21.8 Z"
          fill={bare ? `url(#bc-navy-col-${uid})` : `url(#bc-gold-${uid})`}
          fillRule="evenodd"
          strokeLinejoin="round"
        />
        {/* Recessed tympanum shadow backing on the tiled icon only */}
        {!bare && (
          <path d="M 32 15.2 L 44.4 21.8 L 19.6 21.8 Z" fill="#0D162C" opacity="0.88" />
        )}
        {/* Central coin / medallion crest inside tympanum */}
        <path
          fill={bare ? gold : `url(#bc-gold-${uid})`}
          fillRule="evenodd"
          d="M 32 17.55 A 1.9 1.9 0 1 0 32.01 17.55 Z M 32 18.65 A 0.8 0.8 0 1 1 31.99 18.65 Z"
        />

        {/* Architrave / entablature beam */}
        <rect
          x="13.2"
          y="24.9"
          width="37.6"
          height="3.1"
          rx="0.6"
          fill={bare ? gold : `url(#bc-gold-${uid})`}
        />

        {/* 4 monolithic classical pillars with capitals and bases */}
        {columns.map((x) => (
          <g key={x}>
            {/* Capital */}
            <rect
              x={x - 0.7}
              y="28.9"
              width="5.8"
              height="1.9"
              rx="0.45"
              fill={bare ? midnight : tint}
              opacity={bare ? 1 : 0.92}
            />
            {/* Main vertical shaft */}
            <rect
              x={x}
              y="30.8"
              width="4.4"
              height="12.2"
              fill={bare ? `url(#bc-navy-col-${uid})` : `url(#bc-col-${uid})`}
            />
            {/* Crisp flute highlight line */}
            <line
              x1={x + 1.35}
              y1="31.3"
              x2={x + 1.35}
              y2="42.5"
              stroke={bare ? '#3B5CC2' : tint}
              strokeWidth="0.65"
              strokeOpacity={bare ? '0.45' : '0.62'}
            />
            {/* Base */}
            <rect
              x={x - 0.7}
              y="43.0"
              width="5.8"
              height="1.8"
              rx="0.45"
              fill={bare ? midnight : bronze}
            />
          </g>
        ))}

        {/* Two-tier stepped stone stylobate / foundation */}
        <rect
          x="13.2"
          y="45.8"
          width="37.6"
          height="2.7"
          rx="0.6"
          fill={bare ? `url(#bc-navy-col-${uid})` : `url(#bc-gold-${uid})`}
        />
        <rect
          x="10.2"
          y="49.5"
          width="43.6"
          height="3.2"
          rx="0.7"
          fill={bare ? gold : `url(#bc-gold-${uid})`}
        />
      </g>
    </svg>
  );
}
