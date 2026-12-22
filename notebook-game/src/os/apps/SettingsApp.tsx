import { Laptop, Monitor, Moon, SwatchBook, Volume2, Wifi } from 'lucide-react';
import { BrandLogo } from '../../brands/BrandLogo';
import { getBrandPalette } from '../../brands/brandLookup';
import { useGame } from '../../game/store';
import { useDevice } from '../../device/DeviceContext';
import type { OsProfile } from '../../game/slices/os';
import { OS } from '../layout';

const PROFILES: { id: OsProfile; name: string; hint: string }[] = [
  { id: 'work', name: 'Work', hint: 'Clean and organized' },
  { id: 'case', name: 'Inherited', hint: 'Messy, with loose folders' },
];

// System settings: notebook profile, the same quick settings as the tray, and the Legacy OS card.
export function SettingsApp() {
  const profile = useGame((s) => s.osProfile);
  const setOsProfile = useGame((s) => s.setOsProfile);
  const openApp = useGame((s) => s.openApp);
  const tray = useGame((s) => s.osTray);
  const setTray = useGame((s) => s.setOsTray);
  // Inside the game each notebook has one owner: profiles and the showcase stay on the preview route.
  const inGame = useDevice() !== null;

  return (
    <div className="app-settings">
      {!inGame && <div className="settings-section">
        <div className="settings-title">
          <Laptop size={13} />
          <span>Notebook profile</span>
        </div>
        <div className="settings-profiles">
          {PROFILES.map((p) => (
            <button
              key={p.id}
              type="button"
              className={`profile-card ${profile === p.id ? 'active' : ''}`}
              onClick={() => setOsProfile(p.id)}
            >
              <strong>{p.name}</strong>
              <small>{p.hint}</small>
            </button>
          ))}
        </div>
        <small className="settings-note">Switching profile closes open windows.</small>
      </div>}

      <div className="settings-section">
        <div className="settings-row">
          <Wifi size={13} />
          <span>Wi-Fi</span>
          <small>{tray.wifi ? 'Home_5G' : 'Off'}</small>
          <button type="button" className={`ds-switch ${tray.wifi ? 'on' : ''}`} onClick={() => setTray({ wifi: !tray.wifi })} aria-label="Toggle Wi-Fi" />
        </div>
        <div className="settings-row">
          <Moon size={13} />
          <span>Night light</span>
          <small>Warmer colors after dark</small>
          <button type="button" className={`ds-switch ${tray.night ? 'on' : ''}`} onClick={() => setTray({ night: !tray.night })} aria-label="Toggle night light" />
        </div>
        <label className="settings-row">
          <Volume2 size={13} />
          <span>Volume</span>
          <input type="range" min={0} max={100} value={tray.volume} onChange={(e) => setTray({ volume: Number(e.target.value) })} />
          <b>{tray.volume}</b>
        </label>
      </div>

      <div className="settings-section settings-about">
        <BrandLogo brandId="computer-os" size={28} palette={getBrandPalette('computer-os')} />
        <div className="settings-about-meta">
          <strong>Legacy OS</strong>
          <small>
            <Monitor size={10} /> by Legacy · {OS.w} × {OS.h}
          </small>
        </div>
        {!inGame && (
          <button type="button" className="ds-btn secondary" onClick={() => openApp('designsystem')}>
            <SwatchBook size={12} />
            Design System
          </button>
        )}
      </div>
    </div>
  );
}
