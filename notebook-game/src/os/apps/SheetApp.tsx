import { useMemo, useRef, useState } from 'react';
import { Calculator, FileSpreadsheet, RotateCcw } from 'lucide-react';
import { useGame } from '../../game/store';
import { blankIds, expectedCells, makeSheet, parseTotal, type SheetPuzzle } from '../data/sheet';
import type { WorkGameProps } from '../work/workGame';
import { SheetCell, type SheetCellState } from './SheetCell';

// Work minigame: multiply quantity x value and fill the 4 totals and the grand total.
export function SheetApp({ onDeliver }: WorkGameProps) {
  const [puzzle, setPuzzle] = useState<SheetPuzzle>(() => makeSheet());
  const [values, setValues] = useState<Record<string, string>>({});
  const [checked, setChecked] = useState(false);
  // Checks that came back with errors: each one costs part of the pay in a work task.
  const [misses, setMisses] = useState(0);
  const tableRef = useRef<HTMLTableElement>(null);
  const openApp = useGame((s) => s.openApp);

  const expected = useMemo(() => expectedCells(puzzle), [puzzle]);
  const order = useMemo(() => blankIds(puzzle), [puzzle]);

  const marks: Record<string, SheetCellState> = {};
  let wrong = 0;
  for (const id of order) {
    if (!checked) {
      marks[id] = 'idle';
      continue;
    }
    const ok = parseTotal(values[id] ?? '') === expected[id];
    marks[id] = ok ? 'ok' : 'bad';
    if (!ok) wrong++;
  }
  const filled = order.filter((id) => !!values[id]?.trim()).length;
  const done = checked && wrong === 0;

  const setValue = (id: string, value: string) => setValues((v) => ({ ...v, [id]: value }));

  const check = () => {
    if (order.some((id) => parseTotal(values[id] ?? '') !== expected[id])) setMisses((n) => n + 1);
    setChecked(true);
  };

  // Enter jumps to the next empty field; with all filled, checks.
  const advance = (fromId: string) => {
    const start = order.indexOf(fromId);
    const rest = [...order.slice(start + 1), ...order.slice(0, start)];
    const next = rest.find((id) => !values[id]?.trim());
    if (!next) {
      check();
      return;
    }
    tableRef.current?.querySelector<HTMLInputElement>(`[data-cell="${next}"]`)?.focus();
  };

  const reset = () => {
    setPuzzle(makeSheet());
    setValues({});
    setChecked(false);
    setMisses(0);
  };

  const status = done
    ? 'Closing checked. Good job!'
    : checked
      ? `${wrong} ${wrong === 1 ? 'cell still wrong' : 'cells still wrong'}.`
      : `${filled} of ${order.length} fields filled.`;

  return (
    <div className="app-sheet">
      <div className="app-toolbar">
        <FileSpreadsheet size={14} />
        <span className="sheet-title">{puzzle.title}</span>
        <span className="sheet-hint">Values in R$</span>
        {!onDeliver && (
          <button
            type="button"
            className="icon-btn"
            title="Open calculator"
            aria-label="Open calculator"
            onClick={() => openApp('calculator')}
          >
            <Calculator size={12} />
          </button>
        )}
      </div>
      <div className="sheet-wrap">
        <table className="sheet-grid" ref={tableRef}>
          <thead>
            <tr>
              <th>Item</th>
              <th className="sheet-num">Qty.</th>
              <th className="sheet-num">Unit value</th>
              <th className="sheet-num">Total</th>
            </tr>
          </thead>
          <tbody>
            {puzzle.rows.map((row) => (
              <tr key={row.name}>
                <td>{row.name}</td>
                <td className="sheet-num">{row.qty}</td>
                <td className="sheet-num">{row.unit}</td>
                <SheetCell
                  cellId={row.cellId}
                  label={`Total of ${row.name}`}
                  value={values[row.cellId] ?? ''}
                  state={marks[row.cellId]}
                  disabled={done}
                  onChange={(v) => setValue(row.cellId, v)}
                  onEnter={() => advance(row.cellId)}
                />
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <td colSpan={3}>Grand total</td>
              <SheetCell
                cellId={puzzle.grandId}
                label="Grand total"
                value={values[puzzle.grandId] ?? ''}
                state={marks[puzzle.grandId]}
                disabled={done}
                onChange={(v) => setValue(puzzle.grandId, v)}
                onEnter={() => advance(puzzle.grandId)}
              />
            </tr>
          </tfoot>
        </table>
      </div>
      <div className="app-statusbar">
        <span className={done ? 'sheet-status-ok' : checked ? 'sheet-status-bad' : undefined}>{status}</span>
        {done && onDeliver ? (
          <button type="button" className="text-btn" onClick={() => onDeliver(Math.max(0.4, 1 - misses * 0.2))}>
            Deliver
          </button>
        ) : done ? (
          <button type="button" className="text-btn" onClick={reset}>
            <RotateCcw size={10} /> New spreadsheet
          </button>
        ) : (
          <button type="button" className="text-btn" disabled={filled === 0} onClick={check}>
            Check
          </button>
        )}
      </div>
    </div>
  );
}
