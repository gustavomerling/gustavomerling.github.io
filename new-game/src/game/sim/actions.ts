// Tarefas dos humanos. Cada uma vira uma lista de passos: andar até um lugar e fazer uma ação ali.
import {
  BAG_MAX, BRANCH_PER_TREE, CATCH_CHANCE, CHOP_TIME, COOK_TIME, COST, CRAFT_TIME, EAT_TIME, FISH_TIME, GATHER_TIME,
  FOOD_VALUE, MINE_TIME, STONE_PER_MINE, TOOL_NAME, WOOD_PER_TREE, type Cost, type Food, type Res, type ToolName,
} from '../config';
import type { Ctx } from '../ctx';
import { holdItem } from '../humanModel';
import { tr } from '../../i18n';
import { LAND_H, type ItemKind } from '../world';
import type { State } from './state';
import type { Human, Job, Step, View } from './types';

export type Actions = ReturnType<typeof createActions>;

export function createActions(ctx: Ctx, st: State, view: View) {
  const { cols, N, n } = ctx;

  const has = (h: Human, cost: Cost) => (Object.keys(cost) as Res[]).every((k) => h.inv[k] >= cost[k]!);
  const pay = (h: Human, cost: Cost) => {
    for (const k of Object.keys(cost) as Res[]) h.inv[k] -= cost[k]!;
  };
  const give = (h: Human, k: Res, amount: number) => {
    h.inv[k] = Math.min(BAG_MAX[k], h.inv[k] + amount);
  };

  function newJob(steps: Step[], keys: string[] = []): Job {
    for (const k of keys) st.reserved.add(k);
    return { steps, keys };
  }
  function endJob(h: Human) {
    if (h.job) for (const k of h.job.keys) st.reserved.delete(k);
    h.job = null;
    h.actT = 0;
    h.started = false;
    h.sleeping = false;
    h.inBed = false;
    h.prog = 0;
    holdItem(h.m, null);
  }
  function abort(h: Human) {
    endJob(h);
    h.thinkT = 0.4;
  }
  const walk = (path: number[], status: string): Step => ({ kind: 'walk', path, status });
  const act = (s: Omit<Step, 'kind'>): Step => ({ kind: 'act', ...s });
  function face(h: Human, target: number) {
    const dx = ctx.cellX(target) - ctx.cellX(h.cur);
    const dz = ctx.cellZ(target) - ctx.cellZ(h.cur);
    if (dx || dz) h.m.group.rotation.y = Math.atan2(dx, dz);
  }
  const marks = () => st.marksVersion++;

  // --- Coleta ---
  function collectJob(h: Human, kind: ItemKind, maxNodes = N): Job | null {
    if (h.inv[kind] >= BAG_MAX[kind]) return null;
    const p = st.search(h.cur, (c) => st.itemAt(c) === kind && !st.reserved.has(`item:${c}`), maxNodes);
    if (!p) return null;
    const target = p.length ? p[p.length - 1] : h.cur;
    const branch = kind === 'branch';
    return newJob(
      [
        walk(p, branch ? tr('Indo pegar um galho', 'Going to pick up a branch') : tr('Indo pegar uma pedra', 'Going to pick up a stone')),
        act({
          anim: 'gather', dur: GATHER_TIME, hold: kind,
          status: branch ? tr('Pegando um galho', 'Picking up a branch') : tr('Pegando uma pedra', 'Picking up a stone'),
          start: (h) => {
            if (st.itemAt(target) !== kind) return false;
            st.gone.add(target);
            view.hideItem(target);
            give(h, kind, 1);
          },
        }),
      ],
      [`item:${target}`],
    );
  }

  // --- Árvores ---
  function chopJob(h: Human, onlyMarked = false): Job | null {
    if (!h.tools.axe || (!onlyMarked && h.inv.wood >= BAG_MAX.wood)) return null;
    let tree = -1;
    const pred = (a: number) => st.solidTree(a) && !st.reserved.has(`tree:${a}`) && (!onlyMarked || st.chopMarks.has(a));
    const p = st.search(h.cur, (c) => (tree = st.adj(c, pred)) >= 0);
    if (!p) return null;
    const t = tree;
    return newJob(
      [
        walk(p, tr('Indo cortar uma árvore', 'Going to chop a tree')),
        act({
          anim: 'chop', dur: CHOP_TIME, hold: 'axe', face: t, status: tr('Cortando árvore', 'Chopping a tree'), trade: 'lenhador',
          start: () => (st.solidTree(t) ? undefined : false),
          done: (h) => {
            if (!st.solidTree(t)) return;
            st.choppedAt.set(t, ctx.time.sim);
            view.setTreeVisible(t, false);
            if (st.chopMarks.delete(t)) marks();
            give(h, 'wood', WOOD_PER_TREE);
            give(h, 'branch', BRANCH_PER_TREE);
          },
        }),
      ],
      [`tree:${t}`],
    );
  }

  // --- Pedra ---
  function mineJob(h: Human, onlyMarked = false): Job | null {
    if (!h.tools.pickaxe || h.inv.stone >= BAG_MAX.stone) return null;
    let rock = -1;
    const pred = (a: number) => st.isRock(a) && !st.reserved.has(`rock:${a}`) && (!onlyMarked || st.mineMarks.has(a));
    const p = st.search(h.cur, (c) => (rock = st.adj(c, pred)) >= 0, onlyMarked ? N : 5000);
    if (!p) return null;
    const r = rock;
    return newJob(
      [
        walk(p, tr('Indo minerar pedra', 'Going to mine stone')),
        act({
          anim: 'mine', dur: MINE_TIME, hold: 'pickaxe', face: r, status: tr('Minerando pedra', 'Mining stone'), trade: 'pedreiro',
          start: () => (st.isRock(r) ? undefined : false),
          done: (h) => {
            const c = cols[r];
            if (c.ground !== 'rock') return;
            // Cada golpe tira um bloco; no nível do chão a pedra acaba e vira terra.
            c.h -= 1;
            if (c.h <= LAND_H) {
              c.h = LAND_H;
              c.ground = 'dirt';
              if (st.mineMarks.delete(r)) marks();
            }
            view.refreshColumn(r);
            if (st.mineMarks.has(r)) marks();
            give(h, 'stone', STONE_PER_MINE);
            st.stats.mined++;
            if (st.stats.mined === 1) ctx.event(tr(`${h.name} minerou o primeiro bloco de pedra.`, `${h.name} mined the first stone block.`), 'good');
          },
        }),
      ],
      [`rock:${r}`],
    );
  }

  // --- Pesca e comida ---
  function fishJob(h: Human, want: number): Job | null {
    if (!h.tools.rod || h.inv.fish >= BAG_MAX.fish) return null;
    const p = st.search(h.cur, (c) => !st.reserved.has(`shore:${c}`) && st.fishAround(c) >= 0);
    if (!p) return null;
    const spot = p.length ? p[p.length - 1] : h.cur;
    const tryCatch = (): Step =>
      act({
        anim: 'fish', dur: FISH_TIME, hold: 'rod', status: tr('Pescando', 'Fishing'), trade: 'pescador',
        start: (h) => {
          const wc = st.fishAround(h.cur);
          if (wc < 0) return false;
          face(h, wc);
        },
        done: (h) => {
          const wc = st.fishAround(h.cur);
          if (wc >= 0 && Math.random() < CATCH_CHANCE) {
            st.fishGone.set(wc, ctx.time.sim);
            give(h, 'fish', 1);
            st.stats.fish++;
            if (st.stats.fish === 1) ctx.event(tr(`${h.name} pescou o primeiro peixe!`, `${h.name} caught the first fish!`), 'good');
          }
          if (h.inv.fish + h.inv.cooked < want && h.inv.fish < BAG_MAX.fish && st.fishAround(h.cur) >= 0) h.job!.steps.unshift(tryCatch());
        },
      });
    return newJob([walk(p, tr('Indo pescar', 'Going fishing')), tryCatch()], [`shore:${spot}`]);
  }
  function cookJob(h: Human): Job | null {
    if (h.inv.fish <= 0 || !st.fireCells.size) return null;
    let fire = -1;
    const p = st.search(h.cur, (c) => !st.fireCells.has(c) && (fire = st.adj(c, (a) => st.fireCells.has(a))) >= 0, 8000);
    if (!p) return null;
    const f = fire;
    const cook = (): Step =>
      act({
        anim: 'cook', dur: COOK_TIME, hold: 'fish', face: f, status: tr('Assando peixe', 'Grilling fish'), trade: 'pescador',
        start: (h) => (h.inv.fish > 0 ? undefined : false),
        done: (h) => {
          h.inv.fish--;
          give(h, 'cooked', 1);
          st.stats.cooked++;
          if (st.stats.cooked === 1) ctx.event(tr(`${h.name} assou o primeiro peixe.`, `${h.name} grilled the first fish.`), 'good');
          if (h.inv.fish > 0 && h.inv.cooked < BAG_MAX.cooked) h.job!.steps.unshift(cook());
        },
      });
    return newJob([walk(p, tr('Indo até a fogueira', 'Going to the campfire')), cook()]);
  }
  const foodStatus = (kind: Food) =>
    ({
      cooked: tr('Comendo peixe assado', 'Eating grilled fish'),
      fish: tr('Comendo peixe cru', 'Eating raw fish'),
      veg: tr('Comendo legumes', 'Eating vegetables'),
      egg: tr('Comendo ovo', 'Eating an egg'),
    })[kind];
  function eatJob(kind: Food): Job {
    return newJob([
      act({
        anim: 'eat', dur: EAT_TIME, hold: kind, status: foodStatus(kind),
        done: (h) => {
          if (h.inv[kind] <= 0) return;
          h.inv[kind]--;
          h.hunger = Math.min(100, h.hunger + FOOD_VALUE[kind]);
        },
      }),
    ]);
  }
  /** Come a melhor comida que tem (ou null). Cru só com muita fome. */
  function eatBest(h: Human, starving: boolean): Job | null {
    for (const k of ['cooked', 'veg', 'egg'] as Food[]) if (h.inv[k] > 0) return eatJob(k);
    if (starving && h.inv.fish > 0) return eatJob('fish');
    return null;
  }
  const foodCount = (h: Human) => h.inv.fish + h.inv.cooked + h.inv.veg + h.inv.egg;

  /** Hora de dormir: muito cansado, ou de noite e meio cansado (quem já descansou vive a noite). */
  const sleepy = (h: Human) => h.energy < 20 || (ctx.isNight() && h.energy < 60);

  // --- Dormir: na cama, senão perto do fogo, senão onde estiver ---
  function sleepJob(h: Human): Job {
    // Acorda descansado, mesmo de noite (e segue a vida no escuro).
    const awake = (h: Human) => h.energy >= 100;
    const sleep = (at?: Step['at']): Step =>
      act({
        anim: 'sleep', at, status: at ? tr('Dormindo na cama', 'Sleeping in bed') : tr('Dormindo no chão', 'Sleeping on the ground'),
        start: (h) => {
          h.sleeping = true;
          h.inBed = !!at;
        },
        until: awake,
        done: (h) => {
          h.sleeping = false;
          h.inBed = false;
        },
      });
    const H = h.house;
    const bed = H?.beds[H.residents.indexOf(h.id)];
    const S = H?.storeys;
    if (bed && bed.level > 0 && S) {
      // Cama num andar de cima: vai até o pé da escada e sobe.
      const p = st.search(h.cur, (c) => c === S.landing);
      if (p) return newJob([walk(p, tr('Indo para a cama', 'Going to bed')), sleep({ x: bed.x, y: bed.y, z: bed.z, yaw: bed.yaw, lift: 0.3 })]);
    } else if (bed && st.furnCells.has(bed.cells[0])) {
      const p = st.search(h.cur, (c) => st.adj(c, (a) => bed.cells.includes(a)) >= 0);
      if (p) return newJob([walk(p, tr('Indo para a cama', 'Going to bed')), sleep({ x: bed.x, y: bed.y, z: bed.z, yaw: bed.yaw, lift: 0.3 })]);
    }
    // Sem cama própria (criança, recém-chegado): dorme no chão de casa.
    if (H?.finished || H?.expanding) {
      const p = st.search(h.cur, (c) => H.floor.has(c) && !st.reserved.has(`floor:${c}`) && c !== H.insideCell, 3000);
      if (p) {
        const spot = p.length ? p[p.length - 1] : h.cur;
        return newJob([walk(p, tr('Indo dormir em casa', 'Going home to sleep')), sleep()], [`floor:${spot}`]);
      }
    }
    if (st.fireCells.size) {
      const p = st.search(h.cur, (c) => !st.fireCells.has(c) && st.adj(c, (a) => st.fireCells.has(a)) >= 0, 3000);
      if (p) return newJob([walk(p, tr('Indo dormir perto do fogo', 'Going to sleep by the fire')), sleep()]);
    }
    return newJob([sleep()]);
  }

  // --- Fogueira e ferramentas ---
  function fireJob(h: Human): Job | null {
    let spot = -1;
    const p = st.search(h.cur, (c) => (spot = st.adj(c, (a) => st.freeGround(a) && !st.reserved.has(`fire:${a}`))) >= 0, 3000);
    if (!p) return null;
    const f = spot;
    return newJob(
      [
        walk(p, tr('Indo montar a fogueira', 'Going to build a campfire')),
        act({
          anim: 'gather', dur: CRAFT_TIME, hold: 'branch', face: f, status: tr('Montando a fogueira', 'Building a campfire'),
          start: (h) => (has(h, COST.fire) && st.freeGround(f) ? undefined : false),
          done: (h) => {
            pay(h, COST.fire);
            st.fireCells.add(f);
            view.addFire(f);
            h.fire = f;
            st.stats.fires++;
            ctx.event(tr(`${h.name} acendeu uma fogueira.`, `${h.name} lit a campfire.`), 'good');
          },
        }),
      ],
      [`fire:${f}`],
    );
  }
  function craftJob(tool: ToolName): Job {
    const name = TOOL_NAME[tool];
    return newJob([
      act({
        anim: 'gather', dur: CRAFT_TIME, hold: 'stone', status: tr(`Fazendo ${name}`, `Making ${name}`),
        start: (h) => (has(h, COST[tool]) ? undefined : false),
        done: (h) => {
          pay(h, COST[tool]);
          h.tools[tool] = true;
          if (tool === 'axe') st.stats.axes++;
          if (tool === 'pickaxe') st.stats.pickaxes++;
          ctx.event(tr(`${h.name} fez ${name}.`, `${h.name} made ${name}.`), 'good');
        },
      }),
    ]);
  }

  /** Uma tarefa que traz o recurso que falta, ou null se não há como. */
  function acquire(h: Human, k: Res): Job | null {
    if (k === 'branch') return collectJob(h, 'branch') ?? chopJob(h);
    if (k === 'stone') return collectJob(h, 'stone', 2500) ?? mineJob(h) ?? collectJob(h, 'stone');
    if (k === 'wood') return chopJob(h);
    return null;
  }
  function acquireFor(h: Human, cost: Cost): Job | null {
    for (const k of Object.keys(cost) as Res[]) {
      if (h.inv[k] >= cost[k]!) continue;
      const j = acquire(h, k);
      if (j) return j;
    }
    return null;
  }
  /** Faz se tiver o material; senão vai buscar o que falta. */
  function makeOrGet(h: Human, cost: Cost, make: () => Job | null): Job | null {
    return has(h, cost) ? make() : acquireFor(h, cost);
  }
  /** Tarefa para conseguir a ferramenta (fazer ou buscar material), ou null se já tem. */
  function needTool(h: Human, tool: ToolName): Job | null {
    if (h.tools[tool]) return null;
    return makeOrGet(h, COST[tool], () => craftJob(tool));
  }

  // --- Ordens do jogador: caminho (ponte sobre a água) e tocha ---
  const pathCost = (a: number): Cost => (st.bridgeOk(a) ? COST.bridge : COST.path);
  function pathJob(h: Human): Job | null {
    let target = -1;
    const ok = (a: number) => st.pathMarks.has(a) && !st.reserved.has(`path:${a}`) && has(h, pathCost(a));
    const p = st.search(h.cur, (c) => (target = ok(c) ? c : st.adj(c, ok)) >= 0, 8000);
    if (!p) return null;
    const t = target;
    return newJob(
      [
        walk(p, st.bridgeOk(t) ? tr('Indo fazer uma ponte', 'Going to build a bridge') : tr('Indo fazer caminho', 'Going to lay a path')),
        act({
          anim: 'build', dur: st.bridgeOk(t) ? 2 : 1, hold: st.bridgeOk(t) ? 'plank' : 'stone', face: t, trade: 'pedreiro',
          status: st.bridgeOk(t) ? tr('Montando a ponte', 'Building the bridge') : tr('Assentando pedras no caminho', 'Laying stones on the path'),
          start: (h) => (has(h, pathCost(t)) && st.pathMarks.has(t) ? undefined : false),
          done: (h) => {
            st.pathMarks.delete(t);
            marks();
            if (st.bridgeOk(t)) {
              pay(h, COST.bridge);
              st.bridgeCells.add(t);
              cols[t].h = LAND_H; // anda no tablado, na altura da margem
              view.addBridge(t);
              st.stats.paths++;
              if (!st.stats.bridges++) ctx.event(tr(`${h.name} fez a primeira ponte.`, `${h.name} built the first bridge.`), 'good');
              return;
            }
            if (!st.pathOk(t)) return;
            h.inv.stone--;
            const kind = st.itemAt(t);
            if (kind) {
              st.gone.add(t);
              view.hideItem(t);
              give(h, kind, 1);
            }
            cols[t].ground = 'path';
            view.refreshColumn(t);
            st.stats.paths++;
          },
        }),
      ],
      [`path:${t}`],
    );
  }
  function torchJob(h: Human): Job | null {
    let target = -1;
    const ok = (a: number) => st.torchMarks.has(a) && !st.reserved.has(`torch:${a}`);
    const p = st.search(h.cur, (c) => (target = ok(c) ? c : st.adj(c, ok)) >= 0, 8000);
    if (!p) return null;
    const t = target;
    return newJob(
      [
        walk(p, tr('Indo pôr uma tocha', 'Going to place a torch')),
        act({
          anim: 'build', dur: 1.5, hold: 'torch', face: t, status: tr('Acendendo uma tocha', 'Lighting a torch'),
          start: (h) => (has(h, COST.torch) && st.torchMarks.has(t) ? undefined : false),
          done: (h) => {
            st.torchMarks.delete(t);
            marks();
            if (!st.torchOk(t)) return;
            pay(h, COST.torch);
            st.torchCells.add(t);
            view.addTorch(t);
            st.stats.torches++;
            if (st.stats.torches === 1) ctx.event(tr(`${h.name} acendeu a primeira tocha.`, `${h.name} lit the first torch.`), 'good');
          },
        }),
      ],
      [`torch:${t}`],
    );
  }
  function ordersJob(h: Human): Job | null {
    if (st.chopMarks.size && h.tools.axe) {
      const j = chopJob(h, true);
      if (j) return j;
    }
    if (st.mineMarks.size) {
      const j = h.tools.pickaxe ? mineJob(h, true) : makeOrGet(h, COST.pickaxe, () => craftJob('pickaxe'));
      if (j) return j;
    }
    if (st.pathMarks.size) {
      // Faz o que já dá para pagar; senão busca pedra (caminho) ou madeira (ponte).
      const j = pathJob(h) ?? (h.inv.stone < COST.path.stone ? acquire(h, 'stone') : null) ?? (h.inv.wood < COST.bridge.wood ? acquire(h, 'wood') : null);
      if (j) return j;
    }
    if (st.torchMarks.size) {
      const j = makeOrGet(h, COST.torch, () => torchJob(h));
      if (j) return j;
    }
    return null;
  }

  // --- Lazer: sentar a 2 células do fogo ou dar uma volta ---
  function leisureJob(h: Human): Job {
    if (st.fireCells.size && Math.random() < 0.6) {
      let fire = -1;
      const near2 = (c: number) => {
        const x = c % n;
        const y = (c / n) | 0;
        for (const f of st.fireCells) {
          if (Math.max(Math.abs((f % n) - x), Math.abs(((f / n) | 0) - y)) === 2) return f;
        }
        return -1;
      };
      const p = st.search(h.cur, (c) => !st.reserved.has(`seat:${c}`) && (fire = near2(c)) >= 0, 2500);
      if (p) {
        const seat = p.length ? p[p.length - 1] : h.cur;
        return newJob(
          [
            walk(p, tr('Indo descansar perto do fogo', 'Going to rest by the fire')),
            act({ anim: 'sit', dur: 10 + Math.random() * 10, face: fire, status: tr('Descansando perto do fogo', 'Resting by the fire') }),
          ],
          [`seat:${seat}`],
        );
      }
    }
    let k = 0;
    const p = st.search(h.cur, (c) => c !== h.cur && ++k > 8 && Math.random() < 0.05, 400);
    if (!p) return newJob([act({ anim: 'idle', dur: 3, status: tr('À toa', 'Idle') })]);
    return newJob([
      walk(p, tr('Passeando', 'Wandering around')),
      act({ anim: 'idle', dur: 2 + Math.random() * 3, status: tr('Olhando em volta', 'Looking around') }),
    ]);
  }

  return {
    has, pay, give, newJob, endJob, abort, walk, act, face, acquire, makeOrGet, needTool, foodCount, marks,
    collectJob, chopJob, mineJob, fishJob, cookJob, eatJob, eatBest, sleepJob, sleepy, fireJob, craftJob, ordersJob, leisureJob,
  };
}
