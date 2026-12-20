import type { BespokeLogotypeProps } from './types';

/**
 * Graveyard Shift monopoly logotype (transport).
 * House palette: ['#F4E2C4', '#E7A04A', '#D4652C', '#241C16', '#E23B32']
 * Heavy industrial condensed wordmark over a dashed highway centerline — no symbol, no colored box.
 */
export function GraveyardShiftLogotype({ palette }: BespokeLogotypeProps) {
  const amber = palette?.[1] ?? '#E7A04A';
  const rust = palette?.[2] ?? '#D4652C';
  const asphalt = palette?.[3] ?? '#241C16';
  const red = palette?.[4] ?? '#E23B32';

  return (
    <div className="logotype logotype--graveyard-shift" aria-label="Graveyard Shift logo">
      <div className="logotype-gs-row">
        <span className="logotype-gs-main" style={{ color: asphalt }}>
          GRAVEYARD
        </span>
        <span className="logotype-gs-accent" style={{ color: rust }}>
          SHIFT
        </span>
      </div>
      <div className="logotype-gs-road" aria-hidden="true">
        <span style={{ background: asphalt, flex: 3 }} />
        <span style={{ background: amber, flex: 1.4 }} />
        <span style={{ background: rust, flex: 2.2 }} />
        <span style={{ background: red, flex: 0.7 }} />
      </div>
    </div>
  );
}
