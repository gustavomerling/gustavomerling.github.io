import { useId } from 'react';
import { FamilyTile } from '../tiles/FamilyTile';
import type { AltMarkProps } from './types';

function gearPath(cx: number, cy: number, ro: number, ri: number, teeth: number, phase: number) {
  const step = (Math.PI * 2) / teeth;
  const pt = (r: number, a: number) => `${(cx + r * Math.cos(a)).toFixed(2)} ${(cy + r * Math.sin(a)).toFixed(2)}`;
  let d = '';
  for (let i = 0; i < teeth; i++) {
    const a = phase + i * step;
    const base = step * 0.28;
    const tip = step * 0.18;
    d += `${i === 0 ? 'M' : 'L'} ${pt(ri, a - step / 2)} L ${pt(ri, a - base)} L ${pt(ro, a - tip)} L ${pt(ro, a + tip)} L ${pt(ri, a + base)} `;
  }
  return `${d}Z`;
}

function ringPath(cx: number, cy: number, r: number) {
  return `M ${cx - r} ${cy} A ${r} ${r} 0 1 0 ${cx + r} ${cy} A ${r} ${r} 0 1 0 ${cx - r} ${cy} Z`;
}

/** Settings: a large dark gear meshed with a smaller bright gear, machined grooves, hubs and bolts. */
export function SettingsAlt({ size, palette, label }: AltMarkProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const tint = palette[0] ?? '#E2E8F0';
  const light = palette[1] ?? '#CBD5E1';
  const core = palette[2] ?? '#64748B';
  const deep = palette[3] ?? '#1E293B';

  const big = { cx: 25.5, cy: 37, ro: 16, ri: 12.6, n: 10 };
  const small = { cx: 43.5, cy: 21.5, ro: 10.5, ri: 8, n: 8 };
  const bigPath = gearPath(big.cx, big.cy, big.ro, big.ri, big.n, 0.15) + ' ' + ringPath(big.cx, big.cy, 4.2);
  const smallPath = gearPath(small.cx, small.cy, small.ro, small.ri, small.n, 0.05) + ' ' + ringPath(small.cx, small.cy, 2.8);

  return (
    <FamilyTile family="tech" palette={palette} size={size} label={label}>
      <defs>
        <linearGradient id={`st-big-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={core} />
          <stop offset="55%" stopColor="#334155" />
          <stop offset="100%" stopColor={deep} />
        </linearGradient>
        <linearGradient id={`st-small-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="40%" stopColor={light} />
          <stop offset="100%" stopColor={core} />
        </linearGradient>
        <radialGradient id={`st-hub-${uid}`} cx="40%" cy="35%" r="70%">
          <stop offset="0%" stopColor={tint} />
          <stop offset="100%" stopColor={core} />
        </radialGradient>
      </defs>

      {/* Shadows */}
      <path d={bigPath} fill={deep} opacity="0.2" fillRule="evenodd" transform="translate(0.8 1.4)" />
      <path d={smallPath} fill={deep} opacity="0.2" fillRule="evenodd" transform="translate(0.8 1.4)" />

      {/* Large gear */}
      <path d={bigPath} fill={`url(#st-big-${uid})`} fillRule="evenodd" stroke={deep} strokeWidth="0.6" strokeLinejoin="round" />
      <circle cx={big.cx} cy={big.cy} r="9.6" fill="none" stroke="#0F172A" strokeOpacity="0.45" strokeWidth="1.4" />
      <circle cx={big.cx} cy={big.cy} r="10.6" fill="none" stroke={light} strokeOpacity="0.3" strokeWidth="0.6" />
      <path d={ringPath(big.cx, big.cy, 6.6) + ' ' + ringPath(big.cx, big.cy, 4.2)} fill={`url(#st-hub-${uid})`} fillRule="evenodd" />
      <circle cx={big.cx} cy={big.cy} r="4.2" fill="none" stroke={deep} strokeWidth="0.8" />
      {[0, 1, 2, 3].map((i) => {
        const a = (i * Math.PI) / 2 + Math.PI / 4;
        return <circle key={i} cx={big.cx + 5.4 * Math.cos(a)} cy={big.cy + 5.4 * Math.sin(a)} r="0.75" fill={deep} />;
      })}
      <path d={`M ${big.cx - 12} ${big.cy - 6} A 13 13 0 0 1 ${big.cx - 4} ${big.cy - 12.2}`} fill="none" stroke="#FFFFFF" strokeOpacity="0.4" strokeWidth="1" strokeLinecap="round" />

      {/* Small gear */}
      <path d={smallPath} fill={`url(#st-small-${uid})`} fillRule="evenodd" stroke={core} strokeWidth="0.6" strokeLinejoin="round" />
      <circle cx={small.cx} cy={small.cy} r="5.8" fill="none" stroke={core} strokeOpacity="0.55" strokeWidth="0.9" />
      <circle cx={small.cx} cy={small.cy} r="2.8" fill="none" stroke={deep} strokeOpacity="0.6" strokeWidth="0.8" />
      <ellipse cx={small.cx - 3.4} cy={small.cy - 4} rx="2.2" ry="1" transform={`rotate(-35 ${small.cx - 3.4} ${small.cy - 4})`} fill="#FFFFFF" opacity="0.7" />
    </FamilyTile>
  );
}
