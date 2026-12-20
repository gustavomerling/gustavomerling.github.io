import type { BespokeLogotypeProps } from './types';

/**
 * Iron Vault monopoly logotype (finance).
 * House palette: ['#F6EBD3', '#E2C58A', '#B8893E', '#17233F', '#1E6B4A']
 * Pure typography on a transparent background — no symbol, no colored box.
 */
export function IronVaultLogotype({ palette }: BespokeLogotypeProps) {
  const brass = palette?.[2] ?? '#B8893E';
  const navy = palette?.[3] ?? '#17233F';
  const green = palette?.[4] ?? '#1E6B4A';
  const darkBrass = '#8A6320';

  return (
    <div className="logotype logotype--iron-vault" aria-label="Iron Vault logo">
      <div className="logotype-iv-row">
        <span className="logotype-iv-iron" style={{ color: navy }}>
          IRON
        </span>
        <span className="logotype-iv-sep" style={{ background: brass }} aria-hidden="true" />
        <span className="logotype-iv-vault" style={{ color: darkBrass }}>
          VAULT
        </span>
      </div>
      <span className="logotype-iv-top-rule" style={{ background: navy }} aria-hidden="true" />
      <div className="logotype-iv-bottom-rule" aria-hidden="true">
        <span className="logotype-iv-line" style={{ background: brass }} />
        <span className="logotype-iv-led" style={{ background: green }} />
        <span className="logotype-iv-line" style={{ background: brass }} />
      </div>
    </div>
  );
}
