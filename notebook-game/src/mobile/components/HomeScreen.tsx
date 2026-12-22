import { useState } from 'react';
import { MOBILE_HOME_PAGES, type MobileAppId } from '../data/apps';
import { AppGrid } from './AppGrid';
import { ClockWidget } from './ClockWidget';
import { DeviceWidget } from './DeviceWidget';
import { Dock } from './Dock';
import { PageDots } from './PageDots';

interface HomeScreenProps {
  time: string;
  date: string;
  wifi: boolean;
  unread: number;
  onOpen: (id: MobileAppId) => void;
}

// Home screen: widget + installed apps on pages switched with the dots, system apps in the dock.
export function HomeScreen({ time, date, wifi, unread, onOpen }: HomeScreenProps) {
  const [page, setPage] = useState(0);
  return (
    <div className="m-home">
      <div className="m-pager">
        <div className="m-pager-track" style={{ transform: `translateX(${-page * 100}%)` }}>
          <section className="m-page">
            <ClockWidget time={time} date={date} wifi={wifi} unread={unread} />
            <AppGrid apps={MOBILE_HOME_PAGES[0]} onOpen={onOpen} />
          </section>
          <section className="m-page">
            <DeviceWidget />
            <AppGrid apps={MOBILE_HOME_PAGES[1]} onOpen={onOpen} />
          </section>
        </div>
      </div>
      <PageDots count={MOBILE_HOME_PAGES.length} page={page} onPage={setPage} />
      <Dock onOpen={onOpen} />
    </div>
  );
}
