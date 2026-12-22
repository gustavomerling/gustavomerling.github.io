import type { ArcadeResult } from './types';
import { useEnterKey } from './useEnterKey';

interface ResultCardProps {
  result: ArcadeResult;
  reward?: string;
  doneLabel: string;
  onDone: () => void;
}

export function ResultCard({ result, reward, doneLabel, onDone }: ResultCardProps) {
  useEnterKey(onDone);
  return (
    <div className="arcade-veil">
      <div className="arcade-card">
        <h2>{result.title}</h2>
        <dl className="arcade-lines">
          {result.lines.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        {reward && <p className="arcade-reward">{reward}</p>}
        <button type="button" className="arcade-btn" onClick={onDone}>
          {doneLabel} <kbd>Enter</kbd>
        </button>
      </div>
    </div>
  );
}
