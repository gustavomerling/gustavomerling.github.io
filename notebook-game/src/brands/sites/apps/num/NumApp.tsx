import { useState } from 'react';
import { AppBrandRow } from '../AppBrandRow';

interface NumAppProps {
  mobile: boolean;
  palette: string[];
}

type Op = '+' | '-' | '×' | '÷';

/** Calculator calculator preview: immediate-execution arithmetic. */
export function NumApp({ mobile, palette }: NumAppProps) {
  const [entry, setEntry] = useState('0');
  const [acc, setAcc] = useState<number | null>(null);
  const [op, setOp] = useState<Op | null>(null);
  const [tape, setTape] = useState('');

  const compute = (a: number, b: number, o: Op) =>
    o === '+' ? a + b : o === '-' ? a - b : o === '×' ? a * b : b === 0 ? NaN : a / b;

  const pressDigit = (d: string) => {
    if (d === '.' && entry.includes('.')) return;
    setEntry((prev) => (prev === '0' && d !== '.' ? d : prev + d));
  };

  const pressOp = (next: Op) => {
    const value = Number(entry);
    if (acc !== null && op) {
      const result = compute(acc, value, op);
      setAcc(result);
      setTape(`${result} ${next}`);
    } else {
      setAcc(value);
      setTape(`${value} ${next}`);
    }
    setOp(next);
    setEntry('0');
  };

  const pressEquals = () => {
    if (acc === null || !op) return;
    const result = compute(acc, Number(entry), op);
    setTape(`${acc} ${op} ${entry} =`);
    setEntry(Number.isNaN(result) ? 'Error' : String(Math.round(result * 1e10) / 1e10));
    setAcc(null);
    setOp(null);
  };

  const clear = () => {
    setEntry('0');
    setAcc(null);
    setOp(null);
    setTape('');
  };

  const keys: { label: string; action: () => void; kind?: 'op' | 'eq' | 'util' }[] = [
    { label: 'C', action: clear, kind: 'util' },
    { label: '±', action: () => setEntry((v) => (v.startsWith('-') ? v.slice(1) : `-${v}`)), kind: 'util' },
    { label: '%', action: () => setEntry(String(Number(entry) / 100)), kind: 'util' },
    { label: '÷', action: () => pressOp('÷'), kind: 'op' },
    { label: '7', action: () => pressDigit('7') },
    { label: '8', action: () => pressDigit('8') },
    { label: '9', action: () => pressDigit('9') },
    { label: '×', action: () => pressOp('×'), kind: 'op' },
    { label: '4', action: () => pressDigit('4') },
    { label: '5', action: () => pressDigit('5') },
    { label: '6', action: () => pressDigit('6') },
    { label: '−', action: () => pressOp('-'), kind: 'op' },
    { label: '1', action: () => pressDigit('1') },
    { label: '2', action: () => pressDigit('2') },
    { label: '3', action: () => pressDigit('3') },
    { label: '+', action: () => pressOp('+'), kind: 'op' },
    { label: '0', action: () => pressDigit('0') },
    { label: '.', action: () => pressDigit('.') },
    { label: '=', action: pressEquals, kind: 'eq' },
  ];

  return (
    <div className={`bs-native${mobile ? ' bs-native--mobile' : ''}`}>
      <AppBrandRow brandId="calculator" name="Calculator" palette={palette} />
      <div className="bs-num">
        <div className="bs-num-display" aria-live="polite">
          <span className="bs-num-tape">{tape}</span>
          <strong>{entry}</strong>
        </div>
        <div className="bs-num-keys">
          {keys.map((key) => (
            <button
              key={key.label}
              type="button"
              className={`bs-num-key${key.kind ? ` is-${key.kind}` : ''}`}
              onClick={key.action}
              aria-label={key.label}
            >
              {key.label}
            </button>
          ))}
        </div>
      </div>
      <p className="bs-native-note">The numbers never lie — this one adds up.</p>
    </div>
  );
}
