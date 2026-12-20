import type { BespokeLogotypeProps } from './types';

/**
 * Reporta brand logotype (police-report).
 * Palette: ['#F5F0E6', '#BFDBFE', '#1E40AF', '#172554', '#B45309']
 * Official condensed municipal stamp lettering — no symbol, no colored box.
 */
export function ReportaLogotype({ palette }: BespokeLogotypeProps) {
  const blue = palette?.[2] ?? '#1E40AF';
  const navy = palette?.[3] ?? '#172554';
  const ochre = palette?.[4] ?? '#B45309';

  return (
    <div className="logotype logotype--reporta" aria-label="Reporta logo">
      <span className="logotype-rp-top" style={{ background: navy }} aria-hidden="true" />
      <span className="logotype-rp-name" style={{ color: navy }}>
        REPORTA
      </span>
      <div className="logotype-rp-bottom" aria-hidden="true">
        <span className="logotype-rp-bar" style={{ background: ochre }} />
        <span className="logotype-rp-tail" style={{ background: blue }} />
      </div>
    </div>
  );
}
