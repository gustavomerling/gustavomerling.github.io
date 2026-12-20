import { useEffect, useState } from 'react';
import { ChevronLeft, Mail } from 'lucide-react';
import { useGame } from '../../game/store';
import { getMailbox, type MailMessage } from '../data/mail';

// Read-only inbox, with message list and reading.
export function MailApp() {
  const profile = useGame((s) => s.osProfile);
  const playerName = useGame((s) => s.playerName);
  const messages = getMailbox(profile, playerName);
  const [openId, setOpenId] = useState<string | null>(null);
  const [read, setRead] = useState<Set<string>>(new Set());

  useEffect(() => {
    setOpenId(null);
    setRead(new Set());
  }, [profile]);

  const open = (m: MailMessage) => {
    setOpenId(m.id);
    setRead((r) => new Set(r).add(m.id));
  };

  const current = messages.find((m) => m.id === openId);
  if (current) {
    return (
      <div className="app-mail">
        <div className="app-toolbar">
          <button type="button" className="icon-btn" onClick={() => setOpenId(null)} title="Back">
            <ChevronLeft size={14} />
          </button>
          <strong className="mail-subject">{current.subject}</strong>
        </div>
        <div className="mail-meta">
          <span>From: {current.from}</span>
          <span>{current.time}</span>
        </div>
        <div className="mail-body">{current.body}</div>
      </div>
    );
  }

  return (
    <div className="app-mail">
      <div className="app-toolbar">
        <Mail size={14} />
        <strong>Inbox</strong>
        <span className="notes-state">{messages.length} messages</span>
      </div>
      <ul className="mail-list">
        {messages.map((m) => (
          <li key={m.id}>
            <button type="button" className={`mail-row ${read.has(m.id) ? '' : 'unread'}`} onClick={() => open(m)}>
              <span className="mail-from">{m.from}</span>
              <span className="mail-time">{m.time}</span>
              <span className="mail-preview">{m.subject}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
