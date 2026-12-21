import { useId } from 'react';
import { FamilyTile } from '../tiles/FamilyTile';
import type { AltMarkProps } from './types';

/** Report, option C: layered silver police shield with a navy enamel field, a bevelled ochre star and a blank ribbon. */
export function PoliceReportAlt({ size, palette, label }: AltMarkProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const tint = palette[0] ?? '#F5F0E6';
  const light = palette[1] ?? '#BFDBFE';
  const deep = palette[3] ?? '#172554';
  const accent = palette[4] ?? '#B45309';
  const engrave = '#0B1230';

  const badge =
    'M 32 11.5 Q 37.5 15.5 45 14.5 Q 47 22 46 29 Q 44.6 41.4 32 50.8 Q 19.4 41.4 18 29 Q 17 22 19 14.5 Q 26.5 15.5 32 11.5 Z';
  const scaleAbout = (s: number) => `translate(32 30) scale(${s}) translate(-32 -30)`;

  // Bevelled five-point star: each point split into a lit and a shaded facet.
  const scx = 32;
  const scy = 29.6;
  const R = 9.2;
  const r = 3.9;
  const pt = (rad: number, deg: number) => {
    const a = ((deg - 90) * Math.PI) / 180;
    return `${(scx + Math.cos(a) * rad).toFixed(2)} ${(scy + Math.sin(a) * rad).toFixed(2)}`;
  };
  const facets = [0, 1, 2, 3, 4].flatMap((k) => {
    const tip = pt(R, k * 72);
    const left = pt(r, k * 72 - 36);
    const right = pt(r, k * 72 + 36);
    return [
      { d: `M ${scx} ${scy} L ${left} L ${tip} Z`, lit: true, key: `${k}l` },
      { d: `M ${scx} ${scy} L ${tip} L ${right} Z`, lit: false, key: `${k}r` },
    ];
  });
  const starOutline = `M ${[0, 1, 2, 3, 4]
    .flatMap((k) => [pt(R, k * 72), pt(r, k * 72 + 36)])
    .join(' L ')} Z`;

  return (
    <FamilyTile family="media" palette={palette} size={size} label={label}>
      <defs>
        <linearGradient id={`pra-silver-${uid}`} x1="0.1" y1="0" x2="0.9" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="30%" stopColor={tint} />
          <stop offset="65%" stopColor={light} />
          <stop offset="100%" stopColor="#6B7A99" />
        </linearGradient>
        <linearGradient id={`pra-enamel-${uid}`} x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0%" stopColor={deep} />
          <stop offset="100%" stopColor="#070C22" />
        </linearGradient>
        <linearGradient id={`pra-lit-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F8CF85" />
          <stop offset="100%" stopColor={accent} />
        </linearGradient>
        <linearGradient id={`pra-dark-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={accent} />
          <stop offset="100%" stopColor="#5E2A04" />
        </linearGradient>
        <clipPath id={`pra-clip-${uid}`}>
          <path d={badge} />
        </clipPath>
      </defs>

      {/* Shadow, outer silver shell, engraved line, inner raised rim */}
      <path d={badge} fill="#000000" opacity="0.4" transform="translate(1 1.3)" />
      <path d={badge} fill={`url(#pra-silver-${uid})`} />
      <path d={badge} fill="none" stroke={engrave} strokeOpacity="0.55" strokeWidth="0.7" transform={scaleAbout(0.9)} />
      <path d={badge} fill={`url(#pra-silver-${uid})`} transform={scaleAbout(0.84)} />
      <path d={badge} fill={`url(#pra-enamel-${uid})`} transform={scaleAbout(0.76)} />

      {/* Sheen across the left shoulder */}
      <g clipPath={`url(#pra-clip-${uid})`}>
        <path d="M 17 14 L 25 14 L 18 34 L 17 34 Z" fill="#FFFFFF" opacity="0.35" />
      </g>

      {/* Rivets on the shoulders */}
      {[
        [20.6, 17.2],
        [43.4, 17.2],
        [32, 14.4],
      ].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="0.85" fill={engrave} opacity="0.55" />
      ))}

      {/* Bevelled star */}
      <path d={starOutline} fill="#000000" opacity="0.45" transform="translate(0.6 0.9)" />
      {facets.map((f) => (
        <path key={f.key} d={f.d} fill={f.lit ? `url(#pra-lit-${uid})` : `url(#pra-dark-${uid})`} />
      ))}
      <path d={starOutline} fill="none" stroke="#3A1A02" strokeOpacity="0.5" strokeWidth="0.4" strokeLinejoin="round" />
      <circle cx={scx} cy={scy} r="2.3" fill={`url(#pra-silver-${uid})`} />
      <circle cx={scx} cy={scy} r="1.2" fill={deep} />

      {/* Blank ribbon across the lower field */}
      <path d="M 21 42.4 H 24.4 V 46.2 H 21 L 22.4 44.3 Z" fill={light} />
      <path d="M 43 42.4 H 39.6 V 46.2 H 43 L 41.6 44.3 Z" fill={light} />
      <path d="M 23.4 40.8 H 40.6 V 44.8 H 23.4 Z" fill={`url(#pra-silver-${uid})`} />
      <line x1="25.4" y1="42.8" x2="38.6" y2="42.8" stroke={engrave} strokeOpacity="0.55" strokeWidth="0.9" strokeDasharray="2.2 0.9" />
      <path d="M 23.4 40.8 H 40.6" stroke="#FFFFFF" strokeOpacity="0.7" strokeWidth="0.5" />
    </FamilyTile>
  );
}
