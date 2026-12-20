// Work spreadsheet (minigame "close the books"): pure data and rules, no React.

export interface SheetItem {
  name: string;
  // Unit value in whole reais.
  unit: number;
}

export interface SheetRow extends SheetItem {
  qty: number;
  // Id of the total cell the player fills in.
  cellId: string;
}

export interface SheetPuzzle {
  title: string;
  rows: SheetRow[];
  // Id of the grand total cell.
  grandId: string;
  grandTotal: number;
}

export const GRAND_ID = 'total';
const QTY_MIN = 2;
const QTY_MAX = 6;

const ITEMS: SheetItem[] = [
  { name: 'Coffee', unit: 5 },
  { name: 'Water', unit: 3 },
  { name: 'Bread', unit: 7 },
  { name: 'Milk', unit: 6 },
  { name: 'Cookie', unit: 4 },
  { name: 'Juice', unit: 8 },
  { name: 'Soap', unit: 9 },
  { name: 'Detergent', unit: 4 },
];

interface PairOption {
  a: number;
  b: number;
  qa: number;
  qb: number;
}

// All item pairs (indices from the pool) whose products sum to a multiple of 10.
function pairOptions(pool: SheetItem[], indices: number[]): PairOption[] {
  const out: PairOption[] = [];
  for (let i = 0; i < indices.length; i++) {
    for (let j = i + 1; j < indices.length; j++) {
      for (let qa = QTY_MIN; qa <= QTY_MAX; qa++) {
        for (let qb = QTY_MIN; qb <= QTY_MAX; qb++) {
          const sum = pool[indices[i]].unit * qa + pool[indices[j]].unit * qb;
          if (sum >= 10 && sum % 10 === 0) out.push({ a: indices[i], b: indices[j], qa, qb });
        }
      }
    }
  }
  return out;
}

const pick = <T,>(list: T[], rand: () => number): T => list[Math.floor(rand() * list.length)];

/**
 * Draws a new spreadsheet: 4 products (qty x unit value). Rows come in two pairs,
 * and each pair always sums to a multiple of 10 (e.g.: 24 + 36, 12 + 8) to ease the math.
 */
export function makeSheet(rand: () => number = Math.random): SheetPuzzle {
  const pool = [...ITEMS];
  const all = pool.map((_, i) => i);
  const first = pairOptions(pool, all);

  let optA: PairOption | undefined;
  let optB: PairOption | undefined;
  for (let tries = 0; tries < 500 && !optB; tries++) {
    const candidate = pick(first, rand);
    const rest = all.filter((i) => i !== candidate.a && i !== candidate.b);
    const second = pairOptions(pool, rest);
    if (second.length) {
      optA = candidate;
      optB = pick(second, rand);
    }
  }
  // Deterministic fallback (in practice the draw above always finds two pairs).
  if (!optA || !optB) {
    optA = { a: 0, b: 1, qa: 2, qb: 2 };
    optB = { a: 2, b: 3, qa: 3, qb: 3 };
  }

  const pairs = rand() < 0.5 ? [optA, optB] : [optB, optA];
  const rows: SheetRow[] = [];
  for (const opt of pairs) {
    rows.push({ ...pool[opt.a], qty: opt.qa, cellId: `linha-${rows.length}` });
    rows.push({ ...pool[opt.b], qty: opt.qb, cellId: `linha-${rows.length}` });
  }
  const grandTotal = rows.reduce((sum, r) => sum + r.unit * r.qty, 0);
  return { title: 'Purchase closing', rows, grandId: GRAND_ID, grandTotal };
}

// Order of blank cells: the 4 row totals and, last, the grand total.
export function blankIds(puzzle: SheetPuzzle): string[] {
  return [...puzzle.rows.map((r) => r.cellId), puzzle.grandId];
}

// Expected value (in whole reais) of each blank cell.
export function expectedCells(puzzle: SheetPuzzle): Record<string, number> {
  const out: Record<string, number> = { [puzzle.grandId]: puzzle.grandTotal };
  for (const row of puzzle.rows) out[row.cellId] = row.unit * row.qty;
  return out;
}

// Typed text (accepts "R$" and spaces) -> whole reais; empty or invalid -> null.
export function parseTotal(raw: string): number | null {
  const cleaned = raw.replace(/r\$/gi, '').replace(/\s/g, '');
  if (!/^\d{1,6}$/.test(cleaned)) return null;
  return Number(cleaned);
}
