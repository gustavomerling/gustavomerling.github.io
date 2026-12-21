import { Laptop, Monitor, SwatchBook } from 'lucide-react';
import { BrandLogo } from '../../brands/BrandLogo';
import { getBrandPalette } from '../../brands/brandLookup';
import { useGame } from '../../game/store';
import type { OsProfile } from '../../game/slices/os';
import { OS } from '../layout';

const PROFILES: { id: OsProfile; name: string; hint: string }[] = [
  { id: 'work', name: 'Work', hint: 'Clean and organized' },
  { id: 'case', name: 'Inherited', hint: 'Messy, with loose folders' },
];

// System settings: switches notebook profile, shows Legacy OS specs, and links to Design System.
export function SettingsApp() {
  const profile = useGame((s) => s.osProfile);
  const setOsProfile = useGame((s) => s.setOsProfile);
  const openApp = useGame((s) => s.openApp);

  return (
    <div className="app-settings">
      <div className="settings-section">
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
      </div>

      <div className="settings-section settings-about">
        <BrandLogo brandId="computer-os" size={28} palette={getBrandPalette('computer-os')} />
        <div className="settings-about-meta">
          <strong>Legacy OS OS</strong>
          <small>
            <Monitor size={10} /> by Legacy · {OS.w} × {OS.h}
          </small>
        </div>
        <button type="button" className="ds-btn secondary" onClick={() => openApp('designsystem')}>
          <SwatchBook size={12} />
          Design System
        </button>
      </div>
    </div>
  );
}
