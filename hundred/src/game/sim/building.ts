// Casa: escolha do lugar, fila de blocos (piso, 2 fileiras de parede com janelas, porta, telhado) e móveis.
import { DOOR_COST, FURNITURE_COST, FURNITURE_NAME, levelY, ROOF_COST, WALL_ROWS, BUILD_TIME } from '../config';
import type { Ctx } from '../ctx';
import { generateHousePlan, type FurnitureSpot, type HousePlan } from '../house';
import { idx } from '../world';
import type { Actions } from './actions';
import type { State } from './state';
import type { StoreysSim } from './storeys';
import { tr } from '../../i18n';
import type { BuildStep, House, Human, Job, View } from './types';

export type Building = ReturnType<typeof createBuilding>;

export function createBuilding(ctx: Ctx, st: State, view: View, a: Actions, storeys: StoreysSim) {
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
      if (st.solidTree(i) || st.itemAt(i) || st.houseCells[i] || st.penCells[i] || st.plots.has(i) || st.farmMarks.has(i) || st.levelMarks.has(i)) return false;
      if (st.fireCells.has(i) || st.torchCells.has(i) || st.pathMarks.has(i) || st.torchMarks.has(i)) return false;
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
      id, owner: h.id, residents: [h.id], ox, oy, plan, base, steps, next: 0, finished: false, expanding: false, expanded: false, raising: false, storeys: null, last: -1, furnIdx: 0, furnished: false,
      floor: new Set(plan.floor.map((f) => at(f.x, f.y))),
      doorCell, insideCell,
      outsideCell: at(2 * plan.door.x - plan.inside.x, 2 * plan.door.y - plan.inside.y),
      beds: [], torch: false, farm: false, road: false, lastBirth: -Infinity,
    };
    st.houses.push(H);
    view.addHouse(H);
    ctx.event(tr(`${h.name} escolheu um lugar para a casa.`, `${h.name} picked a spot for the house.`), 'info');
    return H;
  }

  function placeStep(H: House, s: BuildStep) {
    const c = cols[s.i];
    H.last = s.i;
    const S = H.storeys;
    if (s.kind === 'stair' && S) {
      if (!s.level) st.furnCells.add(s.i); // a escada do térreo ocupa a célula
      view.addStair(H, s.i, S.landing, s.level ?? 0);
      return;
    }
    if (s.kind === 'slab' && S) {
      view.addSlab(H, s.level!, [...S.floor, ...S.walls].filter((q) => q !== S.stair));
      view.raiseRoofs(H, s.level! + 1);
      return;
    }
    if (s.kind === 'bed' && s.bed) {
      const [c0, c1] = s.bed.cells;
      const cx = (ctx.cellX(c0) + ctx.cellX(c1)) / 2;
      const cz = (ctx.cellZ(c0) + ctx.cellZ(c1)) / 2;
      const yaw = s.bed.yaw;
      H.beds.push({ cells: s.bed.cells, x: cx + Math.sin(yaw) * 0.85, y: levelY(H.base, s.level!), z: cz + Math.cos(yaw) * 0.85, yaw, level: s.level! });
      view.addFurniture(H, { x: 0, y: 0, kind: 'bed', yaw }, s.bed.cells, s.level);
      return;
    }
    if (s.kind === 'open') {
      // Parede da casa vira passagem para o quarto novo.
      st.wallCells.delete(s.i);
      view.removeWall(s.i);
      H.floor.add(s.i);
    }
    if (s.kind === 'floor' || s.kind === 'open' || s.kind === 'door' || ((s.kind === 'wall' || s.kind === 'window') && s.row === 0)) {
      c.h = H.base; // nivela a célula na altura da casa
      if (s.kind === 'floor' || s.kind === 'open') c.ground = 'wood';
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
    if (H.raising) {
      H.raising = false;
      st.stats.storeys++;
      ctx.event(tr(`${h.name} terminou o ${H.storeys!.levels}º andar. Cabem mais 2 humanos na vila.`, `${h.name} finished floor ${H.storeys!.levels}. 2 more humans fit in the village.`), 'good');
      return;
    }
    if (H.expanding) {
      H.expanding = false;
      H.expanded = true;
      H.furnished = false; // falta a cama do quarto novo
      st.stats.expanded++;
      ctx.event(tr(`${h.name} terminou o quarto novo da casa.`, `${h.name} finished the new room of the house.`), 'good');
      return;
    }
    st.stats.houses++;
    ctx.event(tr(`A casa de ${h.name} ficou pronta! Cabem mais 2 humanos na clareira.`, `${h.name}'s house is ready! 2 more humans fit in the clearing.`), 'good');
  }

  /** Grupo do passo: mesmo tipo de bloco na mesma fileira e andar (janela conta como parede). */
  const group = (s: BuildStep) => `${s.kind === 'window' ? 'wall' : s.kind}:${s.row}:${s.level ?? 0}`;
  const dist = (a: number, b: number) => Math.abs((a % n) - (b % n)) + Math.abs(((a / n) | 0) - ((b / n) | 0));
  /** Traz para a frente da fila o bloco do mesmo grupo mais perto do último colocado: a obra anda em sequência. */
  function pickNearest(H: House, h: Human) {
    const g = group(H.steps[H.next]);
    const from = H.last >= 0 ? H.last : h.cur;
    let best = H.next;
    let bestD = dist(H.steps[H.next].i, from);
    for (let k = H.next + 1; k < H.steps.length && group(H.steps[k]) === g && bestD > 1; k++) {
      const d = dist(H.steps[k].i, from);
      if (d < bestD) {
        best = k;
        bestD = d;
      }
    }
    if (best !== H.next) [H.steps[H.next], H.steps[best]] = [H.steps[best], H.steps[H.next]];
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
    pickNearest(H, h);
    const s = H.steps[H.next];
    if (h.inv.wood < s.cost) return a.acquire(h, 'wood');
    const up = storeys.upstairs(s);
    const solid = s.kind === 'wall' || s.kind === 'window' || s.kind === 'stair';
    const nextTo = (c: number) => st.adj(c, (q) => q === s.i) >= 0;
    const landing = H.storeys?.landing ?? -1;
    const p = up
      ? st.search(h.cur, (c) => c === landing)
      : st.search(h.cur, solid ? (c) => c !== s.i && nextTo(c) : (c) => c === s.i || nextTo(c));
    if (!p) {
      // Sem acesso (algo no caminho): pula o bloco para não travar.
      H.next++;
      if (H.next >= H.steps.length) finishHouse(H, h);
      return null;
    }
    const label =
      s.kind === 'open' ? tr('Abrindo a passagem', 'Opening the passage')
      : s.kind === 'roof' ? tr('Pondo o telhado', 'Putting on the roof')
      : s.kind === 'door' ? tr('Pondo a porta', 'Hanging the door')
      : s.kind === 'floor' ? tr('Assentando o piso', 'Laying the floor')
      : s.kind === 'stair' ? tr('Fazendo a escada', 'Building the stairs')
      : s.kind === 'slab' ? tr('Assentando o piso do andar', 'Laying the upper floor')
      : s.kind === 'bed' ? tr('Montando a cama', 'Assembling the bed')
      : tr('Erguendo as paredes', 'Raising the walls');
    const prefix = H.expanding ? tr('Ampliando: ', 'Expanding: ') : H.raising ? tr(`${H.storeys!.levels}º andar: `, `Floor ${H.storeys!.levels}: `) : '';
    const level = s.level ?? 0;
    const climb = up
      ? [a.act({ anim: 'walk', dur: 0.5 * level, at: storeys.climbAt(H, level), status: tr('Subindo a escada', 'Climbing the stairs') })]
      : [];
    return a.newJob([
      a.walk(p, tr('Indo construir a casa', 'Going to build the house')),
      ...climb,
      a.act({
        anim: 'build', dur: s.kind === 'roof' || s.kind === 'slab' ? BUILD_TIME * 4 : s.kind === 'bed' || s.kind === 'stair' ? 2 : BUILD_TIME, hold: 'plank', face: s.i,
        at: up ? storeys.standAt(H, s) : undefined,
        status: `${prefix}${label} (${H.next + 1}/${H.steps.length})`,
        start: (h) => (h.inv.wood >= s.cost && !(solid && !up && s.row % WALL_ROWS === 0 && st.humanOn(s.i, h)) ? undefined : false),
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
      a.walk(p, tr(`Indo montar ${f.kind === 'chest' ? 'o' : 'a'} ${name}`, `Going to build the ${name}`)),
      a.act({
        anim: 'build', dur: 2, hold: 'plank', face: cells[0], status: tr(`Montando ${f.kind === 'chest' ? 'o' : 'a'} ${name}`, `Building the ${name}`),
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
            H.beds.push({ cells, x: cx + Math.sin(f.yaw) * 0.85, y: H.base, z: cz + Math.cos(f.yaw) * 0.85, yaw: f.yaw, level: 0 });
          }
          view.addFurniture(H, f, cells);
          H.furnIdx++;
          if (H.furnIdx >= H.plan.furniture.length) {
            H.furnished = true;
            if (H.expanded) ctx.event(tr(`${h.name} montou a cama do quarto novo.`, `${h.name} built the bed for the new room.`), 'good');
            else {
              st.stats.furnished++;
              ctx.event(tr(`${h.name} mobiliou a casa.`, `${h.name} furnished the house.`), 'good');
            }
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

  return { houseJob, furnishJob, markDoorTorch, placeStep };
}
