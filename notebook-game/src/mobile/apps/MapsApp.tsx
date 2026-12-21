import { MapPin } from 'lucide-react';
import { BrandLogo } from '../../brands/BrandLogo';
import { getBrandPalette } from '../../brands/brandLookup';

// Legacy Maps maps app (Legacy): mock map with road grid, pin, and timeline places.
export function MapsApp() {
  return (
    <div className="m-maps">
      <div className="m-maps-view">
        <div className="m-maps-grid" aria-hidden />
        <div className="m-maps-badge">
          <BrandLogo brandId="maps" size={16} palette={getBrandPalette('maps')} />
          <span>Legacy Maps</span>
        </div>
        <span className="m-maps-pin">
          <MapPin size={14} color="#0284c7" />
          Palm Street, 120
        </span>
      </div>

      <div className="m-section-label">Timeline</div>
      <div className="m-maps-list">
        <div className="m-maps-item">
          <div>
            <strong>Palm Street, 120</strong>
            <small>Stayed 33 min · Last location</small>
          </div>
          <span>23:14</span>
        </div>
        <div className="m-maps-item">
          <div>
            <strong>Central Office</strong>
            <small>03/13 · Stayed 1h</small>
          </div>
          <span>21:00</span>
        </div>
        <div className="m-maps-item">
          <div>
            <strong>Baixa Hotel</strong>
            <small>03/12 · Stayed 20 min</small>
          </div>
          <span>22:10</span>
        </div>
        <div className="m-maps-item">
          <div>
            <strong>International Airport</strong>
            <small>03/15 · Departure Terminal</small>
          </div>
          <span>06:40</span>
        </div>
      </div>
    </div>
  );
}
