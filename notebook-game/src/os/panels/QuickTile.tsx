import type { ReactNode } from 'react';

interface QuickTileProps {
  on: boolean;
  icon: ReactNode;
  title: string;
  detail: string;
  onClick: () => void;
}

// Toggle tile of the quick settings: round icon, name and state.
export function QuickTile({ on, icon, title, detail, onClick }: QuickTileProps) {
  return (
    <button type="button" className={`os-quick-tile ${on ? 'on' : ''}`} onClick={onClick} aria-pressed={on}>
      <span className="os-quick-icon">{icon}</span>
      <span className="os-quick-text">
        <strong>{title}</strong>
        <small>{detail}</small>
      </span>
    </button>
  );
}
