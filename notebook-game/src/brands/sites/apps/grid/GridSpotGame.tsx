import { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { AppBrandRow } from '../AppBrandRow';

interface GridSpotGameProps {
  palette: string[];
  onExitGame: () => void;
}

interface SpotRow {
  qty: number;
  unit: number;
  total: number;
}

interface SpotSheet {
  rows: SpotRow[];
  wrongIndex: number;
}

/** Draws a 4-row sheet with exactly one wrong total. */
function drawSheet(): SpotSheet {
  const wrongIndex = Math.floor(Math.random() * 4);
  const rows: SpotRow[] = Array.from({ length: 4 }, (_, i) => {
    const qty = 2 + Math.floor(Math.random() * 6);
    const unit = 3 + Math.floor(Math.random() * 9);
    const correct = qty * unit;
    const delta = 1 + Math.floor(Math.random() * 9);
    const total = i === wrongIndex ? correct + (Math.random() < 0.5 ? delta : -delta) : correct;
    return { qty, unit, total: Math.max(1, total) };
  });
  // Guard against a "wrong" total accidentally matching the right answer.
  if (rows[wrongIndex].total === rows[wrongIndex].qty * rows[wrongIndex].unit) {
    rows[wrongIndex].total += 3;
  }
  return { rows, wrongIndex };
}

/** Work game: one total per sheet is wrong — click the row that does not add up. */
export function GridSpotGame({ palette, onExitGame }: GridSpotGameProps) {
  const [sheet, setSheet] = useState<SpotSheet>(drawSheet);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [rounds, setRounds] = useState(0);

  const pick = (index: number) => {
    if (picked !== null) return;
    setPicked(index);
    setRounds((r) => r + 1);
    if (index === sheet.wrongIndex) setScore((s) => s + 1);
  };

  const next = () => {
    setSheet(drawSheet());
    setPicked(null);
  };

  return (
    <div className="bs-native bs-gridgame">
      <AppBrandRow brandId="spreadsheet" name="Grid" palette={palette}>
        <button type="button" className="bs-mail-backlink" onClick={onExitGame}>
          <ArrowLeft size={13} aria-hidden /> Back to sheet
        </button>
      </AppBrandRow>

      <p className="bs-gridgame-sub">
        One total on each sheet is wrong. Click the row that does not add up. Score: {score}/{rounds}
      </p>

      <div className="bs-grid-table" role="grid" aria-label="Spot the wrong total">
        <div className="bs-grid-row bs-grid-head" aria-hidden>
          <span>Qty</span>
          <span>Unit</span>
          <span>Total</span>
          <span />
        </div>
        {sheet.rows.map((row, i) => {
          const state =
            picked === null
              ? ''
              : i === sheet.wrongIndex
                ? ' is-correct-row'
                : i === picked
                  ? ' is-wrong-row'
                  : ' is-dim-row';
          return (
            <button
              key={i}
              type="button"
              className={`bs-grid-row bs-spot-row${state}`}
              onClick={() => pick(i)}
              disabled={picked !== null}
              aria-label={`Row ${i + 1}: ${row.qty} times ${row.unit} equals ${row.total}`}
            >
              <span className="bs-grid-fixed">{row.qty}</span>
              <span className="bs-grid-fixed">{row.unit}</span>
              <span className="bs-grid-fixed">{row.total}</span>
              <span className="bs-grid-sum">
                {picked !== null ? (i === sheet.wrongIndex ? '✓' : '') : '?'}
              </span>
            </button>
          );
        })}
      </div>

      {picked !== null && (
        <>
          <p className={`bs-gridgame-result${picked === sheet.wrongIndex ? ' is-win' : ''}`} role="status">
            {picked === sheet.wrongIndex
              ? 'Caught it. That row never stood a chance.'
              : `Not that one — row ${sheet.wrongIndex + 1} is ${sheet.rows[sheet.wrongIndex].qty} × ${sheet.rows[sheet.wrongIndex].unit} = ${sheet.rows[sheet.wrongIndex].qty * sheet.rows[sheet.wrongIndex].unit}, not ${sheet.rows[sheet.wrongIndex].total}.`}
          </p>
          <div className="bs-gridgame-actions">
            <button type="button" className="bs-mail-signin" onClick={next}>
              New sheet
            </button>
          </div>
        </>
      )}
    </div>
  );
}
