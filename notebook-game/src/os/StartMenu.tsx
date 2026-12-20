import { useGame } from '../game/store';
import { APP_META, APP_ORDER } from './appMeta';

// Start menu: all apps in a grid, with the current profile in the footer.
export function StartMenu() {
  const open = useGame((s) => s.osStartOpen);
  const openApp = useGame((s) => s.openApp);
  const profile = useGame((s) => s.osProfile);
  if (!open) return null;
  return (
    <div className="os-start-menu">
      <div className="os-start-apps">
        {APP_ORDER.map((id) => {
          const meta = APP_META[id];
          const Icon = meta.icon;
          return (
            <button key={id} type="button" className="os-start-app" onClick={() => openApp(id)}>
              <span className="os-icon-tile">
                <Icon size={18} />
              </span>
              <span>{meta.title}</span>
            </button>
          );
        })}
      </div>
      <div className="os-start-foot">
        <span className="os-avatar">{profile === 'work' ? 'T' : 'M'}</span>
        <div>
          <strong>{profile === 'work' ? 'Work notebook' : 'Marina\'s notebook'}</strong>
          <small>BoxOS · 640 x 360</small>
        </div>
      </div>
    </div>
  );
}
