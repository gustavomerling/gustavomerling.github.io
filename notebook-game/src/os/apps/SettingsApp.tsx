import { Laptop, Monitor } from 'lucide-react';
import { useGame } from '../../game/store';
import type { OsProfile } from '../../game/slices/os';
import { OS } from '../layout';

const PROFILES: { id: OsProfile; name: string; hint: string }[] = [
  { id: 'work', name: 'Trabalho', hint: 'Limpo e organizado' },
  { id: 'case', name: 'Herdado', hint: 'Bagunçado, com pastas soltas' },
];

/** Ajustes do sistema: alterna entre os dois notebooks e mostra a resolução base. */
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
          Tela base: {OS.w} × {OS.h}
        </span>
      </div>
      <small className="settings-note">Trocar de perfil fecha as janelas abertas.</small>
    </div>
  );
}
