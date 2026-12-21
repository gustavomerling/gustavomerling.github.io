import { useId } from 'react';
import { FamilyTile } from '../tiles/FamilyTile';
import type { AltMarkProps } from './types';

/** Calculator: four glossy rounded tiles in a 2x2 square with plus, minus, times and an amber equals. */
export function CalculatorAlt({ size, palette, label }: AltMarkProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const tint = palette[0] ?? '#F1F5F9';
  const light = palette[1] ?? '#CBD5E1';
  const core = palette[2] ?? '#64748B';
  const deep = palette[3] ?? '#334155';
  const accent = palette[4] ?? '#F59E0B';

  const tiles = [
    { x: 11.5, y: 11.5, kind: 'plus' },
    { x: 33.5, y: 11.5, kind: 'minus' },
    { x: 11.5, y: 33.5, kind: 'times' },
    { x: 33.5, y: 33.5, kind: 'equals' },
  ] as const;
  const s = 19;

  return (
    <FamilyTile family="tech" palette={palette} size={size} label={label}>
      <defs>
        <linearGradient id={`ca-key-${uid}`} x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0%" stopColor={core} />
          <stop offset="100%" stopColor={deep} />
        </linearGradient>
        <linearGradient id={`ca-amber-${uid}`} x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0%" stopColor="#FCD34D" />
          <stop offset="55%" stopColor={accent} />
          <stop offset="100%" stopColor="#B45309" />
        </linearGradient>
        <linearGradient id={`ca-sheen-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
      </defs>

      {tiles.map((t) => {
        const cx = t.x + s / 2;
        const cy = t.y + s / 2;
        const amber = t.kind === 'equals';
        const glyph = amber ? '#FFFFFF' : tint;
        return (
          <g key={t.kind}>
            {/* Key base (depth) */}
            <rect x={t.x} y={t.y + 1.4} width={s} height={s} rx="5" fill={amber ? '#92400E' : '#1E293B'} opacity="0.85" />
            <rect x={t.x} y={t.y} width={s} height={s} rx="5" fill={amber ? `url(#ca-amber-${uid})` : `url(#ca-key-${uid})`} />
            <rect x={t.x + 0.6} y={t.y + 0.6} width={s - 1.2} height={s - 1.2} rx="4.4" fill="none" stroke={amber ? '#FDE68A' : light} strokeOpacity="0.4" strokeWidth="0.8" />
            <path d={`M ${t.x + 5} ${t.y + 1} H ${t.x + s - 5} Q ${t.x + s - 1} ${t.y + 1} ${t.x + s - 1} ${t.y + 5} V ${t.y + 7.5} H ${t.x + 1} V ${t.y + 5} Q ${t.x + 1} ${t.y + 1} ${t.x + 5} ${t.y + 1} Z`} fill={`url(#ca-sheen-${uid})`} />

            {/* Glyph drop shadow + glyph */}
            {[0, 1].map((layer) => {
              const fill = layer === 0 ? '#0F172A' : glyph;
              const op = layer === 0 ? 0.35 : 1;
              const dy = layer === 0 ? 0.8 : 0;
              return (
                <g key={layer} fill={fill} opacity={op} transform={`translate(0 ${dy})`}>
                  {t.kind === 'plus' && (
                    <>
                      <rect x={cx - 5.5} y={cy - 1.5} width="11" height="3" rx="1.5" />
                      <rect x={cx - 1.5} y={cy - 5.5} width="3" height="11" rx="1.5" />
                    </>
                  )}
                  {t.kind === 'minus' && <rect x={cx - 5.5} y={cy - 1.5} width="11" height="3" rx="1.5" />}
                  {t.kind === 'times' && (
                    <g transform={`rotate(45 ${cx} ${cy})`}>
                      <rect x={cx - 5.5} y={cy - 1.5} width="11" height="3" rx="1.5" />
                      <rect x={cx - 1.5} y={cy - 5.5} width="3" height="11" rx="1.5" />
                    </g>
                  )}
                  {t.kind === 'equals' && (
                    <>
                      <rect x={cx - 5.5} y={cy - 4} width="11" height="3" rx="1.5" />
                      <rect x={cx - 5.5} y={cy + 1} width="11" height="3" rx="1.5" />
                    </>
                  )}
                </g>
              );
            })}
          </g>
        );
      })}
    </FamilyTile>
  );
}
