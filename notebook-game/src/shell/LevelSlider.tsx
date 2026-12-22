import type { PointerEvent as ReactPointerEvent, ReactNode } from 'react';
import { levelFromPointer } from './shellUtils';

interface LevelSliderProps {
  value: number;
  min?: number;
  max?: number;
  onChange: (value: number) => void;
  label: string;
  icon?: ReactNode;
  vertical?: boolean;
  className?: string;
}

// Pill slider driven by pointer events (works with the in-game virtual cursor, unlike <input type=range>).
export function LevelSlider({ value, min = 0, max = 100, onChange, label, icon, vertical = false, className = '' }: LevelSliderProps) {
  const pct = ((value - min) / (max - min)) * 100;

  const start = (e: ReactPointerEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const update = (x: number, y: number) => onChange(levelFromPointer(el.getBoundingClientRect(), x, y, vertical, min, max));
    update(e.clientX, e.clientY);
    const move = (ev: PointerEvent) => update(ev.clientX, ev.clientY);
    const up = () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
  };

  return (
    <div
      className={`sh-level ${vertical ? 'vertical' : ''} ${className}`}
      role="slider"
      aria-label={label}
      aria-valuemin={min}
      aria-valuemax={max}
      aria-valuenow={value}
      tabIndex={0}
      onPointerDown={start}
      onKeyDown={(e) => {
        const stepUp = e.key === 'ArrowRight' || e.key === 'ArrowUp';
        const stepDown = e.key === 'ArrowLeft' || e.key === 'ArrowDown';
        if (stepUp || stepDown) onChange(Math.max(min, Math.min(max, value + (stepUp ? 5 : -5))));
      }}
    >
      <span className="sh-level-fill" style={vertical ? { height: `${pct}%` } : { width: `${pct}%` }} />
      {icon && <span className="sh-level-icon">{icon}</span>}
    </div>
  );
}
