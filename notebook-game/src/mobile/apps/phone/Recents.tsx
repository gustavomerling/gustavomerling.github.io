import { Phone, PhoneIncoming, PhoneMissed, PhoneOutgoing } from 'lucide-react';
import { ProcImage } from '../../../photos/ProcImage';
import type { CallKind, CallRecord } from './phoneData';

const ICON: Record<CallKind, typeof Phone> = { incoming: PhoneIncoming, outgoing: PhoneOutgoing, missed: PhoneMissed };

export function Recents({ calls, onCall }: { calls: CallRecord[]; onCall: (name: string, number: string) => void }) {
  return (
    <div className="m-plist">
      {calls.map((c) => {
        const Icon = ICON[c.kind];
        return (
          <button key={c.id} type="button" className="m-prow" onClick={() => onCall(c.name, c.number)}>
            <ProcImage kind="avatar" seed={c.name} alt="" className="m-prow-avatar" />
            <span className="m-prow-text">
              <strong className={c.kind === 'missed' ? 'missed' : ''}>{c.name}</strong>
              <small>
                <Icon size={11} /> {c.when}
                {c.duration ? ` · ${c.duration}` : ''}
              </small>
            </span>
            <Phone size={16} className="m-prow-call" />
          </button>
        );
      })}
    </div>
  );
}
