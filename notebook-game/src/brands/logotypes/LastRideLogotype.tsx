import type { BespokeLogotypeProps } from './types';

/**
 * Last Ride brand logotype (ride-hailing).
 * Palette: ['#F8E7C4', '#F5B942', '#E36A2C', '#2A241E', '#D7263D']
 * Stark uppercase transit wordmark with an orange-to-stop-red brake bar — no symbol, no colored box.
 */
export function LastRideLogotype({ palette }: BespokeLogotypeProps) {
  const orange = palette?.[2] ?? '#E36A2C';
  const asphalt = palette?.[3] ?? '#2A241E';
  const red = palette?.[4] ?? '#D7263D';

  return (
    <div className="logotype logotype--last-ride" aria-label="Last Ride logo">
      <div className="logotype-lr-row">
        <span className="logotype-lr-last" style={{ color: asphalt }}>
          LAST
        </span>
        <span className="logotype-lr-ride" style={{ color: orange }}>
          RIDE
        </span>
      </div>
      <span
        className="logotype-lr-bar"
        style={{ background: `linear-gradient(90deg, ${asphalt} 0%, ${orange} 68%, ${red} 100%)` }}
        aria-hidden="true"
      />
    </div>
  );
}
