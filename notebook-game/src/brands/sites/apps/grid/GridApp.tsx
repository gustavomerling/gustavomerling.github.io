import { useState } from 'react';
import { AppBrandRow } from '../AppBrandRow';
import { GridGame } from './GridGame';
import { GridSpotGame } from './GridSpotGame';

interface GridAppProps {
  mobile: boolean;
  /** Landed here from the /brands card Game button. */
  startInGame?: boolean;
  palette: string[];
}

const INITIAL = [
  ['2', '15', '3'],
  ['4', '20', '5'],
  ['1', '9', '40'],
  ['3', '12', '7'],
];

/** Grid spreadsheet preview: editable cells with live row sums and total. */
export function GridApp({ mobile, startInGame, palette }: GridAppProps) {
  const [cells, setCells] = useState<string[][]>(INITIAL);
  const [view, setView] = useState<'sheet' | 'game' | 'spot'>(startInGame ? 'game' : 'sheet');

  const setCell = (r: number, c: number, value: string) =>
    setCells((prev) => prev.map((row, ri) => (ri === r ? row.map((v, ci) => (ci === c ? value : v)) : row)));

  const num = (v: string) => {
    const n = Number(v.replace(',', '.'));
    return Number.isFinite(n) ? n : 0;
  };
  const rowSums = cells.map((row) => row.reduce((acc, v) => acc + num(v), 0));
  const total = rowSums.reduce((acc, v) => acc + v, 0);

  if (view === 'game') {
    return <GridGame palette={palette} onExitGame={() => setView('sheet')} />;
  }
  if (view === 'spot') {
    return <GridSpotGame palette={palette} onExitGame={() => setView('sheet')} />;
  }

  return (
    <div className={`bs-native${mobile ? ' bs-native--mobile' : ''}`}>
      <AppBrandRow brandId="spreadsheet" name="Grid" palette={palette}>
        <button type="button" className="bs-native-reset" onClick={() => setView('spot')}>
          Spot the error
        </button>
        <button type="button" className="bs-native-reset" onClick={() => setCells(INITIAL)}>
          New sheet
        </button>
      </AppBrandRow>
      <div className="bs-grid-table" role="grid" aria-label="Spreadsheet">
        <div className="bs-grid-row bs-grid-head" aria-hidden>
          <span>A</span>
          <span>B</span>
          <span>C</span>
          <span>=</span>
        </div>
        {cells.map((row, r) => (
          <div key={r} className="bs-grid-row">
            {row.map((value, c) => (
              <input
                key={c}
                type="text"
                inputMode="decimal"
                value={value}
                onChange={(e) => setCell(r, c, e.target.value)}
                aria-label={`Cell ${String.fromCharCode(65 + c)}${r + 1}`}
              />
            ))}
            <span className="bs-grid-sum">{rowSums[r]}</span>
          </div>
        ))}
        <div className="bs-grid-row bs-grid-total">
          <span>Total</span>
          <strong>{total}</strong>
        </div>
      </div>
      <p className="bs-native-note">Rows and columns. And regret — totals update live.</p>
    </div>
  );
}
