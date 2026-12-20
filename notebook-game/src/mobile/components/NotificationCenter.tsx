interface Notification {
  id: string;
  app: string;
  title: string;
  body: string;
  time: string;
}

interface NotificationCenterProps {
  list: Notification[];
  onClear: () => void;
  onClose: () => void;
}

/** Centro de notificações com lista e botão limpar. */
export function NotificationCenter({ list, onClear, onClose }: NotificationCenterProps) {
  return (
    <div className="m-overlay m-notif" onClick={onClose}>
      <div className="m-overlay-panel" onClick={(e) => e.stopPropagation()}>
        <div className="m-overlay-head">
          <strong>Notificações</strong>
          <button type="button" onClick={onClear}>
            Limpar
          </button>
        </div>
        <div className="m-notif-list">
          {list.length === 0 && <div className="m-empty">Sem notificações</div>}
          {list.map((n) => (
            <div key={n.id} className="m-notif-item">
              <div className="m-notif-app">{n.app}</div>
              <div className="m-notif-title">{n.title}</div>
              <div className="m-notif-body">{n.body}</div>
              <div className="m-notif-time">{n.time}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}