import { useState } from 'react';
import { Phone, Delete } from 'lucide-react';

const KEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '*', '0', '#'];

/** App Telefone: discador e chamadas recentes. */
export function PhoneApp() {
  const [number, setNumber] = useState('');
  const [calling, setCalling] = useState(false);

  return (
    <div className="m-phone">
      <div className="m-phone-display">{number || ' '}</div>
      {calling && <div className="m-phone-status">Chamando…</div>}
      <div className="m-keypad">
        {KEYS.map((k) => (
          <button key={k} type="button" onClick={() => setNumber((n) => n + k)}>
            {k}
          </button>
        ))}
      </div>
      <div className="m-phone-actions">
        <button type="button" className="m-phone-call" onClick={() => setCalling(true)} aria-label="Ligar">
          <Phone size={20} />
        </button>
        <button type="button" className="m-phone-del" onClick={() => setNumber((n) => n.slice(0, -1))} aria-label="Apagar">
          <Delete size={18} />
        </button>
      </div>
      <div className="m-phone-recents">
        <h4>Recentes</h4>
        <div className="m-phone-recent">Marina — ontem — 4 min</div>
        <div className="m-phone-recent">Henrique Salles — 2 dias — 12 min</div>
        <div className="m-phone-recent">Desconhecido — 3 dias — 0 min</div>
      </div>
    </div>
  );
}