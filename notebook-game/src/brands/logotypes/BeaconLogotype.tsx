import type { BespokeLogotypeProps } from './types';

/**
 * Headlines brand logotype (news-portal).
 * Palette: ['#F5F0E6', '#D6C8AE', '#8C1D18', '#4A0E0E', '#B45309']
 * Editorial serif masthead with crimson signal line and ochre bottom rule — no symbol, no colored box.
 */
export function BeaconLogotype({ palette }: BespokeLogotypeProps) {
  const red = palette?.[2] ?? '#8C1D18';
  const oxblood = palette?.[3] ?? '#4A0E0E';
  const ochre = palette?.[4] ?? '#B45309';

  return (
    <div className="logotype logotype--beacon" aria-label="Headlines logo">
      <div className="logotype-bn-top" aria-hidden="true">
        <span className="logotype-bn-line" style={{ background: red }} />
        <span className="logotype-bn-dot" style={{ background: red }} />
        <span className="logotype-bn-line" style={{ background: red }} />
      </div>
      <span className="logotype-bn-name" style={{ color: oxblood }}>
        HEADLINES
      </span>
      <span className="logotype-bn-bottom" style={{ background: ochre }} aria-hidden="true" />
    </div>
  );
}
