import { useState } from 'react';
import { Check, ChevronDown, ChevronUp, Trophy } from 'lucide-react';
import type { Objective } from '../game/config';
import { tr } from '../i18n';

/** Lista de objetivos; todos feitos = vitória. */
export function Objectives({ objectives }: { objectives: Objective[] }) {
  const [open, setOpen] = useState(true);
  const done = objectives.filter((o) => o.done).length;
  return (
    <div className="objectives panel">
      <button className="obj-head" onClick={() => setOpen(!open)}>
        <Trophy size={16} />
        <span>{tr('Objetivos', 'Objectives')}</span>
        <b>
          {done}/{objectives.length}
        </b>
        {open ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
      </button>
      {open && (
        <ul>
          {objectives.map((o) => (
            <li key={o.id} className={o.done ? 'done' : ''}>
              <span className="check">{o.done && <Check size={12} />}</span>
              <span>{o.label}</span>
              {o.progress && <small>{o.progress}</small>}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
