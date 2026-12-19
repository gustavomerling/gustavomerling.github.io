/** Planilha de trabalho (minigame "fechar o caixa"): dados e regras puras, sem React. */

export interface SheetItem {
  name: string;
  /** Valor unitário em reais inteiros. */
  unit: number;
}

export interface SheetRow extends SheetItem {
  qty: number;
  /** Id da célula de total que o jogador preenche. */
  cellId: string;
}

export interface SheetPuzzle {
  title: string;
  rows: SheetRow[];
  /** Id da célula do total geral. */
  grandId: string;
  grandTotal: number;
}

export const GRAND_ID = 'total';
const QTY_MIN = 2;
const QTY_MAX = 6;

const ITEMS: SheetItem[] = [
  { name: 'Café', unit: 5 },
  { name: 'Água', unit: 3 },
  { name: 'Pão', unit: 7 },
  { name: 'Leite', unit: 6 },
  { name: 'Biscoito', unit: 4 },
  { name: 'Suco', unit: 8 },
  { name: 'Sabão', unit: 9 },
  { name: 'Detergente', unit: 4 },
];

interface PairOption {
  a: number;
  b: number;
  qa: number;
  qb: number;
}

/** Todos os pares de itens (índices do pool) cujos produtos somam múltiplo de 10. */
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
 * Sorteia uma planilha nova: 4 produtos (qtd × valor unit.). As linhas vêm em dois pares,
 * e cada par soma sempre um múltiplo de 10 (ex.: 24 + 36, 12 + 8) para facilitar a conta.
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
  // Fallback determinístico (na prática o sorteio acima sempre acha dois pares).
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
  return { title: 'Fechamento de compras', rows, grandId: GRAND_ID, grandTotal };
}

/** Ordem das células em branco: os 4 totais das linhas e, por último, o total geral. */
export function blankIds(puzzle: SheetPuzzle): string[] {
  return [...puzzle.rows.map((r) => r.cellId), puzzle.grandId];
}

/** Valor esperado (em reais inteiros) de cada célula em branco. */
export function expectedCells(puzzle: SheetPuzzle): Record<string, number> {
  const out: Record<string, number> = { [puzzle.grandId]: puzzle.grandTotal };
  for (const row of puzzle.rows) out[row.cellId] = row.unit * row.qty;
  return out;
}

/** Texto digitado (aceita "R$" e espaços) → reais inteiros; vazio ou inválido → null. */
export function parseTotal(raw: string): number | null {
  const cleaned = raw.replace(/r\$/gi, '').replace(/\s/g, '');
  if (!/^\d{1,6}$/.test(cleaned)) return null;
  return Number(cleaned);
}
