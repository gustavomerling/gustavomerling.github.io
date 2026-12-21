import { useState } from 'react';
import { BatteryFull, HardDrive, SwatchBook, Wifi } from 'lucide-react';
import { BrandLogo } from '../../brands/BrandLogo';
import { getBrandPalette } from '../../brands/brandLookup';
import { MOBILE_APPS, MOBILE_DOCK, MOBILE_HOME_PAGES, type MobileAppId } from '../data/apps';
import { MobileAppIcon } from './MobileAppIcon';

interface HomeScreenProps {
  time: string;
  date: string;
  wifi: boolean;
  onOpen: (id: MobileAppId) => void;
}

const TOTAL_PAGES = 2;

// Legacy Mobile home screen with pages switched with the dots, unified squircle icons, and glass dock.
export function HomeScreen({ time, date, wifi, onOpen }: HomeScreenProps) {
  const [page, setPage] = useState(0);
  return (
    <div className="m-home">
      <div className="m-pager-viewport">
        <div className="m-pager-track" style={{ transform: `translateX(${-page * 100}%)` }}>
          {/* Page 1: Clock widget + unified icon grid */}
          <section className="m-page">
            <div className="m-home-widget">
              <div className="m-home-clock">
                <strong>{time}</strong>
                <span>{date}</span>
              </div>
              <div className="m-home-os-pill">
                <BrandLogo brandId="mobile-os" size={16} palette={getBrandPalette('mobile-os')} />
                <span>Legacy Mobile</span>
              </div>
            </div>

            <div className="m-grid">
              {MOBILE_HOME_PAGES[0].map((id) => {
                const meta = MOBILE_APPS[id];
                return (
                  <button key={id} type="button" className="m-app" onClick={() => onOpen(id)}>
                    <MobileAppIcon app={id} size={52} />
                    <span className="m-app-label">{meta.title}</span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Page 2: System overview & Legacy Design System */}
          <section className="m-page">
            <div className="m-home-widget m-home-status-card">
              <div className="m-status-card-head">
                <BrandLogo brandId="mobile-os" size={20} palette={getBrandPalette('mobile-os')} />
                <div>
                  <strong>Legacy Mobile OS 1.0</strong>
                  <small>by Legacy · Use the dots for more</small>
                </div>
              </div>
              <div className="m-status-card-stats">
                <span><Wifi size={12} /> {wifi ? 'Connected' : 'Off'}</span>
                <span><BatteryFull size={12} /> 87%</span>
                <span><HardDrive size={12} /> 42 GB</span>
              </div>
            </div>

            <button
              type="button"
              className="m-home-ds-card"
              onClick={() => onOpen('designsystem')}
            >
              <SwatchBook size={18} />
              <div>
                <strong>Design System</strong>
                <small>Shared tokens, squircles & UI kit</small>
              </div>
            </button>

            <div className="m-grid compact">
              {(['designsystem', 'settings', 'browser'] as MobileAppId[]).map((id) => (
                <button key={id} type="button" className="m-app" onClick={() => onOpen(id)}>
                  <MobileAppIcon app={id} size={52} />
                  <span className="m-app-label">{MOBILE_APPS[id].title}</span>
                </button>
              ))}
            </div>
          </section>
        </div>
      </div>

      <div className="m-home-bottom">
        <div className="m-page-dots" role="tablist" aria-label="Home pages">
          {Array.from({ length: TOTAL_PAGES }).map((_, i) => (
            <button
              key={i}
              type="button"
              role="tab"
              aria-selected={page === i}
              aria-label={`Page ${i + 1}`}
              className={page === i ? 'active' : ''}
              onClick={() => setPage(i)}
            />
          ))}
        </div>
        <div className="m-dock">
          {MOBILE_DOCK.map((id) => {
            const meta = MOBILE_APPS[id];
            return (
              <button key={id} type="button" className="m-dock-app" onClick={() => onOpen(id)} aria-label={meta.title}>
                <MobileAppIcon app={id} size={46} />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
