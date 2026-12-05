import { Camera, Gauge, Volume2, VolumeX, X } from 'lucide-react'
import { useGame } from '../game/store'
import { Button, Segmented, Slider } from './controls'

/** Configurações (som, câmera, dificuldade), usadas no menu e na pausa. */
export function SettingsDialog({ onClose }: { onClose: () => void }) {
  const { settings, updateSettings } = useGame()
  return (
    <div className="dialog-backdrop" onClick={onClose}>
      <div className="dialog" onClick={(e) => e.stopPropagation()}>
        <header className="dialog__head">
          <h2>Configurações</h2>
          <Button icon={<X size={18} />} sound="back" onClick={onClose} aria-label="Fechar" />
        </header>
        <section className="dialog__body">
          <div className="field">
            <span className="field__label">
              {settings.muted ? <VolumeX size={16} /> : <Volume2 size={16} />} Som
            </span>
            <div className="field__row">
              <Slider
                label="Volume"
                min={0}
                max={100}
                value={Math.round(settings.volume * 100)}
                format={(v) => `${v}%`}
                onChange={(v) => updateSettings({ volume: v / 100 })}
              />
              <Segmented
                options={[
                  { value: 'on', label: 'Ligado' },
                  { value: 'off', label: 'Mudo' },
                ]}
                value={settings.muted ? 'off' : 'on'}
                onChange={(v) => updateSettings({ muted: v === 'off' })}
              />
            </div>
          </div>
          <div className="field">
            <span className="field__label">
              <Camera size={16} /> Câmera
            </span>
            <Segmented
              options={[
                { value: 'autorama', label: 'Autorama (norte fixo)' },
                { value: 'chase', label: 'Atrás do carro' },
              ]}
              value={settings.camera}
              onChange={(v) => updateSettings({ camera: v })}
            />
          </div>
          <div className="field">
            <span className="field__label">
              <Gauge size={16} /> Dificuldade dos rivais
            </span>
            <Segmented
              options={[
                { value: 'easy', label: 'Fácil' },
                { value: 'normal', label: 'Normal' },
                { value: 'hard', label: 'Difícil' },
              ]}
              value={settings.difficulty}
              onChange={(v) => updateSettings({ difficulty: v })}
            />
          </div>
        </section>
      </div>
    </div>
  )
}

const KEYS: [string[], string][] = [
  [['W', '↑'], 'Acelerar'],
  [['S', '↓'], 'Frear / ré'],
  [['A', 'D', '←', '→'], 'Esterçar (relativo ao carro)'],
  [['Espaço'], 'Freio de mão (drift)'],
  [['R'], 'Voltar para a pista'],
  [['Esc', 'P'], 'Pausar'],
  [['M'], 'Ligar/desligar som'],
]

export function HelpDialog({ onClose }: { onClose: () => void }) {
  return (
    <div className="dialog-backdrop" onClick={onClose}>
      <div className="dialog" onClick={(e) => e.stopPropagation()}>
        <header className="dialog__head">
          <h2>Como jogar</h2>
          <Button icon={<X size={18} />} sound="back" onClick={onClose} aria-label="Fechar" />
        </header>
        <section className="dialog__body help">
          <ol className="help__steps">
            <li>Na oficina, solte um elástico na mesa. Agarre e arremesse até gostar do formato.</li>
            <li>O elástico vira a pista: onde ele se cruza nasce uma ponte e uma passagem por baixo.</li>
            <li>Escolha o piso (asfalto, terra ou misto) e corra contra os rivais.</li>
          </ol>
          <ul className="keys">
            {KEYS.map(([keys, label]) => (
              <li key={label}>
                <span className="keys__caps">
                  {keys.map((k) => (
                    <kbd key={k}>{k}</kbd>
                  ))}
                </span>
                <span>{label}</span>
              </li>
            ))}
          </ul>
          <p className="panel__note">
            Na câmera autorama o norte fica sempre para cima: quando o carro desce a tela, esquerda e direita
            continuam sendo as do volante.
          </p>
        </section>
      </div>
    </div>
  )
}
