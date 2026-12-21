import type { BespokeLogotypeProps } from './types';

/**
 * Estate Bank brand logotype (bank).
 * Palette: ['#F5E6C8', '#C9A227', '#8B5E34', '#1E3A8A', '#16213E']
 * Classical engraved sovereign serif wordmark — no symbol, no colored box.
 */
export function BancoLogotype({ palette }: BespokeLogotypeProps) {
  const gold = palette?.[1] ?? '#C9A227';
  const navy = palette?.[3] ?? '#1E3A8A';
  const midnight = palette?.[4] ?? '#16213E';

  return (
    <div className="logotype logotype--banco" aria-label="Estate Bank logo">
      <div className="logotype-banco-top" aria-hidden="true">
        <span className="logotype-banco-hair" style={{ background: gold }} />
        <span className="logotype-banco-diamond" style={{ background: gold }} />
        <span className="logotype-banco-hair" style={{ background: gold }} />
      </div>
      <span className="logotype-banco-name" style={{ color: midnight }}>
        ESTATE BANK
      </span>
      <span className="logotype-banco-rule-main" style={{ background: navy }} aria-hidden="true" />
      <span className="logotype-banco-rule-sub" style={{ background: gold }} aria-hidden="true" />
    </div>
  );
}
