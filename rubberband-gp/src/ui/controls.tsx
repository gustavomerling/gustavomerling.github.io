import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { audio, type UiSound } from '../audio/audio'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon?: ReactNode
  variant?: 'primary' | 'ghost' | 'big'
  sound?: UiSound
}

/** Botão com som de clique e ícone opcional. */
export function Button({ icon, variant = 'ghost', sound = 'click', children, onClick, className, ...rest }: ButtonProps) {
  return (
    <button
      type="button"
      className={`btn btn--${variant} ${className ?? ''}`}
      onPointerEnter={() => !rest.disabled && audio.ui('hover')}
      onClick={(e) => {
        audio.unlock()
        audio.ui(sound)
        onClick?.(e)
      }}
      {...rest}
    >
      {icon}
      {children && <span>{children}</span>}
    </button>
  )
}

interface SliderProps {
  label: ReactNode
  value: number
  min: number
  max: number
  step?: number
  format?: (v: number) => string
  onChange: (v: number) => void
}

export function Slider({ label, value, min, max, step = 1, format, onChange }: SliderProps) {
  return (
    <label className="slider">
      <span className="slider__label">{label}</span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
      />
      <span className="slider__value">{format ? format(value) : value}</span>
    </label>
  )
}

interface Option<T> {
  value: T
  label: string
  icon?: ReactNode
}

export function Segmented<T extends string | number>({
  options,
  value,
  onChange,
}: {
  options: Option<T>[]
  value: T
  onChange: (v: T) => void
}) {
  return (
    <div className="segmented">
      {options.map((o) => (
        <button
          key={String(o.value)}
          type="button"
          className={o.value === value ? 'is-active' : ''}
          onClick={() => {
            audio.unlock()
            audio.ui('toggle')
            onChange(o.value)
          }}
        >
          {o.icon}
          <span>{o.label}</span>
        </button>
      ))}
    </div>
  )
}
