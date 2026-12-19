// Cercado: 5×5 com anel de cerca (1 madeira por poste) e porteira (2 madeiras), 3×3 por dentro para os animais.
// O jogador põe com a ferramenta Cercado; a vila também faz um sozinha depois da primeira casa mobiliada.
import { COST, PEN_SIZE } from '../config';
import type { Ctx } from '../ctx';
import { tr } from '../../i18n';
import type { Actions } from './actions';
import type { State } from './state';
import type { House, Human, Job, Pen, View } from './types';

export type Pens = ReturnType<typeof createPens>;

export function createPens(ctx: Ctx, st: State, view: View, a: Actions) {
  const { cols, n } = ctx;
  let nextId = 0;
  const penOf = (c: number) => (st.penCells[c] ? st.pens.find((p) => p.id === st.penCells[c] - 1) ?? null : null);

  /** O 5×5 centrado em `center` serve? Devolve canto e porteira. */
  function fits(center: number): { x0: number; y0: number; gate: number } | null {
    if (center < 0) return null;
    const x0 = (center % n) - 2;
    const y0 = ((center / n) | 0) - 2;
    if (x0 < 1 || y0 < 1 || x0 + PEN_SIZE >= n || y0 + PEN_SIZE >= n) return null;
    let lo = Infinity;
    let hi = -Infinity;
    for (let y = y0; y < y0 + PEN_SIZE; y++) {
      for (let x = x0; x < x0 + PEN_SIZE; x++) {
        const c = y * n + x;
        if (!st.freeGround(c) || st.isDoorCell(c)) return null;
        lo = Math.min(lo, cols[c].h);
        hi = Math.max(hi, cols[c].h);
      }
    }
    if (hi - lo > 1) return null;
    // Porteira no meio de um lado com saída livre.
    const mid = 2;
    const sides = [
      [x0 + mid, y0, 0, -1],
      [x0 + mid, y0 + PEN_SIZE - 1, 0, 1],
      [x0, y0 + mid, -1, 0],
      [x0 + PEN_SIZE - 1, y0 + mid, 1, 0],
    ];
    for (const [gx, gy, dx, dy] of sides) {
      const out = (gy + dy) * n + gx + dx;
      if (!st.blocked(out) && !st.houseCells[out] && !st.penCells[out]) return { x0, y0, gate: gy * n + gx };
    }
    return null;
  }

  function place(center: number): Pen | null {
    const f = fits(center);
    if (!f) return null;
    const pen: Pen = {
      id: nextId++, x0: f.x0, y0: f.y0, interior: new Set(), fence: [], gate: f.gate,
      built: new Set(), gateBuilt: false, finished: false, eggs: 0, animals: 0,
    };
    for (let y = f.y0; y < f.y0 + PEN_SIZE; y++) {
      for (let x = f.x0; x < f.x0 + PEN_SIZE; x++) {
        const c = y * n + x;
        st.penCells[c] = pen.id + 1;
        const edge = x === f.x0 || y === f.y0 || x === f.x0 + PEN_SIZE - 1 || y === f.y0 + PEN_SIZE - 1;
        if (!edge) pen.interior.add(c);
        else if (c !== f.gate) pen.fence.push(c);
      }
    }
    st.pens.push(pen);
    a.marks();
    return pen;
  }

  /** Apaga um cercado que ainda não começou a ser feito. */
  function remove(c: number): boolean {
    const pen = penOf(c);
    if (!pen || pen.built.size || pen.gateBuilt) return false;
    for (const q of [...pen.interior, ...pen.fence, pen.gate]) st.penCells[q] = 0;
    st.pens.splice(st.pens.indexOf(pen), 1);
    a.marks();
    return true;
  }

  const pending = (q: number) => {
    const pen = penOf(q);
    if (!pen || pen.finished || st.reserved.has(`fence:${q}`)) return false;
    if (q === pen.gate) return pen.built.size === pen.fence.length && !pen.gateBuilt;
    return pen.fence.includes(q) && !pen.built.has(q);
  };

  /** Próximo poste (ou a porteira) de algum cercado. */
  function fenceJob(h: Human): Job | null {
    if (!st.pens.some((p) => !p.finished)) return null;
    if (h.inv.wood < COST.gate.wood) return a.acquire(h, 'wood');
    let target = -1;
    const p = st.search(h.cur, (c) => !pending(c) && (target = st.adj(c, pending)) >= 0, 8000);
    if (!p) return null;
    const t = target;
    const pen = penOf(t)!;
    const gate = t === pen.gate;
    const cost = gate ? COST.gate : COST.fence;
    return a.newJob(
      [
        a.walk(p, gate ? tr('Indo pôr a porteira', 'Going to put up the gate') : tr('Indo fazer a cerca', 'Going to build the fence')),
        a.act({
          anim: 'build', dur: gate ? 2 : 1, hold: 'plank', face: t, status: gate ? tr('Pondo a porteira', 'Putting up the gate') : tr('Fincando a cerca', 'Setting fence posts'), trade: 'pastor',
          start: (h) => (a.has(h, cost) && !st.humanOn(t, h) && !st.animals.some((an) => an.cell === t && an.state === 'wild') ? undefined : false),
          done: (h) => {
            if (!st.pens.includes(pen)) return;
            a.pay(h, cost);
            if (gate) {
              pen.gateBuilt = true;
              pen.finished = true;
              view.addFence(pen, t, true);
              st.stats.pens++;
              ctx.event(tr(`${h.name} terminou um cercado. Agora dá para domesticar galinhas.`, `${h.name} finished a pen. Chickens can be tamed now.`), 'good');
            } else {
              pen.built.add(t);
              st.fenceCells.add(t);
              view.addFence(pen, t, false);
            }
            a.marks();
          },
        }),
      ],
      [`fence:${t}`],
    );
  }

  /** A vila faz um cercado perto da casa, se ainda não houver nenhum. */
  function autoPen(H: House, who: Human) {
    if (st.pens.length) return;
    const ox = H.outsideCell % n;
    const oy = (H.outsideCell / n) | 0;
    let spot = -1;
    st.search(H.outsideCell, (c) => Math.max(Math.abs((c % n) - ox), Math.abs(((c / n) | 0) - oy)) >= 4 && !!fits(c) && (spot = c) >= 0, 3000);
    if (spot < 0 || !place(spot)) return;
    ctx.event(tr(`${who.name} marcou um cercado para criar galinhas.`, `${who.name} marked out a pen to raise chickens.`), 'info');
  }

  return { fits, place, remove, fenceJob, autoPen, penOf };
}
