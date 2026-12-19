// Casa compartilhada: quem chega sem casa pode morar com alguém que mora sozinho numa casa mobiliada.
// A casa então ganha um quarto novo (ampliação) com uma segunda cama, construído pelos dois.
import { ROOF_COST, WALL_ROWS } from '../config';
import type { Ctx } from '../ctx';
import { planAnnex } from '../annex';
import { idx } from '../world';
import { tr } from '../../i18n';
import type { State } from './state';
import type { BuildStep, House, Human } from './types';

export function createHousehold(ctx: Ctx, st: State) {
  const { cols, n } = ctx;
  const aliveResidents = (H: House) => H.residents.filter((id) => st.humans.some((h) => h.id === id && h.alive && !h.gone));

  /** Entra numa casa que tem lugar. Devolve true se mudou. */
  function tryJoin(h: Human): boolean {
    if (h.house || h.visitor || h.bornAt >= 0) return false;
    let best: House | null = null;
    let bestD = Infinity;
    for (const H of st.houses) {
      // Cabe quem tiver cama (prédio com andares tem mais camas); casa térrea aceita 2 e ganha um quarto.
      if (!H.finished || !H.furnished || H.expanding || aliveResidents(H).length >= Math.max(2, H.beds.length)) continue;
      const d = Math.abs((H.doorCell % n) - (h.cur % n)) + Math.abs(((H.doorCell / n) | 0) - ((h.cur / n) | 0));
      if (d < bestD) {
        bestD = d;
        best = H;
      }
    }
    if (!best) return false;
    const H = best;
    // Moradores mortos saem da lista; as camas valem por ordem (morador i dorme na cama i).
    const alive = aliveResidents(H);
    H.residents = [...alive, h.id];
    h.house = H;
    const host = st.humans.find((o) => o.id === alive[0]);
    st.stats.shared++;
    ctx.event(
      host
        ? tr(`${h.name} foi morar com ${host.name}.`, `${h.name} moved in with ${host.name}.`)
        : tr(`${h.name} se mudou para uma casa vazia.`, `${h.name} moved into an empty house.`),
      'good',
    );
    if (!H.expanded && H.beds.length < 2) startAnnex(H, host ?? h);
    return true;
  }

  /** Planeja o quarto novo e põe os blocos na fila da casa. */
  function startAnnex(H: House, who: Human) {
    const free = (x: number, y: number) => {
      const gx = H.ox + x;
      const gy = H.oy + y;
      if (gx < 1 || gy < 1 || gx >= n - 1 || gy >= n - 1) return false;
      const c = idx(gx, gy);
      const col = cols[c];
      if (col.ground !== 'grass' && col.ground !== 'dirt' && col.ground !== 'sand' && col.ground !== 'path') return false;
      if (Math.abs(col.h - H.base) > 1 || st.solidTree(c) || st.itemAt(c) || st.isDoorCell(c)) return false;
      return !st.houseCells[c] && !st.penCells[c] && !st.plots.has(c) && !st.farmMarks.has(c) && !st.fireCells.has(c) && !st.torchCells.has(c) && !st.levelMarks.has(c);
    };
    const an = planAnnex(H.plan, free);
    if (!an) {
      ctx.event(tr(`Não há espaço para ampliar a casa de ${who.name}.`, `There's no room to expand ${who.name}'s house.`), 'info');
      H.expanded = true;
      return;
    }
    const at = (x: number, y: number) => idx(H.ox + x, H.oy + y);
    const room = H.plan.rooms.length;
    H.plan.rooms.push(an.room);
    for (const c of [...an.floor, ...an.walls]) st.houseCells[at(c.x, c.y)] = H.id + 1;
    for (const c of an.floor) H.floor.add(at(c.x, c.y));
    const steps: BuildStep[] = [{ i: at(an.opening.x, an.opening.y), kind: 'open', row: 0, room, cost: 1 }];
    for (const c of an.floor) steps.push({ i: at(c.x, c.y), kind: 'floor', row: 0, room, cost: 1 });
    const isWin = (c: { x: number; y: number }) => an.windows.some((w) => w.x === c.x && w.y === c.y);
    for (let row = 0; row < WALL_ROWS; row++) {
      for (const c of an.walls) steps.push({ i: at(c.x, c.y), kind: row === WALL_ROWS - 1 && isWin(c) ? 'window' : 'wall', row, room, cost: 1 });
    }
    steps.push({ i: H.insideCell, kind: 'roof', row: 0, room, cost: ROOF_COST });
    H.next = H.steps.length;
    H.steps.push(...steps);
    H.plan.furniture.push(an.bed);
    H.finished = false;
    H.expanding = true;
    ctx.event(tr(`A casa de ${who.name} vai ganhar um quarto novo.`, `${who.name}'s house will get a new room.`), 'info');
  }

  return { tryJoin, aliveResidents };
}
