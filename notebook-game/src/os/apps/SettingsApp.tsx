import { Laptop, Monitor } from 'lucide-react';
import { useGame } from '../../game/store';
import type { OsProfile } from '../../game/slices/os';
import { OS } from '../layout';

const PROFILES: { id: OsProfile; name: string; hint: string }[] = [
  { id: 'work', name: 'Work', hint: 'Clean and organized' },
  { id: 'case', name: 'Inherited', hint: 'Messy, with loose folders' },
];

// System settings: switches between the two notebooks and shows the base resolution.
export function SettingsApp() {
  const profile = useGame((s) => s.osProfile);
  const setOsProfile = useGame((s) => s.setOsProfile);
  return (
    <div className="app-settings">
      <div className="settings-title">
        <Laptop size={14} />
        <span>Notebook</span>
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
      <div className="settings-row">
        <Monitor size={14} />
        <span>
          Base screen: {OS.w} x {OS.h}
        </span>
      </div>
      <small className="settings-note">Switching profile closes open windows.</small>
    </div>
  );
}
