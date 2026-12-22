import { Delete, Phone, UserPlus } from 'lucide-react';
import { usePublicItems } from '../../../device/DeviceContext';
import { CONTACTS, contactByNumber } from './phoneData';

const KEYS: [string, string][] = [
  ['1', ''], ['2', 'ABC'], ['3', 'DEF'], ['4', 'GHI'], ['5', 'JKL'], ['6', 'MNO'],
  ['7', 'PQRS'], ['8', 'TUV'], ['9', 'WXYZ'], ['*', ''], ['0', '+'], ['#', ''],
];

interface KeypadProps {
  number: string;
  onChange: (next: string) => void;
  onCall: (name: string, number: string) => void;
}

export function Keypad({ number, onChange, onCall }: KeypadProps) {
  const contacts = usePublicItems(CONTACTS);
  const match = contactByNumber(contacts, number);
  return (
    <div className="m-keypad-view">
      <div className="m-phone-display">
        <span>{number || 'Enter number'}</span>
        <small>{match ? match.name : number ? 'Unknown number' : ' '}</small>
      </div>
      <div className="m-keypad">
        {KEYS.map(([k, letters]) => (
          <button key={k} type="button" onClick={() => onChange(number.length < 15 ? number + k : number)}>
            <b>{k}</b>
            <i>{letters}</i>
          </button>
        ))}
      </div>
      <div className="m-phone-actions">
        <span className="m-phone-slot"><UserPlus size={18} /></span>
        <button
          type="button"
          className="m-phone-call"
          disabled={!number}
          onClick={() => onCall(match?.name ?? number, number)}
          aria-label="Call"
        >
          <Phone size={22} />
        </button>
        <button type="button" className="m-phone-del" onClick={() => onChange(number.slice(0, -1))} aria-label="Delete">
          <Delete size={20} />
        </button>
      </div>
    </div>
  );
}
