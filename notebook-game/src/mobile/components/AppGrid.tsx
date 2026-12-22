import { mobileAppMeta, type MobileAppId } from '../data/apps';
import { MobileAppIcon } from './MobileAppIcon';

// Four-column grid of app icons with their names.
export function AppGrid({ apps, onOpen }: { apps: MobileAppId[]; onOpen: (id: MobileAppId) => void }) {
  return (
    <div className="m-grid">
      {apps.map((id) => (
        <button key={id} type="button" className="m-app" onClick={() => onOpen(id)}>
          <MobileAppIcon app={id} size={54} />
          <span className="m-app-label">{mobileAppMeta(id).title}</span>
        </button>
      ))}
    </div>
  );
}
