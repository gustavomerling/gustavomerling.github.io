import { useState } from 'react';
import { Phone, Search, Star } from 'lucide-react';
import { ProcImage } from '../../../photos/ProcImage';
import { usePublicItems } from '../../../device/DeviceContext';
import { CONTACTS } from './phoneData';

export function Contacts({ onCall }: { onCall: (name: string, number: string) => void }) {
  const contacts = usePublicItems(CONTACTS);
  const [query, setQuery] = useState('');
  const q = query.trim().toLowerCase();
  const list = contacts.filter((c) => !q || c.name.toLowerCase().includes(q) || c.number.includes(q)).sort((a, b) =>
    a.name.localeCompare(b.name),
  );
  const favorites = q ? [] : list.filter((c) => c.favorite);

  return (
    <div className="m-plist">
      <label className="m-psearch">
        <Search size={13} />
        <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search contacts" aria-label="Search contacts" />
      </label>
      {favorites.length > 0 && (
        <>
          <div className="m-section-label">Favorites</div>
          <div className="m-pfavs">
            {favorites.map((c) => (
              <button key={c.id} type="button" onClick={() => onCall(c.name, c.number)}>
                <ProcImage kind="avatar" seed={c.name} alt="" className="m-pfav-avatar" />
                <span>{c.name.split(' ')[0]}</span>
              </button>
            ))}
          </div>
        </>
      )}
      <div className="m-section-label">{q ? `Results (${list.length})` : 'All contacts'}</div>
      {list.length === 0 && <p className="m-empty">No contacts found.</p>}
      {list.map((c) => (
        <button key={c.id} type="button" className="m-prow" onClick={() => onCall(c.name, c.number)}>
          <ProcImage kind="avatar" seed={c.name} alt="" className="m-prow-avatar" />
          <span className="m-prow-text">
            <strong>
              {c.name} {c.favorite && <Star size={10} className="m-prow-star" />}
            </strong>
            <small>{c.note ? `${c.note} · ${c.number}` : c.number}</small>
          </span>
          <Phone size={16} className="m-prow-call" />
        </button>
      ))}
    </div>
  );
}
