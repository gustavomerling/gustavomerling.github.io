import { useState } from 'react';

const CHATS = [
  { id: 'marina', name: 'Marina', preview: 'I cannot take it anymore. I found out who it is.', time: '23:14' },
  { id: 'henrique', name: 'Henrique Salles', preview: 'Please reply today.', time: '18:07' },
  { id: 'odete', name: 'Odete', preview: 'The key is in the drawer.', time: '03/12' },
  { id: 'familia', name: 'Family group', preview: 'Does anyone know where Marina is?', time: '2 days' },
];

// Messages app: conversation list and simple chat.
export function MessagesApp() {
  const [open, setOpen] = useState<string | null>(null);
  const chat = CHATS.find((c) => c.id === open);

  if (chat) {
    return (
      <div className="m-messages">
        <div className="m-messages-chat-head">
          <button type="button" onClick={() => setOpen(null)}>
            Back
          </button>
          <strong>{chat.name}</strong>
        </div>
        <div className="m-messages-thread">
          <div className="m-bubble in">{chat.preview}</div>
          <div className="m-bubble out">Ok, got it.</div>
        </div>
        <div className="m-messages-input">
          <input placeholder="Message" />
          <button type="button">Send</button>
        </div>
      </div>
    );
  }

  return (
    <div className="m-messages">
      <div className="m-messages-list">
        {CHATS.map((c) => (
          <button key={c.id} type="button" className="m-messages-row" onClick={() => setOpen(c.id)}>
            <span className="m-avatar">{c.name.charAt(0)}</span>
            <span className="m-messages-info">
              <strong>{c.name}</strong>
              <small>{c.preview}</small>
            </span>
            <span className="m-messages-time">{c.time}</span>
          </button>
        ))}
      </div>
    </div>
  );
}