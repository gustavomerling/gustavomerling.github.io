interface StatusBarProps {
  time: string;
  onLeftTap?: () => void;
  onRightTap?: () => void;
}

// Status bar: time, signal, wifi and battery.
export function StatusBar({ time, onLeftTap, onRightTap }: StatusBarProps) {
  return (
    <div className="m-status">
      <button type="button" className="m-status-left" onClick={onLeftTap} aria-label="Open notifications">
        {time}
      </button>
      <div className="m-status-right">
        <span className="m-status-icon" aria-hidden>
          •••
        </span>
        <span className="m-status-icon" aria-hidden>
          4G
        </span>
        <span className="m-status-icon" aria-hidden>
          ▲
        </span>
        <button type="button" className="m-status-battery" onClick={onRightTap} aria-label="Open control center">
          87%
        </button>
      </div>
    </div>
  );
}