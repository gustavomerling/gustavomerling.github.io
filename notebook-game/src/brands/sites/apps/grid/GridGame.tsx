import { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { AppBrandRow } from '../AppBrandRow';

interface GridGameProps {
  palette: string[];
  onExitGame: () => void;
}

interface Row {
  qty: number;
  unit: number;
  answer: number;
}

/** Draws 4 rows whose pair sums are multiples of 10, like the OS sheet game. */
function drawRows(): Row[] {
  for (let tries = 0; tries < 500; tries++) {
    const rows: Row[] = Array.from({ length: 4 }, () => {
      const qty = 2 + Math.floor(Math.random() * 5);
      const unit = 3 + Math.floor(Math.random() * 7);
      return { qty, unit, answer: qty * unit };
    });
    if ((rows[0].answer + rows[1].answer) % 10 === 0 && (rows[2].answer + rows[3].answer) % 10 === 0) {
      return rows;
    }
  }
  return [
    { qty: 2, unit: 15, answer: 30 },
    { qty: 4, unit: 5, answer: 20 },
    { qty: 3, unit: 10, answer: 30 },
    { qty: 5, unit: 4, answer: 20 },
  ];
}

/** Spreadsheet work game: fill the totals, check, all green wins. */
export function GridGame({ palette, onExitGame }: GridGameProps) {
  const [rows, setRows] = useState<Row[]>(drawRows);
  const [answers, setAnswers] = useState<string[]>(['', '', '', '']);
  const [grand, setGrand] = useState('');
  const [checked, setChecked] = useState(false);

  const total = rows.reduce((acc, r) => acc + r.answer, 0);
  const isOk = (value: string, expected: number) => Number(value) === expected;
  const allOk =
    checked && rows.every((r, i) => isOk(answers[i], r.answer)) && isOk(grand, total);

  const restart = () => {
    setRows(drawRows());
    setAnswers(['', '', '', '']);
    setGrand('');
    setChecked(false);
  };

  return (
    <div className="bs-native bs-gridgame">
      <AppBrandRow brandId="spreadsheet" name="Sheets" palette={palette}>
        <button type="button" className="bs-mail-backlink" onClick={onExitGame}>
          <ArrowLeft size={13} aria-hidden /> Back to sheet
        </button>
      </AppBrandRow>

      <p className="bs-gridgame-sub">Fill each row total and the grand total. Pairs add to a multiple of 10 — that part is kind.</p>

      <div className="bs-grid-table" role="grid" aria-label="Sheet game">
        <div className="bs-grid-row bs-grid-head" aria-hidden>
          <span>Qty</span>
          <span>Unit</span>
          <span>Total</span>
          <span />
        </div>
        {rows.map((row, i) => (
          <div key={i} className="bs-grid-row">
            <span className="bs-grid-fixed">{row.qty}</span>
            <span className="bs-grid-fixed">{row.unit}</span>
            <input
              type="text"
              inputMode="numeric"
              value={answers[i]}
              disabled={checked}
              onChange={(e) =>
                setAnswers((prev) => prev.map((v, vi) => (vi === i ? e.target.value : v)))
              }
              className={
                checked ? (isOk(answers[i], row.answer) ? 'is-correct' : 'is-wrong') : undefined
              }
              aria-label={`Total for row ${i + 1}`}
            />
            <span className="bs-grid-sum">
              {checked ? (isOk(answers[i], row.answer) ? '✓' : row.answer) : '?'}
            </span>
          </div>
        ))}
        <div className="bs-grid-row bs-grid-totalrow">
          <span className="bs-grid-fixed">Grand total</span>
          <input
            type="text"
            inputMode="numeric"
            value={grand}
            disabled={checked}
            onChange={(e) => setGrand(e.target.value)}
            className={checked ? (isOk(grand, total) ? 'is-correct' : 'is-wrong') : undefined}
            aria-label="Grand total"
          />
          <span className="bs-grid-sum">{checked && !isOk(grand, total) ? total : ''}</span>
        </div>
      </div>

      {checked && (
        <p className={`bs-gridgame-result${allOk ? ' is-win' : ''}`} role="status">
          {allOk ? 'All green. The spreadsheet approves.' : 'Somewhere a number is wrong. Check the red ones.'}
        </p>
      )}

      <div className="bs-gridgame-actions">
        {!checked ? (
          <button type="button" className="bs-mail-signin" onClick={() => setChecked(true)}>
            Check
          </button>
        ) : (
          <button type="button" className="bs-mail-signin" onClick={restart}>
            New spreadsheet
          </button>
        )}
      </div>
    </div>
  );
}
