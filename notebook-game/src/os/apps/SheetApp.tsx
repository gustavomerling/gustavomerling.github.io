import { useMemo, useRef, useState } from 'react';
import { Calculator, FileSpreadsheet, RotateCcw } from 'lucide-react';
import { useGame } from '../../game/store';
import { blankIds, expectedCells, makeSheet, parseTotal, type SheetPuzzle } from '../data/sheet';
import { SheetCell, type SheetCellState } from './SheetCell';

/** Minigame de trabalho: multiplicar quantidade × valor e preencher os 4 totais e o total geral. */
export function SheetApp() {
  const [puzzle, setPuzzle] = useState<SheetPuzzle>(() => makeSheet());
  const [values, setValues] = useState<Record<string, string>>({});
  const [checked, setChecked] = useState(false);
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

  /** Enter pula para o próximo campo vazio; com tudo preenchido, confere. */
  const advance = (fromId: string) => {
    const start = order.indexOf(fromId);
    const rest = [...order.slice(start + 1), ...order.slice(0, start)];
    const next = rest.find((id) => !values[id]?.trim());
    if (!next) {
      setChecked(true);
      return;
    }
    tableRef.current?.querySelector<HTMLInputElement>(`[data-cell="${next}"]`)?.focus();
  };

  const reset = () => {
    setPuzzle(makeSheet());
    setValues({});
    setChecked(false);
  };

  const status = done
    ? 'Fechamento conferido. Bom trabalho!'
    : checked
      ? `${wrong} ${wrong === 1 ? 'célula ainda está errada' : 'células ainda estão erradas'}.`
      : `${filled} de ${order.length} campos preenchidos.`;

  return (
    <div className="app-sheet">
      <div className="app-toolbar">
        <FileSpreadsheet size={14} />
        <span className="sheet-title">{puzzle.title}</span>
        <span className="sheet-hint">Valores em R$</span>
        <button
          type="button"
          className="icon-btn"
          title="Abrir calculadora"
          aria-label="Abrir calculadora"
          onClick={() => openApp('calculator')}
        >
          <Calculator size={12} />
        </button>
      </div>
      <div className="sheet-wrap">
        <table className="sheet-grid" ref={tableRef}>
          <thead>
            <tr>
              <th>Item</th>
              <th className="sheet-num">Qtd.</th>
              <th className="sheet-num">Valor unit.</th>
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
                  label={`Total de ${row.name}`}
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
              <td colSpan={3}>Total geral</td>
              <SheetCell
                cellId={puzzle.grandId}
                label="Total geral"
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
        {done ? (
          <button type="button" className="text-btn" onClick={reset}>
            <RotateCcw size={10} /> Nova planilha
          </button>
        ) : (
          <button type="button" className="text-btn" disabled={filled === 0} onClick={() => setChecked(true)}>
            Conferir
          </button>
        )}
      </div>
    </div>
  );
}
