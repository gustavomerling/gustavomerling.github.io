interface LockScreenProps {
  time: string;
  date: string;
  onUnlock: () => void;
}

/** Tela de bloqueio com relógio grande e dica de desbloqueio. */
export function LockScreen({ time, date, onUnlock }: LockScreenProps) {
  return (
    <div className="m-lock" onClick={onUnlock} role="button" tabIndex={0}>
      <div className="m-lock-time">{time}</div>
      <div className="m-lock-date">{date}</div>
      <div className="m-lock-notifs">
        <div className="m-lock-notif">
          <strong>Mensagens</strong>
          <span>Marina: "Não aguento mais. Descobri quem é."</span>
        </div>
        <div className="m-lock-notif">
          <strong>Banco</strong>
          <span>PIX de R$ 15.400,00 realizado.</span>
        </div>
      </div>
      <div className="m-lock-hint">Deslize para cima para desbloquear</div>
    </div>
  );
}