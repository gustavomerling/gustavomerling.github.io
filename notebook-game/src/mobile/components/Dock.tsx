import { MOBILE_DOCK, mobileAppMeta, type MobileAppId } from '../data/apps';
import { MobileAppIcon } from './MobileAppIcon';

// Glass dock with the system apps, the same on every home page.
export function Dock({ onOpen }: { onOpen: (id: MobileAppId) => void }) {
  return (
    <div className="m-dock">
      {MOBILE_DOCK.map((id) => (
        <button key={id} type="button" className="m-dock-app" onClick={() => onOpen(id)} aria-label={mobileAppMeta(id).title}>
          <MobileAppIcon app={id} size={52} />
        </button>
      ))}
    </div>
  );
}
