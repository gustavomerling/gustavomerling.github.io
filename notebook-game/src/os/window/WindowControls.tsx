import { Maximize2, Minimize2, Minus, X } from 'lucide-react';

interface WindowControlsProps {
  maximized: boolean;
  onMinimize: () => void;
  onMaximize: () => void;
  onClose: () => void;
}

// Minimize, maximize/restore and close, grouped on the right of the title bar.
export function WindowControls({ maximized, onMinimize, onMaximize, onClose }: WindowControlsProps) {
  return (
    <div className="os-window-controls" onPointerDown={(e) => e.stopPropagation()}>
      <button type="button" onClick={onMinimize} title="Minimize" aria-label="Minimize">
        <Minus size={12} strokeWidth={2.4} />
      </button>
      <button type="button" onClick={onMaximize} title={maximized ? 'Restore' : 'Maximize'} aria-label={maximized ? 'Restore' : 'Maximize'}>
        {maximized ? <Minimize2 size={11} strokeWidth={2.4} /> : <Maximize2 size={11} strokeWidth={2.4} />}
      </button>
      <button type="button" className="close" onClick={onClose} title="Close" aria-label="Close">
        <X size={13} strokeWidth={2.4} />
      </button>
    </div>
  );
}
