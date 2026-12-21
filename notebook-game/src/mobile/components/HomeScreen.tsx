import { useState } from 'react';
import { BatteryFull, HardDrive, Wifi, WifiOff } from 'lucide-react';
import { BrandLogo } from '../../brands/BrandLogo';
import { getBrandPalette } from '../../brands/brandLookup';
import { MOBILE_DOCK, MOBILE_HOME_PAGES, mobileAppMeta, type MobileAppId } from '../data/apps';
import { MobileAppIcon } from './MobileAppIcon';

interface HomeScreenProps {
  time: string;
  date: string;
  wifi: boolean;
  onOpen: (id: MobileAppId) => void;
}

function AppGrid({ apps, onOpen }: { apps: MobileAppId[]; onOpen: (id: MobileAppId) => void }) {
  return (
    <div className="m-grid">
      {apps.map((id) => (
        <button key={id} type="button" className="m-app" onClick={() => onOpen(id)}>
          <MobileAppIcon app={id} size={52} />
          <span className="m-app-label">{mobileAppMeta(id).title}</span>
        </button>
      ))}
    </div>
  );
}

// Legacy Mobile home screen: installed apps on pages switched with the dots, system apps in the dock.
export function HomeScreen({ time, date, wifi, onOpen }: HomeScreenProps) {
  const [page, setPage] = useState(0);
  return (
    <div className="m-home">
      <div className="m-pager-viewport">
        <div className="m-pager-track" style={{ transform: `translateX(${-page * 100}%)` }}>
          <section className="m-page">
            <div className="m-home-widget">
              <div className="m-home-clock">
                <strong>{time}</strong>
                <span>{date}</span>
              </div>
            </div>
            <AppGrid apps={MOBILE_HOME_PAGES[0]} onOpen={onOpen} />
          </section>

          <section className="m-page">
            <div className="m-home-widget m-home-status-card">
              <div className="m-status-card-head">
                <BrandLogo brandId="mobile-os" size={20} palette={getBrandPalette('mobile-os')} />
                <div>
                  <strong>Legacy Mobile</strong>
                  <small>by Legacy · every other site is in the Browser</small>
                </div>
              </div>
              <div className="m-status-card-stats">
                <span>{wifi ? <Wifi size={12} /> : <WifiOff size={12} />} {wifi ? 'Connected' : 'Offline'}</span>
                <span><BatteryFull size={12} /> 87%</span>
                <span><HardDrive size={12} /> 42 GB</span>
              </div>
            </div>
            <AppGrid apps={MOBILE_HOME_PAGES[1]} onOpen={onOpen} />
          </section>
        </div>
      </div>

      <div className="m-home-bottom">
        <div className="m-page-dots" role="tablist" aria-label="Home pages">
          {MOBILE_HOME_PAGES.map((_, i) => (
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
          {MOBILE_DOCK.map((id) => (
            <button key={id} type="button" className="m-dock-app" onClick={() => onOpen(id)} aria-label={mobileAppMeta(id).title}>
              <MobileAppIcon app={id} size={46} />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
