import { useState } from 'react';
import { ArrowLeft, Send } from 'lucide-react';

interface Chat {
  id: string;
  name: string;
  preview: string;
  time: string;
  color: string;
  unread?: number;
}

const CHATS: Chat[] = [
  { id: 'marina', name: 'Marina', preview: 'I cannot take it anymore. I found out who it is.', time: '23:14', color: '#15803d', unread: 2 },
  { id: 'henrique', name: 'Henrique Salles', preview: 'Please reply today.', time: '18:07', color: '#0369a1', unread: 1 },
  { id: 'odete', name: 'Odete', preview: 'The key is in the drawer.', time: '03/12', color: '#b45309' },
  { id: 'familia', name: 'Family group', preview: 'Does anyone know where Marina is?', time: '2d', color: '#6d28d9' },
];

// Chatto messaging app (Glasshouse): conversation list and interactive local chat.
export function MessagesApp() {
  const [open, setOpen] = useState<string | null>(null);
  const [draft, setDraft] = useState('');
  const [sent, setSent] = useState<Record<string, string[]>>({});
  const chat = CHATS.find((c) => c.id === open);

  const sendMessage = () => {
    const text = draft.trim();
    if (!chat || !text) return;
    setSent((prev) => ({ ...prev, [chat.id]: [...(prev[chat.id] ?? []), text] }));
    setDraft('');
  };

  if (chat) {
    const extras = sent[chat.id] ?? [];
    return (
      <div className="m-messages">
        <div className="m-messages-chat-head">
          <button type="button" onClick={() => setOpen(null)} aria-label="Back">
            <ArrowLeft size={14} />
          </button>
          <span className="m-avatar small" style={{ background: chat.color }}>
            {chat.name.charAt(0)}
          </span>
          <div className="m-messages-chat-meta">
            <strong>{chat.name}</strong>
            <small>Last seen {chat.time}</small>
          </div>
        </div>
        <div className="m-messages-thread">
          <div className="m-bubble in">{chat.preview}</div>
          <div className="m-bubble out">Ok, got it.</div>
          {extras.map((msg, i) => (
            <div key={i} className="m-bubble out">
              {msg}
            </div>
          ))}
        </div>
        <form
          className="m-messages-input"
          onSubmit={(e) => {
            e.preventDefault();
            sendMessage();
          }}
        >
          <input value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Message on Chatto..." />
          <button type="submit" aria-label="Send">
            <Send size={14} />
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="m-messages">
      <div className="m-messages-list">
        {CHATS.map((c) => (
          <button key={c.id} type="button" className="m-messages-row" onClick={() => setOpen(c.id)}>
            <span className="m-avatar" style={{ background: c.color }}>
              {c.name.charAt(0)}
            </span>
            <span className="m-messages-info">
              <strong>{c.name}</strong>
              <small>{c.preview}</small>
            </span>
            <span className="m-messages-meta">
              <span className="m-messages-time">{c.time}</span>
              {c.unread && <span className="m-messages-badge">{c.unread}</span>}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
