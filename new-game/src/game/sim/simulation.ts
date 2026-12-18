// Laço da simulação: humanos (necessidades, tarefas, morte), regeneração de árvores e peixes, noites e objetivos.
import {
  DAY_LEN, ENERGY_RATE, FISH_RESPAWN, HUNGER_RATE, NAMES, PATH_BONUS, STARVE_RATE, TREE_REGROW, WALK_SPEED,
  type HumanInfo, type Objective,
} from '../config';
import type { Ctx } from '../ctx';
import { holdItem, poseHuman, SHIRTS, type Anim, type HumanModel } from '../humanModel';
import { createActions } from './actions';
import { createBrain } from './brain';
import { createBuilding } from './building';
import { createState } from './state';
import type { Human, View } from './types';

export type Simulation = ReturnType<typeof createSimulation>;

export function createSimulation(ctx: Ctx, view: View, makeModel: (shirt: number) => HumanModel) {
  const { cols } = ctx;
  const st = createState(ctx);
  const a = createActions(ctx, st, view);
  const b = createBuilding(ctx, st, view, a);
  const think = createBrain(ctx, st, a, b);
  let nextId = 1;
  let wasNight = false;
  let won = false;

  function spawn(cell: number) {
    const id = nextId++;
    const shirt = SHIRTS[(id - 1) % SHIRTS.length];
    const m = makeModel(shirt);
    const name = NAMES[(id - 1) % NAMES.length] + (id > NAMES.length ? ` ${Math.ceil(id / NAMES.length)}` : '');
    m.group.position.set(ctx.cellX(cell), cols[cell].h + 3, ctx.cellZ(cell));
    ctx.scene.add(m.group);
    st.humans.push({
      id, name, shirt, m, cur: cell, prog: 0, falling: true, vy: 0, fallY: cols[cell].h + 3,
      inv: { branch: 0, stone: 0, wood: 0, fish: 0, cooked: 0 },
      tools: { axe: false, pickaxe: false, rod: false },
      hunger: 85, energy: 90, health: 100, alive: true,
      job: null, actT: 0, started: false, thinkT: 0.3, siteT: 0, status: 'Chegando', house: null, fire: -1, sleeping: false, inBed: false,
    });
    st.stats.spawned++;
    ctx.event(`${name} chegou à clareira.`, 'info');
  }

  function walkSpeed(h: Human): number {
    const next = h.job?.steps[0]?.path?.[0];
    const onPath = cols[h.cur].ground === 'path' && (next === undefined || cols[next].ground === 'path');
    return WALK_SPEED * (onPath ? PATH_BONUS : 1) * (h.energy < 10 ? 0.6 : 1);
  }

  function runJob(h: Human, dt: number) {
    const job = h.job!;
    const s = job.steps[0];
    if (!s) {
      a.endJob(h);
      h.thinkT = 0;
      return;
    }
    h.status = s.status;
    if (s.kind === 'walk') {
      const p = s.path!;
      if (p.length && st.blocked(p[0])) return a.abort(h);
      h.prog += walkSpeed(h) * dt;
      while (p.length && h.prog >= 1) {
        h.prog -= 1;
        h.cur = p.shift()!;
        if (p.length && st.blocked(p[0])) {
          h.prog = 0;
          return a.abort(h);
        }
      }
      if (!p.length) {
        h.prog = 0;
        job.steps.shift();
      }
      return;
    }
    if (!h.started) {
      h.started = true;
      h.actT = 0;
      if (s.face !== undefined) a.face(h, s.face);
      if (s.start && s.start(h) === false) return a.abort(h);
      holdItem(h.m, s.hold ?? null);
    }
    h.actT += dt;
    const finished = s.until ? s.until(h) : h.actT >= (s.dur ?? 0);
    if (!finished) return;
    job.steps.shift();
    h.started = false;
    holdItem(h.m, null);
    if (s.done && s.done(h) === false) return a.abort(h);
    if (!job.steps.length) {
      a.endJob(h);
      h.thinkT = 0;
    }
  }

  function die(h: Human, why: string) {
    a.endJob(h);
    h.alive = false;
    h.status = 'Morto';
    ctx.event(`${h.name} morreu de ${why}.`, 'bad');
  }

  function updateHuman(h: Human, dt: number) {
    if (h.falling) {
      h.vy -= 40 * dt;
      h.fallY += h.vy * dt;
      if (h.fallY <= cols[h.cur].h) {
        h.fallY = cols[h.cur].h;
        h.falling = false;
      }
      return;
    }
    if (!h.alive) return;
    // Necessidades: fome cai sempre (devagar dormindo), energia volta dormindo (mais rápido na cama).
    h.hunger = Math.max(0, h.hunger - HUNGER_RATE * dt * (h.sleeping ? 0.5 : 1));
    if (h.sleeping) h.energy = Math.min(100, h.energy + (100 / (DAY_LEN * (h.inBed ? 0.25 : 0.4))) * dt);
    else h.energy = Math.max(0, h.energy - ENERGY_RATE * dt);
    if (h.hunger <= 0) {
      h.health -= STARVE_RATE * dt;
      if (h.health <= 0) return die(h, 'fome');
    } else if (h.hunger > 30) h.health = Math.min(100, h.health + STARVE_RATE * 0.5 * dt);
    if (h.siteT > 0) h.siteT -= dt;
    if (h.job) {
      // Anoiteceu: larga o que está fazendo (se não for dormir ou ir dormir).
      if (ctx.isNight() && !h.job.steps.some((s) => s.anim === 'sleep')) {
        a.abort(h);
        h.thinkT = 0;
      } else runJob(h, dt);
      return;
    }
    h.thinkT -= dt;
    if (h.thinkT > 0) return;
    h.job = think(h);
    h.thinkT = h.job ? 0 : 1;
    if (!h.job) h.status = 'À toa';
  }

  let regrowT = 0;
  function regrow(dt: number) {
    regrowT -= dt;
    if (regrowT > 0) return;
    regrowT = 5;
    for (const [t, when] of st.choppedAt) {
      if (ctx.time.sim - when < TREE_REGROW) continue;
      if (st.houseCells[t] || cols[t].ground !== 'grass' || st.fireCells.has(t) || st.torchCells.has(t) || st.humans.some((h) => h.cur === t)) continue;
      st.choppedAt.delete(t);
      view.setTreeVisible(t, true);
    }
    for (const [c, when] of st.fishGone) if (ctx.time.sim - when >= FISH_RESPAWN) st.fishGone.delete(c);
  }

  /** Avança a simulação `dt` segundos (em passos de no máximo 0,25 s). */
  function update(dt: number) {
    while (dt > 0) {
      const d = Math.min(0.25, dt);
      dt -= d;
      ctx.time.sim += d;
      for (const h of st.humans) updateHuman(h, d);
      regrow(d);
    }
    const night = ctx.isNight();
    if (wasNight && !night && st.aliveCount() > 0) {
      st.stats.nights++;
      ctx.event(`Amanheceu. Dia ${Math.floor(ctx.time.sim / DAY_LEN) + 1}.`, 'info');
    } else if (!wasNight && night && st.humans.length) ctx.event('Anoiteceu. Os humanos vão dormir.', 'info');
    wasNight = night;
    if (!won && objectives().every((o) => o.done)) won = true;
  }

  /** Posição e pose de cada humano (todo quadro, mesmo pausado). */
  function pose(dt: number, selected: number | null) {
    for (const h of st.humans) {
      const g = h.m.group;
      if (h.falling) {
        g.position.set(ctx.cellX(h.cur), h.fallY, ctx.cellZ(h.cur));
        continue;
      }
      const s = h.job?.steps[0];
      let anim: Anim = 'idle';
      let lift = 0;
      let x = ctx.cellX(h.cur);
      let z = ctx.cellZ(h.cur);
      let y = cols[h.cur].h;
      if (!h.alive) anim = 'sleep';
      else if (s?.kind === 'walk' && s.path!.length) {
        anim = 'walk';
        const nx = s.path![0];
        const dx = ctx.cellX(nx) - x;
        const dz = ctx.cellZ(nx) - z;
        y += (cols[nx].h - y) * h.prog;
        x += dx * h.prog;
        z += dz * h.prog;
        if (dx || dz) g.rotation.y = Math.atan2(dx, dz);
      } else if (s?.kind === 'act' && h.started) {
        anim = s.anim ?? 'idle';
        if (s.at) {
          ({ x, y, z } = s.at);
          g.rotation.y = s.at.yaw;
          lift = s.at.lift;
        }
      }
      const off = poseHuman(h.m, anim, dt, h.actT, walkSpeed(h), lift);
      g.position.set(x, y + off, z);
      h.m.ring.visible = h.id === selected && h.alive;
    }
  }

  function objectives(): Objective[] {
    const s = st.stats;
    const o = (id: string, label: string, cur: number, goal: number): Objective => ({
      id, label, done: cur >= goal, progress: goal > 1 ? `${Math.min(cur, goal)}/${goal}` : '',
    });
    return [
      o('spawn', 'Solte um humano na clareira', s.spawned, 1),
      o('fire', 'Acenda uma fogueira', s.fires, 1),
      o('fish', 'Pesque um peixe', s.fish, 1),
      o('cook', 'Asse um peixe na fogueira', s.cooked, 1),
      o('axe', 'Faça um machado', s.axes, 1),
      o('house', 'Termine uma casa com telhado', s.houses, 1),
      o('furnish', 'Mobilie uma casa', s.furnished, 1),
      o('pickaxe', 'Faça uma picareta', s.pickaxes, 1),
      o('mine', 'Minere blocos de pedra', s.mined, 5),
      o('path', 'Construa um caminho de pedra', s.paths, 15),
      o('torch', 'Acenda tochas', s.torches, 3),
      o('pop', 'Tenha humanos vivos ao mesmo tempo', st.aliveCount(), 3),
      o('nights', 'Sobreviva a noites', s.nights, 3),
    ];
  }

  function humanInfo(h: Human): HumanInfo {
    const H = h.house;
    return {
      id: h.id,
      name: h.name,
      shirt: `#${h.shirt.toString(16).padStart(6, '0')}`,
      status: h.alive ? h.status : 'Morto',
      alive: h.alive,
      hunger: Math.round(h.hunger),
      energy: Math.round(h.energy),
      health: Math.round(Math.max(0, h.health)),
      inv: { ...h.inv },
      tools: { ...h.tools },
      house: !H ? 'Sem casa' : !H.finished ? `Construindo (${Math.round((100 * H.next) / H.steps.length)}%)` : H.furnished ? 'Casa mobiliada' : 'Casa pronta',
    };
  }

  return {
    st,
    spawn,
    update,
    pose,
    objectives,
    humanInfo,
    won: () => won,
    lost: () => st.stats.spawned > 0 && st.aliveCount() === 0,
  };
}
