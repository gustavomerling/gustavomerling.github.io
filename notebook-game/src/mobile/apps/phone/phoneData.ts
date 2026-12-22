export interface Contact {
  id: string;
  name: string;
  number: string;
  note?: string;
  favorite?: boolean;
}

export const CONTACTS: Contact[] = [
  { id: 'marina', name: 'Marina', number: '11 98877-2210', note: 'Sister', favorite: true },
  { id: 'henrique', name: 'Henrique Salles', number: '11 97766-4031', note: 'Consultant', favorite: true },
  { id: 'alves', name: 'Dr. Alves', number: '11 3055-1190', note: 'Dentist' },
  { id: 'sonia', name: 'Sonia Matos', number: '11 99123-5567', note: 'Work', favorite: true },
  { id: 'dad', name: 'Dad', number: '11 98123-0042', favorite: true },
  { id: 'landlord', name: 'Mr. Tavares', number: '11 4002-8922', note: 'Landlord' },
  { id: 'pizza', name: 'Pizza Corner', number: '11 3322-7788' },
  { id: 'reception', name: 'Reception', number: '11 3040-1000', note: 'Building' },
];

export type CallKind = 'incoming' | 'outgoing' | 'missed';

export interface CallRecord {
  id: string;
  name: string;
  number: string;
  kind: CallKind;
  when: string;
  duration?: string;
}

export const INITIAL_CALLS: CallRecord[] = [
  { id: 'c1', name: 'Marina', number: '11 98877-2210', kind: 'incoming', when: 'Yesterday, 23:09', duration: '4 min' },
  { id: 'c2', name: 'Henrique Salles', number: '11 97766-4031', kind: 'outgoing', when: '2 days ago', duration: '12 min' },
  { id: 'c3', name: 'Unknown', number: '11 90000-0000', kind: 'missed', when: '3 days ago' },
  { id: 'c4', name: 'Reception', number: '11 3040-1000', kind: 'outgoing', when: '4 days ago', duration: '1 min' },
  { id: 'c5', name: 'Dad', number: '11 98123-0042', kind: 'incoming', when: 'Last week', duration: '7 min' },
];

const digits = (v: string) => v.replace(/\D/g, '');

/** Contact whose number matches what was dialed (digits only). */
export function contactByNumber(contacts: Contact[], number: string): Contact | undefined {
  const d = digits(number);
  return d.length >= 4 ? contacts.find((c) => digits(c.number).endsWith(d) || d.endsWith(digits(c.number))) : undefined;
}

export function formatDuration(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}
