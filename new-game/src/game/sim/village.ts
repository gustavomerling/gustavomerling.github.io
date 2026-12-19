// Obras da vila que os humanos marcam sozinhos: caminho de pedra ligando cada casa à vizinha mais perto
// (ou à fogueira) e uma ponte no ponto mais estreito do rio perto de casa. Viram marcações como as do jogador.
import type { Ctx } from '../ctx';
import { tr } from '../../i18n';
import type { Actions } from './actions';
import type { State } from './state';
import type { House, Human } from './types';

const MAX_BRIDGE = 8;

export function createVillage(ctx: Ctx, st: State, a: Actions) {
  const { cols, n } = ctx;
  let bridgePlanned = false;

  /** Liga a porta da casa à porta da casa pronta mais perto (ou à fogueira) com caminho de pedra. */
  function roadFor(H: House, who: Human) {
    if (H.road) return;
    H.road = true;
    const others = st.houses.filter((o) => o !== H && o.finished);
    const doors = new Set(others.map((o) => o.outsideCell));
    const goal = doors.size
      ? (c: number) => doors.has(c)
      : (c: number) => !st.fireCells.has(c) && st.adj(c, (q) => st.fireCells.has(q)) >= 0;
    if (!doors.size && !st.fireCells.size) return;
    const p = st.search(H.outsideCell, goal, 8000);
    if (!p) return;
    let count = 0;
    for (const c of [H.outsideCell, ...p]) {
      if (cols[c].ground === 'path' || st.pathMarks.has(c) || !st.pathOk(c)) continue;
      st.pathMarks.add(c);
      count++;
    }
    if (!count) return;
    a.marks();
    st.stats.roads++;
    const to = others.find((o) => o.outsideCell === p[p.length - 1]);
    const owner = to && st.humans.find((h) => h.id === to.owner);
    ctx.event(
      owner
        ? tr(`${who.name} vai ligar a casa à de ${owner.name} com um caminho de pedra.`, `${who.name} will connect the house to ${owner.name}'s with a stone path.`)
        : tr(`${who.name} vai fazer um caminho de pedra até a fogueira.`, `${who.name} will make a stone path to the campfire.`),
      'info',
    );
  }

  /** Uma ponte reta no trecho mais curto de rio alcançável a partir da casa (uma vez só). */
  function autoBridge(H: House, who: Human) {
    if (bridgePlanned) return;
    if (st.bridgeCells.size || [...st.pathMarks].some((c) => st.bridgeOk(c))) {
      bridgePlanned = true;
      return;
    }
    let best = null as number[] | null;
    let bestScore = Infinity;
    let k = 0;
    st.search(H.outsideCell, (c) => {
      k++;
      if (cols[c].ground === 'water') return false;
      const x0 = c % n;
      const y0 = (c / n) | 0;
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const cells: number[] = [];
        let x = x0 + dx;
        let y = y0 + dy;
        while (x >= 0 && y >= 0 && x < n && y < n && cols[y * n + x].ground === 'water' && cells.length <= MAX_BRIDGE) {
          cells.push(y * n + x);
          x += dx;
          y += dy;
        }
        if (!cells.length || cells.length > MAX_BRIDGE || x < 0 || y < 0 || x >= n || y >= n) continue;
        const end = y * n + x;
        if (st.blocked(end) || cols[end].ground === 'rock') continue;
        const score = cells.length * 4 + k / 40;
        if (score < bestScore) {
          bestScore = score;
          best = cells;
        }
      }
      return false;
    }, 4000);
    bridgePlanned = true;
    if (!best) return;
    for (const c of best) st.pathMarks.add(c);
    a.marks();
    ctx.event(tr(`${who.name} quer uma ponte para atravessar o rio.`, `${who.name} wants a bridge to cross the river.`), 'info');
  }

  return { roadFor, autoBridge };
}
