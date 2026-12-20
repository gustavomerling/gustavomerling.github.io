import type { BespokeLogotypeProps } from './types';

/**
 * FinalFare brand logotype (ride-hailing-alt).
 * Palette: ['#FFF4D6', '#F6C445', '#E09A12', '#6B3A12', '#1F6F8A']
 * Forward italic fare-meter wordmark with amber and teal meter rules — no symbol, no colored box.
 */
export function FinalFareLogotype({ palette }: BespokeLogotypeProps) {
  const amber = palette?.[2] ?? '#E09A12';
  const brown = palette?.[3] ?? '#6B3A12';
  const teal = palette?.[4] ?? '#1F6F8A';
  const darkAmber = '#A36804';

  return (
    <div className="logotype logotype--final-fare" aria-label="FinalFare logo">
      <div className="logotype-ff-row">
        <span className="logotype-ff-final" style={{ color: brown }}>
          Final
        </span>
        <span className="logotype-ff-fare" style={{ color: darkAmber }}>
          Fare
        </span>
      </div>
      <div className="logotype-ff-rule" aria-hidden="true">
        <span className="logotype-ff-amber" style={{ background: amber }} />
        <span className="logotype-ff-teal" style={{ background: teal }} />
      </div>
    </div>
  );
}
