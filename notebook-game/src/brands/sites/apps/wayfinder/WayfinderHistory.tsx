import { ArrowLeft, Search } from 'lucide-react';
import { useDeviceItems } from '../../../../device/DeviceContext';
import { BrandLogo } from '../../../BrandLogo';
import { paletteFor } from '../../../palettes';
import { WAY_PLACES, WAY_RECENT_SEARCHES, WAY_TIMELINE } from './wayfinderData';

interface WayfinderHistoryProps {
  account: string;
  palette: string[];
  onBackToMap: () => void;
  onSelectPlace: (placeId: string) => void;
}

/** Route history and saved places, shown after signing in. */
export function WayfinderHistory({ account, palette, onBackToMap, onSelectPlace }: WayfinderHistoryProps) {
  const timeline = useDeviceItems('timeline', WAY_TIMELINE);
  const placeById = (id: string) => WAY_PLACES.find((p) => p.id === id);

  return (
    <div className="bs-wf-history">
      <button type="button" className="bs-mail-backlink" onClick={onBackToMap}>
        <ArrowLeft size={13} aria-hidden /> Back to map
      </button>
      <h2>Your history</h2>
      <p className="bs-wf-history-sub">Timeline for {account} — kept by the account, not the device.</p>

      <section aria-label="Route timeline">
        <h3>Route timeline</h3>
        <ul className="bs-wf-timeline">
          {timeline.map((visit, i) => {
            const place = placeById(visit.placeId);
            if (!place) return null;
            return (
              <li key={i}>
                <button
                  type="button"
                  className="bs-wf-visit"
                  onClick={() => onSelectPlace(place.id)}
                  aria-label={`Show ${place.name} on the map`}
                >
                  <BrandLogo brandId="maps" size={34} palette={paletteFor('maps')} />
                  <span className="bs-wf-visit-text">
                    <strong>{place.name}</strong>
                    <span>{visit.when}</span>
                    <span className="bs-wf-visit-stayed">{visit.stayed}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </section>

      <section aria-label="Saved places">
        <h3>Saved places</h3>
        <div className="bs-wf-saved">
          {WAY_PLACES.map((place) => (
            <button
              key={place.id}
              type="button"
              className="bs-wf-saved-chip"
              onClick={() => onSelectPlace(place.id)}
            >
              <BrandLogo brandId="maps" size={22} palette={palette} />
              <span>
                <strong>{place.name}</strong>
                <span>{place.detail}</span>
              </span>
            </button>
          ))}
        </div>
      </section>

      <section aria-label="Recent searches">
        <h3>Recent searches</h3>
        <ul className="bs-wf-searches">
          {WAY_RECENT_SEARCHES.map((term) => (
            <li key={term}>
              <Search size={14} aria-hidden /> “{term}”
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
