import { useState } from 'react';
import { Clock, Contact as ContactIcon, Grid3x3 } from 'lucide-react';
import { CallScreen } from './phone/CallScreen';
import { Contacts } from './phone/Contacts';
import { Keypad } from './phone/Keypad';
import { Recents } from './phone/Recents';
import { usePublicItems } from '../../device/DeviceContext';
import { INITIAL_CALLS, formatDuration, type CallRecord } from './phone/phoneData';

type Tab = 'keypad' | 'recents' | 'contacts';

const TABS: { id: Tab; label: string; icon: typeof Clock }[] = [
  { id: 'recents', label: 'Recents', icon: Clock },
  { id: 'contacts', label: 'Contacts', icon: ContactIcon },
  { id: 'keypad', label: 'Keypad', icon: Grid3x3 },
];

/** Phone app: keypad with contact lookup, recents that log real calls, contacts and a call screen. */
export function PhoneApp() {
  const [tab, setTab] = useState<Tab>('keypad');
  const [number, setNumber] = useState('');
  const [calls, setCalls] = useState<CallRecord[]>(usePublicItems(INITIAL_CALLS));
  const [active, setActive] = useState<{ name: string; number: string } | null>(null);

  const endCall = (seconds: number, answered: boolean) => {
    if (active) {
      const record: CallRecord = {
        id: `c${Date.now()}`,
        name: active.name,
        number: active.number,
        kind: 'outgoing',
        when: 'Just now',
        duration: answered ? formatDuration(seconds) : 'not answered',
      };
      setCalls((prev) => [record, ...prev].slice(0, 30));
    }
    setActive(null);
    setNumber('');
  };

  if (active) return <CallScreen name={active.name} number={active.number} onEnd={endCall} />;

  const call = (name: string, num: string) => setActive({ name, number: num });

  return (
    <div className="m-phone">
      <div className="m-phone-body">
        {tab === 'keypad' && <Keypad number={number} onChange={setNumber} onCall={call} />}
        {tab === 'recents' && <Recents calls={calls} onCall={call} />}
        {tab === 'contacts' && <Contacts onCall={call} />}
      </div>
      <div className="m-phone-tabs" role="tablist">
        {TABS.map(({ id, label, icon: Icon }) => (
          <button key={id} type="button" role="tab" aria-selected={tab === id} className={tab === id ? 'active' : ''} onClick={() => setTab(id)}>
            <Icon size={16} />
            <span>{label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
