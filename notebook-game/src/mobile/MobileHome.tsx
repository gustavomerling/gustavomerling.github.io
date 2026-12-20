import { MOBILE_APPS, type MobileAppId } from './data/screens';

const APP_ORDER: MobileAppId[] = [
  'phone',
  'messages',
  'mail',
  'browser',
  'maps',
  'photos',
  'calendar',
  'bank',
  'rides',
  'instagram',
  'facebook',
  'x',
  'bo',
  'settings',
];

/** Tela inicial do celular: grade de apps. */
export function MobileHome({ onOpen }: { onOpen: (id: MobileAppId) => void }) {
  return (
    <div className="mobile-home">
      <div className="mobile-wallpaper" aria-hidden />
      <div className="mobile-status">
        <span>09:41</span>
        <span>••• 4G 87%</span>
      </div>
      <div className="mobile-grid">
        {APP_ORDER.map((id) => {
          const meta = MOBILE_APPS[id];
          return (
            <button key={id} type="button" className="mobile-app" onClick={() => onOpen(id)}>
              <span className="mobile-app-tile">{meta.title.charAt(0)}</span>
              <span>{meta.title}</span>
            </button>
          );
        })}
      </div>
      <div className="mobile-dock">
        {['phone', 'messages', 'browser', 'camera'].map((id) => {
          const meta = MOBILE_APPS[id as MobileAppId];
          if (!meta) return null;
          return (
            <button key={id} type="button" className="mobile-dock-app" onClick={() => onOpen(id as MobileAppId)}>
              <span className="mobile-app-tile">{meta.title.charAt(0)}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
