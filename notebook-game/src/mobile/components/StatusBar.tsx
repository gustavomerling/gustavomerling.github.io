interface StatusBarProps {
  time: string;
  onLeftTap?: () => void;
  onRightTap?: () => void;
}

/** Barra de status: hora, sinal, wifi e bateria. */
export function StatusBar({ time, onLeftTap, onRightTap }: StatusBarProps) {
  return (
    <div className="m-status">
      <button type="button" className="m-status-left" onClick={onLeftTap} aria-label="Abrir notificações">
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
        <button type="button" className="m-status-battery" onClick={onRightTap} aria-label="Abrir centro de controle">
          87%
        </button>
      </div>
    </div>
  );
}