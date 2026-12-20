import { useState } from 'react';
import { CreditCard, MapPin, Navigation } from 'lucide-react';
import { BrandLogo } from '../../brands/BrandLogo';
import { getBrandPalette } from '../../brands/brandLookup';

// LastRide app (Graveyard Shift): request a ride and trip history.
export function RidesApp() {
  const [requested, setRequested] = useState(false);

  return (
    <div className="m-rides">
      <div className="m-rides-banner">
        <BrandLogo brandId="ride-hailing" size={28} palette={getBrandPalette('ride-hailing')} />
        <div>
          <strong>LastRide</strong>
          <small>Graveyard Shift · 24h dispatch</small>
        </div>
      </div>

      <div className="m-rides-card">
        <div className="m-rides-route">
          <div className="m-rides-field">
            <Navigation size={12} className="m-rides-dot from" />
            <span>Current location</span>
          </div>
          <div className="m-rides-field">
            <MapPin size={12} className="m-rides-dot to" />
            <span>Departure Terminal</span>
          </div>
        </div>
        <div className="m-rides-pay">
          <CreditCard size={12} />
          <span>Swipex •••• 4821</span>
          <strong>R$ 47.20</strong>
        </div>
        <button
          type="button"
          className={`m-rides-btn ${requested ? 'done' : ''}`}
          onClick={() => setRequested((v) => !v)}
        >
          {requested ? 'Driver assigned — 4 min away' : 'Request LastRide'}
        </button>
      </div>

      <div className="m-section-label">Past trips</div>
      <div className="m-rides-history">
        <div className="m-rides-item">
          <div>
            <strong>Airport → Departure Terminal</strong>
            <small>03/14, 23:52 · 22 min</small>
          </div>
          <span>R$ 47.20</span>
        </div>
        <div className="m-rides-item">
          <div>
            <strong>Office → Palm Street, 120</strong>
            <small>03/12, 22:10 · 11 min</small>
          </div>
          <span>R$ 18.90</span>
        </div>
      </div>
    </div>
  );
}
