// Casa: escolha do lugar, fila de blocos (piso, 2 fileiras de parede com janelas, porta, telhado) e móveis.
import { DOOR_COST, FURNITURE_COST, FURNITURE_NAME, ROOF_COST, WALL_ROWS, BUILD_TIME } from '../config';
import type { Ctx } from '../ctx';
import { generateHousePlan, type FurnitureSpot, type HousePlan } from '../house';
import { idx } from '../world';
import type { Actions } from './actions';
import type { State } from './state';
import type { BuildStep, House, Human, Job, View } from './types';

export type Building = ReturnType<typeof createBuilding>;

export function createBuilding(ctx: Ctx, st: State, view: View, a: Actions) {
  const { cols, n } = ctx;

  /** O sítio serve: só grama/terra/areia livres, desnível de no máximo 1 e entrada livre na porta. */
  function siteFits(ox: number, oy: number, plan: HousePlan): boolean {
    if (ox < 1 || oy < 1 || ox + plan.w >= n || oy + plan.h >= n) return false;
    let lo = Infinity;
    let hi = -Infinity;
    const check = (fx: number, fy: number) => {
      const i = idx(ox + fx, oy + fy);
      const c = cols[i];
      if (c.ground !== 'grass' && c.ground !== 'dirt' && c.ground !== 'sand') return false;
      if (st.solidTree(i) || st.itemAt(i) || st.houseCells[i] || st.fireCells.has(i) || st.torchCells.has(i) || st.pathMarks.has(i) || st.torchMarks.has(i)) return false;
      lo = Math.min(lo, c.h);
      hi = Math.max(hi, c.h);
      return true;
    };
    for (const f of plan.floor) if (!check(f.x, f.y)) return false;
    for (const f of plan.walls) if (!check(f.x, f.y)) return false;
    const out = idx(ox + 2 * plan.door.x - plan.inside.x, oy + 2 * plan.door.y - plan.inside.y);
    if (st.blocked(out) || st.houseCells[out]) return false;
    return hi - lo <= 1;
  }

  /** Planta nova no lugar livre mais perto do humano (uma busca só: cada célula alcançável é candidata a porta). */
  function planHouse(h: Human): House | null {
    const plan = generateHousePlan();
    const found = { ox: 0, oy: 0, ok: false };
    st.search(
      h.cur,
      (c) => {
        const ox = (c % n) - plan.door.x;
        const oy = ((c / n) | 0) - plan.door.y;
        if (!siteFits(ox, oy, plan)) return false;
        Object.assign(found, { ox, oy, ok: true });
        return true;
      },
      6000,
    );
    if (!found.ok) return null;
    const { ox, oy } = found;
    const at = (fx: number, fy: number) => idx(ox + fx, oy + fy);
    const id = st.houses.length;
    let base = Infinity;
    for (const f of [...plan.floor, ...plan.walls]) {
      const c = at(f.x, f.y);
      base = Math.min(base, cols[c].h);
      st.houseCells[c] = id + 1;
    }
    const isDoor = (f: { x: number; y: number }) => f.x === plan.door.x && f.y === plan.door.y;
    const outer = (f: { x: number; y: number }) => f.x === 0 || f.y === 0 || f.x === plan.w - 1 || f.y === plan.h - 1;
    const isWin = (f: { x: number; y: number }) => plan.windows.some((v) => v.x === f.x && v.y === f.y);
    // Ordem: piso; cada fileira de parede (de fora, depois o divisor do quarto); porta; telhado de cada sala.
    const steps: BuildStep[] = plan.floor.map((f) => ({ i: at(f.x, f.y), kind: 'floor', row: 0, room: 0, cost: 1 }));
    for (let row = 0; row < WALL_ROWS; row++) {
      for (const pass of [true, false]) {
        for (const f of plan.walls) {
          if (isDoor(f) || outer(f) !== pass) continue;
          steps.push({ i: at(f.x, f.y), kind: row === WALL_ROWS - 1 && isWin(f) ? 'window' : 'wall', row, room: 0, cost: 1 });
        }
      }
    }
    const doorCell = at(plan.door.x, plan.door.y);
    steps.push({ i: doorCell, kind: 'door', row: 0, room: 0, cost: DOOR_COST });
    const insideCell = at(plan.inside.x, plan.inside.y);
    plan.rooms.forEach((_, r) => steps.push({ i: insideCell, kind: 'roof', row: 0, room: r, cost: ROOF_COST }));
    const H: House = {
      id, owner: h.id, ox, oy, plan, base, steps, next: 0, finished: false, furnIdx: 0, furnished: false,
      floor: new Set(plan.floor.map((f) => at(f.x, f.y))),
      doorCell, insideCell,
      outsideCell: at(2 * plan.door.x - plan.inside.x, 2 * plan.door.y - plan.inside.y),
      bed: null, torch: false,
    };
    st.houses.push(H);
    view.addHouse(H);
    ctx.event(`${h.name} escolheu um lugar para a casa.`, 'info');
    return H;
  }

  function placeStep(H: House, s: BuildStep) {
    const c = cols[s.i];
    if (s.kind === 'floor' || s.kind === 'door' || ((s.kind === 'wall' || s.kind === 'window') && s.row === 0)) {
      c.h = H.base; // nivela a célula na altura da casa
      if (s.kind === 'floor') c.ground = 'wood';
      view.refreshColumn(s.i);
    }
    if (s.kind === 'wall' || s.kind === 'window') {
      if (s.row === 0) st.wallCells.add(s.i);
      view.addWall(H, s.i, s.row, s.kind === 'window');
    } else if (s.kind === 'door') view.addDoor(H);
    else if (s.kind === 'roof') view.addRoof(H, s.room);
  }

  function finishHouse(H: House, h: Human) {
    H.finished = true;
    st.stats.houses++;
    ctx.event(`A casa de ${h.name} ficou pronta! Cabem mais 2 humanos na clareira.`, 'good');
  }

  /** Próximo bloco da casa do humano (ou buscar madeira). */
  function houseJob(h: Human): Job | null {
    if (!h.house) {
      if (h.siteT > 0) return null;
      h.house = planHouse(h);
      if (!h.house) {
        h.siteT = 30; // tenta de novo daqui a pouco
        return null;
      }
    }
    const H = h.house;
    if (H.finished) return null;
    const s = H.steps[H.next];
    if (h.inv.wood < s.cost) return a.acquire(h, 'wood');
    const solid = s.kind === 'wall' || s.kind === 'window';
    const nextTo = (c: number) => st.adj(c, (q) => q === s.i) >= 0;
    const p = st.search(h.cur, solid ? (c) => c !== s.i && nextTo(c) : (c) => c === s.i || nextTo(c));
    if (!p) {
      // Sem acesso (algo no caminho): pula o bloco para não travar.
      H.next++;
      if (H.next >= H.steps.length) finishHouse(H, h);
      return null;
    }
    const label = s.kind === 'roof' ? 'Pondo o telhado' : s.kind === 'door' ? 'Pondo a porta' : s.kind === 'floor' ? 'Assentando o piso' : 'Erguendo as paredes';
    return a.newJob([
      a.walk(p, 'Indo construir a casa'),
      a.act({
        anim: 'build', dur: s.kind === 'roof' ? BUILD_TIME * 4 : BUILD_TIME, hold: 'plank', face: s.i,
        status: `${label} (${H.next + 1}/${H.steps.length})`,
        start: (h) => (h.inv.wood >= s.cost && !(solid && s.row === 0 && st.humanOn(s.i, h)) ? undefined : false),
        done: (h) => {
          if (H.steps[H.next] !== s) return;
          h.inv.wood -= s.cost;
          placeStep(H, s);
          H.next++;
          if (H.next >= H.steps.length) finishHouse(H, h);
          h.thinkT = 0;
        },
      }),
    ]);
  }

  function furnitureCells(H: House, f: FurnitureSpot): number[] {
    const c = idx(H.ox + f.x, H.oy + f.y);
    if (f.kind !== 'bed') return [c];
    return [c, idx(H.ox + f.x + Math.round(Math.sin(f.yaw)), H.oy + f.y + Math.round(Math.cos(f.yaw)))];
  }

  /** Próximo móvel da casa pronta (ou buscar madeira). */
  function furnishJob(h: Human): Job | null {
    const H = h.house;
    if (!H || !H.finished || H.furnished) return null;
    const f = H.plan.furniture[H.furnIdx];
    if (!f) {
      H.furnished = true;
      return null;
    }
    const cost = FURNITURE_COST[f.kind];
    if (h.inv.wood < cost) return a.acquire(h, 'wood');
    const cells = furnitureCells(H, f);
    const p = st.search(h.cur, (c) => !cells.includes(c) && st.adj(c, (q) => cells.includes(q)) >= 0);
    if (!p) {
      H.furnIdx++;
      return null;
    }
    const name = FURNITURE_NAME[f.kind];
    return a.newJob([
      a.walk(p, `Indo montar ${f.kind === 'bed' || f.kind === 'table' || f.kind === 'chair' ? 'a' : 'o'} ${name}`),
      a.act({
        anim: 'build', dur: 2, hold: 'plank', face: cells[0], status: `Montando ${f.kind === 'chest' ? 'o' : 'a'} ${name}`,
        start: (h) => (h.inv.wood >= cost && !cells.some((c) => st.humanOn(c, h)) ? undefined : false),
        done: (h) => {
          if (H.plan.furniture[H.furnIdx] !== f) return;
          h.inv.wood -= cost;
          for (const c of cells) {
            st.furnCells.add(c);
            cols[c].h = H.base;
          }
          if (f.kind === 'bed') {
            const cx = (ctx.cellX(cells[0]) + ctx.cellX(cells[1])) / 2;
            const cz = (ctx.cellZ(cells[0]) + ctx.cellZ(cells[1])) / 2;
            // Pés no fim da cama (longe da parede), cabeça no travesseiro.
            H.bed = { cells, x: cx + Math.sin(f.yaw) * 0.85, y: H.base, z: cz + Math.cos(f.yaw) * 0.85, yaw: f.yaw };
          }
          view.addFurniture(H, f, cells);
          H.furnIdx++;
          if (H.furnIdx >= H.plan.furniture.length) {
            H.furnished = true;
            st.stats.furnished++;
            ctx.event(`${h.name} mobiliou a casa.`, 'good');
          }
        },
      }),
    ]);
  }

  /** Depois dos móveis: marca uma tocha ao lado da entrada (vira ordem como as do jogador). */
  function markDoorTorch(H: House) {
    if (H.torch) return;
    H.torch = true;
    const o = H.outsideCell;
    for (const c of [o + 1, o - 1, o + n, o - n]) {
      if (c < 0 || c >= ctx.N || st.isDoorCell(c) || !st.torchOk(c) || st.houseCells[c]) continue;
      st.torchMarks.add(c);
      st.marksVersion++;
      return;
    }
  }

  return { houseJob, furnishJob, markDoorTorch };
}
