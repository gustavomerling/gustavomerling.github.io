import type { ReactNode } from 'react';

interface ControlToggleProps {
  on: boolean;
  icon: ReactNode;
  label: string;
  onClick: () => void;
}

// Round toggle of the control center with its label underneath.
export function ControlToggle({ on, icon, label, onClick }: ControlToggleProps) {
  return (
    <button
      type="button"
      className={`m-ctl-toggle ${on ? 'on' : ''}`}
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      aria-pressed={on}
    >
      <span>{icon}</span>
      <small>{label}</small>
    </button>
  );
}
