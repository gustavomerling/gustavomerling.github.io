interface LockScreenProps {
  time: string;
  date: string;
  onUnlock: () => void;
}

// Lock screen with big clock and unlock hint.
export function LockScreen({ time, date, onUnlock }: LockScreenProps) {
  return (
    <div className="m-lock" onClick={onUnlock} role="button" tabIndex={0}>
      <div className="m-lock-time">{time}</div>
      <div className="m-lock-date">{date}</div>
      <div className="m-lock-notifs">
        <div className="m-lock-notif">
          <strong>Messages</strong>
          <span>Marina: "I cannot take it anymore. I found out who it is."</span>
        </div>
        <div className="m-lock-notif">
          <strong>Banco</strong>
          <span>Instant of R$ 15,400.00 completed.</span>
        </div>
      </div>
      <div className="m-lock-hint">Swipe up to unlock</div>
    </div>
  );
}