import { Check, type LucideIcon } from 'lucide-react'
import type { ButtonHTMLAttributes, ReactNode } from 'react'

/** Peças de UI das ferramentas de dev. Estilo em index.css (classes ui-*). */

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon?: LucideIcon
  active?: boolean
  variant?: 'default' | 'ghost'
  block?: boolean
  /** Atalho de teclado mostrado à direita. */
  kbd?: string
}

export function Button({ icon: Icon, active, variant = 'default', block, kbd, children, className = '', ...rest }: ButtonProps) {
  const cls = ['ui-btn', variant === 'ghost' && 'ui-btn--ghost', !children && 'ui-btn--icon', block && 'ui-btn--block', className]
    .filter(Boolean)
    .join(' ')
  return (
    <button type="button" className={cls} data-active={active ? 'true' : undefined} {...rest}>
      {Icon && <Icon size={14} strokeWidth={2} aria-hidden />}
      {children}
      {kbd && <kbd>{kbd}</kbd>}
    </button>
  )
}

export function Checkbox({ checked, onChange, children }: { checked: boolean; onChange: (v: boolean) => void; children: ReactNode }) {
  return (
    <label className="ui-check">
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} />
      <span className="ui-check__box">{checked && <Check size={12} strokeWidth={3.5} aria-hidden />}</span>
      {children}
    </label>
  )
}

export interface Option<T extends string> {
  value: T
  label: string
  icon?: LucideIcon
}

/** Escolha única entre poucas opções, lado a lado. */
export function Segmented<T extends string>({ value, options, onChange }: { value: T; options: Option<T>[]; onChange: (v: T) => void }) {
  return (
    <div className="ui-seg" role="radiogroup">
      {options.map((o) => (
        <Button key={o.value} icon={o.icon} active={o.value === value} role="radio" aria-checked={o.value === value} onClick={() => onChange(o.value)}>
          {o.label}
        </Button>
      ))}
    </div>
  )
}

export interface TabDef<T extends string> extends Option<T> {
  count?: number
}

export function Tabs<T extends string>({ value, tabs, onChange }: { value: T; tabs: TabDef<T>[]; onChange: (v: T) => void }) {
  return (
    <div className="ui-tabs" role="tablist">
      {tabs.map(({ value: v, label, icon: Icon, count }) => (
        <button key={v} type="button" role="tab" className="ui-tab" aria-selected={v === value} onClick={() => onChange(v)}>
          {Icon && <Icon size={15} aria-hidden />}
          {label}
          {count !== undefined && <span className="ui-tab__count">{count}</span>}
        </button>
      ))}
    </div>
  )
}

/** Filtro por categoria: "Todas" + uma pílula por categoria (só as que têm algo). */
export function Chips<T extends string>({
  value,
  options,
  onChange,
}: {
  value: T | 'all'
  options: { value: T; label: string; count: number }[]
  onChange: (v: T | 'all') => void
}) {
  const total = options.reduce((s, o) => s + o.count, 0)
  return (
    <div className="ui-chips">
      <button type="button" className="ui-chip" data-active={value === 'all'} onClick={() => onChange('all')}>
        Todas · {total}
      </button>
      {options
        .filter((o) => o.count > 0)
        .map((o) => (
          <button key={o.value} type="button" className="ui-chip" data-active={value === o.value} onClick={() => onChange(o.value)}>
            {o.label} · {o.count}
          </button>
        ))}
    </div>
  )
}
