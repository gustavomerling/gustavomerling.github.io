import { useState } from 'react';
import { Delete, Phone, PhoneOff } from 'lucide-react';

const KEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '*', '0', '#'];

/** Phone app: dialer and recent calls. */
export function PhoneApp() {
  const [number, setNumber] = useState('');
  const [calling, setCalling] = useState(false);

  return (
    <div className="m-phone">
      <div className="m-phone-display">{number || 'Enter number'}</div>
      {calling && <div className="m-phone-status">Calling…</div>}
      <div className="m-keypad">
        {KEYS.map((k) => (
          <button key={k} type="button" onClick={() => setNumber((n) => (n.length < 15 ? n + k : n))}>
            {k}
          </button>
        ))}
      </div>
      <div className="m-phone-actions">
        <button
          type="button"
          className={`m-phone-call ${calling ? 'end' : ''}`}
          onClick={() => setCalling((v) => !v)}
          aria-label={calling ? 'End call' : 'Call'}
        >
          {calling ? <PhoneOff size={20} /> : <Phone size={20} />}
        </button>
        <button
          type="button"
          className="m-phone-del"
          onClick={() => setNumber((n) => n.slice(0, -1))}
          aria-label="Delete"
        >
          <Delete size={18} />
        </button>
      </div>
      <div className="m-phone-recents">
        <div className="m-section-label">Recents</div>
        <div className="m-phone-recent">
          <strong>Marina</strong>
          <small>yesterday · 4 min</small>
        </div>
        <div className="m-phone-recent">
          <strong>Henrique Salles</strong>
          <small>2 days ago · 12 min</small>
        </div>
        <div className="m-phone-recent">
          <strong>Unknown</strong>
          <small>3 days ago · missed</small>
        </div>
      </div>
    </div>
  );
}
