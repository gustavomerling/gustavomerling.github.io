import { useState } from 'react';

const CHATS = [
  { id: 'marina', name: 'Marina', preview: 'Não aguento mais. Descobri quem é.', time: '23:14' },
  { id: 'henrique', name: 'Henrique Salles', preview: 'Me responde hoje, por favor.', time: '18:07' },
  { id: 'odete', name: 'Odete', preview: 'A chave está na gaveta.', time: '12/03' },
  { id: 'familia', name: 'Grupo Família', preview: 'Alguém sabe da Marina?', time: '2 dias' },
];

/** App Mensagens: lista de conversas e chat simples. */
export function MessagesApp() {
  const [open, setOpen] = useState<string | null>(null);
  const chat = CHATS.find((c) => c.id === open);

  if (chat) {
    return (
      <div className="m-messages">
        <div className="m-messages-chat-head">
          <button type="button" onClick={() => setOpen(null)}>
            Voltar
          </button>
          <strong>{chat.name}</strong>
        </div>
        <div className="m-messages-thread">
          <div className="m-bubble in">{chat.preview}</div>
          <div className="m-bubble out">Ok, entendi.</div>
        </div>
        <div className="m-messages-input">
          <input placeholder="Mensagem" />
          <button type="button">Enviar</button>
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