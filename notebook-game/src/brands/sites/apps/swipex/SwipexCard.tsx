import { SWIPEX_CARD } from './swipexData';

interface SwipexCardProps {
  holder: string;
}

/** The Swipex credit card visual (virtual card ending 4821). */
export function SwipexCard({ holder }: SwipexCardProps) {
  return (
    <div
      className="bs-swx-card"
      role="img"
      aria-label={`Swipex credit card ending ${SWIPEX_CARD.last4}`}
    >
      <div className="bs-swx-card-top">
        <span className="bs-swx-card-brand">SWIPEX</span>
        <span className="bs-swx-card-chip" aria-hidden />
      </div>
      <span className="bs-swx-card-number">•••• •••• •••• {SWIPEX_CARD.last4}</span>
      <div className="bs-swx-card-foot">
        <span>
          <em>Card holder</em>
          <strong>{holder}</strong>
        </span>
        <span>
          <em>Expires</em>
          <strong>{SWIPEX_CARD.expiry}</strong>
        </span>
      </div>
    </div>
  );
}
