import { useState } from 'react'
import { SECTIONS, type Knob, type TunerSection } from './tunerSections'

/**
 * Painel de ajuste ao vivo, só no dev (o Hud carrega com lazy atrás de `import.meta.env.DEV`).
 * Escreve direto nos objetos de config (`MOVE`, `FEEL`): vale no próximo passo. Guarda no
 * localStorage para sobreviver ao reload; "Copiar" gera o trecho para colar no arquivo de origem.
 */

function loadSaved(section: TunerSection) {
  try {
    const saved = JSON.parse(localStorage.getItem(section.storageKey) ?? '{}') as Record<string, unknown>
    for (const { key } of section.knobs) {
      const value = saved[key]
      if (typeof value === 'number' && Number.isFinite(value)) section.values[key] = value
    }
  } catch {
    localStorage.removeItem(section.storageKey)
  }
}

// O módulo só é carregado (lazy) quando o painel aparece: aplica o que foi salvo uma vez.
for (const section of SECTIONS) loadSaved(section)

function snippet(section: TunerSection): string {
  const lines = section.knobs.map(({ key }) => `  ${key}: ${section.values[key]},`)
  return [`// ${section.source}`, ...lines].join('\n')
}

/** Escreve no objeto de config do jogo (fora do componente: o config não é estado do React). */
function writeValue(section: TunerSection, key: string, value: number) {
  section.values[key] = value
}

type RowProps = { knob: Knob; section: TunerSection; onChange: () => void }

function KnobRow({ knob, section, onChange }: RowProps) {
  const value = section.values[knob.key]
  const changed = value !== section.defaults[knob.key]
  return (
    <label className={changed ? 'tuner-row changed' : 'tuner-row'}>
      <span>{knob.label}</span>
      <input
        type="range"
        min={knob.min}
        max={knob.max}
        step={knob.step}
        value={value}
        onChange={(e) => {
          writeValue(section, knob.key, Number(e.target.value))
          onChange()
        }}
      />
      <output>{value}</output>
    </label>
  )
}

const openKey = (section: TunerSection) => `${section.storageKey}:open`

function changedCount(section: TunerSection): number {
  return section.knobs.filter(({ key }) => section.values[key] !== section.defaults[key]).length
}

function Section({ section }: { section: TunerSection }) {
  const [, setVersion] = useState(0)
  const [copied, setCopied] = useState(false)
  const [open, setOpen] = useState(() => localStorage.getItem(openKey(section)) === '1')
  const toggle = (next: boolean) => {
    localStorage.setItem(openKey(section), next ? '1' : '0')
    setOpen(next)
  }
  const changed = changedCount(section)
  const refresh = () => {
    localStorage.setItem(section.storageKey, JSON.stringify(section.values))
    setCopied(false)
    setVersion((v) => v + 1)
  }
  const reset = () => {
    Object.assign(section.values, section.defaults)
    localStorage.removeItem(section.storageKey)
    setCopied(false)
    setVersion((v) => v + 1)
  }
  const copy = () => {
    void navigator.clipboard.writeText(snippet(section)).then(() => setCopied(true))
  }
  return (
    <details className="tuner-section" open={open} onToggle={(e) => toggle(e.currentTarget.open)}>
      <summary>
        {section.title}
        {changed > 0 && <span className="tuner-badge">{changed}</span>}
      </summary>
      {section.knobs.map((knob) => (
        <KnobRow key={knob.key} knob={knob} section={section} onChange={refresh} />
      ))}
      <div className="tuner-actions">
        <button type="button" onClick={copy}>{copied ? 'Copiado' : 'Copiar valores'}</button>
        <button type="button" className="secondary" onClick={reset}>Resetar</button>
      </div>
    </details>
  )
}

export default function Tuner() {
  return (
    <aside className="tuner">
      <h2>Ajustes (dev)</h2>
      {SECTIONS.map((section) => (
        <Section key={section.storageKey} section={section} />
      ))}
    </aside>
  )
}
