// Laço da simulação: humanos (necessidades, tarefas, morte), regeneração de árvores e peixes, roça, animais,
// família, visitantes, noites e objetivos. Cada assunto mora no seu módulo; aqui só a ligação e o laço.
import {
  DAY_LEN, emptyInventory, ENERGY_RATE, FISH_RESPAWN, HUNGER_RATE, NAMES, noTools, PATH_BONUS, PROFESSION_NAME, PROFESSIONS,
  STARVE_RATE, TRADE_BONUS, TREE_REGROW, WALK_SPEED, type HumanInfo, type Objective, type Profession, type VillageInfo,
} from '../config';
import type { Ctx } from '../ctx';
import { holdItem, poseHuman, SHIRTS, type Anim, type HumanModel } from '../humanModel';
import { createActions } from './actions';
import { createAnimals } from './animals';
import { createBrain } from './brain';
import { createBuilding } from './building';
import { createFamily } from './family';
import { createFarm } from './farm';
import { createHousehold } from './household';
import { createPens } from './pens';
import { createState } from './state';
import { createStoreys } from './storeys';
import { createTerraform } from './terraform';
import type { House, Human, View } from './types';
import { createVillage } from './village';
import { createVisitors } from './visitors';
import { tr } from '../../i18n';

export type Simulation = ReturnType<typeof createSimulation>;
export type ModelKind = 'adult' | 'visitor';

const CHILD_SCALE = 0.62;
const VISITOR_SHIRT = 0x7a5a3a;

export function createSimulation(ctx: Ctx, view: View, makeModel: (shirt: number, kind: ModelKind) => HumanModel) {
  const { cols } = ctx;
  const st = createState(ctx);
  const a = createActions(ctx, st, view);
  const storeys = createStoreys(ctx, st);
  const b = createBuilding(ctx, st, view, a, storeys);
  const farm = createFarm(ctx, st, view, a);
  const pens = createPens(ctx, st, view, a);
  const animals = createAnimals(ctx, st, a);
  const terra = createTerraform(ctx, st, view, a);
  const village = createVillage(ctx, st, a);
  const household = createHousehold(ctx, st);
  const family = createFamily(ctx, st, a, { bear, grow });
  const visitors = createVisitors(ctx, st, a, { arrive, settle, leave });
  const think = createBrain(ctx, st, { a, b, farm, pens, animals, terra, village, household, family, storeys });
  let nextId = 1;
  let wasNight = false;
  let won = false;

  /** Ofício menos comum entre os adultos vivos (desempate pela ordem da lista). */
  function pickProfession(): Profession {
    const count = (p: Profession) => st.humans.filter((h) => h.alive && !h.visitor && h.prof === p).length;
    return PROFESSIONS.reduce((best, p) => (count(p) < count(best) ? p : best));
  }

  function makeHuman(cell: number, kind: ModelKind, shirt: number): Human {
    const id = nextId++;
    const m = makeModel(shirt, kind);
    const name = NAMES[(id - 1) % NAMES.length] + (id > NAMES.length ? ` ${Math.ceil(id / NAMES.length)}` : '');
    m.group.position.set(ctx.cellX(cell), cols[cell].h, ctx.cellZ(cell));
    ctx.scene.add(m.group);
    const h: Human = {
      id, name, shirt, m, cur: cell, prog: 0, falling: false, vy: 0, fallY: cols[cell].h,
      inv: emptyInventory(), tools: noTools(), water: 0,
      hunger: 85, energy: 90, health: 100, alive: true,
      job: null, actT: 0, started: false, thinkT: 0.3, siteT: 0, status: tr('Chegando', 'Arriving'), house: null, fire: -1, sleeping: false, inBed: false,
      prof: null, bornAt: -1, parents: [], visitor: null, gone: false,
    };
    st.humans.push(h);
    return h;
  }

  function spawn(cell: number) {
    const h = makeHuman(cell, 'adult', SHIRTS[(nextId - 1) % SHIRTS.length]);
    h.falling = true;
    h.fallY = cols[cell].h + 3;
    h.prof = pickProfession();
    st.stats.spawned++;
    const prof = PROFESSION_NAME[h.prof].toLowerCase();
    ctx.event(tr(`${h.name} chegou à clareira (${prof}).`, `${h.name} arrived in the clearing (${prof}).`), 'info');
  }

  // --- Família ---
  function bear(H: House, parents: Human[]): Human {
    const kid = makeHuman(H.insideCell, 'adult', parents[Math.floor(Math.random() * parents.length)].shirt);
    kid.bornAt = ctx.time.sim;
    kid.parents = parents.map((p) => p.id);
    kid.house = H;
    kid.hunger = 70;
    kid.m.group.scale.setScalar(CHILD_SCALE);
    return kid;
  }
  function grow(h: Human) {
    h.bornAt = -1;
    h.m.group.scale.setScalar(1);
    h.prof = pickProfession();
    h.house = null; // cresceu: vai fazer a própria casa (ou dividir uma)
    a.abort(h);
    const prof = PROFESSION_NAME[h.prof].toLowerCase();
    ctx.event(tr(`${h.name} cresceu e virou ${prof}.`, `${h.name} grew up (${prof}).`), 'good');
  }

  // --- Visitantes ---
  function arrive(cell: number): Human {
    const h = makeHuman(cell, 'visitor', VISITOR_SHIRT);
    h.visitor = { leaveAt: ctx.time.sim + 0.5 * DAY_LEN, gift: false, stays: Math.random() < 0.4, leaving: false };
    h.status = tr('Chegando de viagem', 'Arriving from a journey');
    return h;
  }
  function settle(h: Human) {
    h.visitor = null;
    h.prof = pickProfession();
    const prof = PROFESSION_NAME[h.prof].toLowerCase();
    ctx.event(tr(`${h.name} gostou da clareira e decidiu ficar (${prof}).`, `${h.name} liked the clearing and decided to stay (${prof}).`), 'good');
  }
  function leave(h: Human) {
    h.gone = true;
    ctx.event(tr(`${h.name} seguiu viagem.`, `${h.name} went on their way.`), 'info');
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
    h.actT += dt * (s.trade && s.trade === h.prof ? TRADE_BONUS : 1);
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
    h.status = tr('Morto', 'Dead');
    ctx.event(tr(`${h.name} morreu de ${why}.`, `${h.name} died of ${why}.`), 'bad');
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
    if (!h.alive || h.gone) return;
    const child = h.bornAt >= 0;
    // Necessidades: fome cai sempre (devagar dormindo e nas crianças), energia volta dormindo (mais rápido na cama).
    h.hunger = Math.max(0, h.hunger - HUNGER_RATE * dt * (h.sleeping ? 0.5 : 1) * (child ? 0.5 : 1));
    if (h.sleeping) h.energy = Math.min(100, h.energy + (100 / (DAY_LEN * (h.inBed ? 0.25 : 0.4))) * dt);
    else h.energy = Math.max(0, h.energy - ENERGY_RATE * dt);
    if (h.hunger <= 0) {
      h.health -= STARVE_RATE * dt;
      if (h.health <= 0) return die(h, tr('fome', 'starvation'));
    } else if (h.hunger > 30) h.health = Math.min(100, h.health + STARVE_RATE * 0.5 * dt);
    if (h.siteT > 0) h.siteT -= dt;
    if (h.job) {
      // Exausto: larga o que está fazendo (se não for dormir ou ir dormir).
      if (h.energy < 5 && !h.job.steps.some((s) => s.anim === 'sleep')) {
        a.abort(h);
        h.thinkT = 0;
      } else runJob(h, dt);
      return;
    }
    h.thinkT -= dt;
    if (h.thinkT > 0) return;
    h.job = h.visitor ? visitors.think(h) : child ? family.childThink(h) : think(h);
    h.thinkT = h.job ? 0 : 1;
    if (!h.job) h.status = tr('À toa', 'Idle');
  }

  let regrowT = 0;
  function regrow(dt: number) {
    regrowT -= dt;
    if (regrowT > 0) return;
    regrowT = 5;
    for (const [t, when] of st.choppedAt) {
      if (ctx.time.sim - when < TREE_REGROW) continue;
      if (st.houseCells[t] || st.penCells[t] || cols[t].ground !== 'grass' || st.fireCells.has(t) || st.torchCells.has(t) || st.humans.some((h) => h.cur === t)) continue;
      st.choppedAt.delete(t);
      view.setTreeVisible(t, true);
    }
    for (const [c, when] of st.fishGone) if (ctx.time.sim - when >= FISH_RESPAWN) st.fishGone.delete(c);
  }

  /** Tira da lista os visitantes que foram embora. */
  function sweepGone() {
    for (let i = st.humans.length - 1; i >= 0; i--) {
      const h = st.humans[i];
      if (!h.gone) continue;
      a.endJob(h);
      ctx.scene.remove(h.m.group);
      st.humans.splice(i, 1);
    }
  }

  /** Avança a simulação `dt` segundos (em passos de no máximo 0,25 s). */
  function update(dt: number) {
    while (dt > 0) {
      const d = Math.min(0.25, dt);
      dt -= d;
      ctx.time.sim += d;
      for (const h of st.humans) updateHuman(h, d);
      regrow(d);
      farm.update(d);
      animals.update(d);
    }
    family.update();
    visitors.update();
    sweepGone();
    const night = ctx.isNight();
    if (wasNight && !night && st.aliveCount() > 0) {
      st.stats.nights++;
      const day = Math.floor(ctx.time.sim / DAY_LEN) + 1;
      ctx.event(tr(`Amanheceu. Dia ${day}.`, `Dawn. Day ${day}.`), 'info');
      animals.dawn();
      family.dawn();
    } else if (!wasNight && night && st.humans.length) ctx.event(tr('Anoiteceu.', 'Night fell.'), 'info');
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
      g.position.set(x, y + off * g.scale.y, z);
      h.m.ring.visible = h.id === selected && h.alive;
    }
  }

  function objectives(): Objective[] {
    const s = st.stats;
    const o = (id: string, label: string, feat: string, cur: number, goal: number): Objective => ({
      id, label, feat, done: cur >= goal, progress: goal > 1 ? `${Math.min(cur, goal)}/${goal}` : '',
    });
    return [
      o('spawn', tr('Solte um humano na clareira', 'Drop a human in the clearing'), tr('O primeiro humano chegou à clareira!', 'The first human arrived in the clearing!'), s.spawned, 1),
      o('fire', tr('Acenda uma fogueira', 'Light a campfire'), tr('Fogo! A vila tem sua primeira fogueira.', 'Fire! The village has its first campfire.'), s.fires, 1),
      o('fish', tr('Pesque um peixe', 'Catch a fish'), tr('Primeiro peixe fisgado no rio.', 'First fish caught in the river.'), s.fish, 1),
      o('cook', tr('Asse um peixe na fogueira', 'Cook a fish on the fire'), tr('Peixe assado no jantar.', 'Roast fish for dinner.'), s.cooked, 1),
      o('axe', tr('Faça um machado', 'Craft an axe'), tr('Um machado de pedra e galho ficou pronto.', 'A stone-and-stick axe is ready.'), s.axes, 1),
      o('house', tr('Termine uma casa com telhado', 'Finish a house with a roof'), tr('A primeira casa da vila está de pé.', "The village's first house is standing."), s.houses, 1),
      o('furnish', tr('Mobilie uma casa', 'Furnish a house'), tr('Cama, mesa, cadeira e baú: a casa virou lar.', 'Bed, table, chair and chest: the house became a home.'), s.furnished, 1),
      o('pickaxe', tr('Faça uma picareta', 'Craft a pickaxe'), tr('Com a picareta, a pedra pode ser minerada.', 'With a pickaxe, stone can be mined.'), s.pickaxes, 1),
      o('mine', tr('Minere blocos de pedra', 'Mine stone blocks'), tr('Pedra minerada para as obras da vila.', 'Stone mined for the village works.'), s.mined, 5),
      o('path', tr('Construa um caminho de pedra', 'Build a stone path'), tr('Um caminho de pedra liga a vila.', 'A stone path connects the village.'), s.paths, 15),
      o('bridge', tr('Faça uma ponte sobre o rio', 'Build a bridge over the river'), tr('Uma ponte atravessa o rio.', 'A bridge crosses the river.'), s.bridges, 1),
      o('torch', tr('Acenda tochas', 'Light torches'), tr('Tochas iluminam a noite da vila.', 'Torches light up the village at night.'), s.torches, 3),
      o('harvest', tr('Colha legumes da roça', 'Harvest vegetables'), tr('A roça deu a primeira colheita.', 'The field gave its first harvest.'), s.harvests, 5),
      o('pen', tr('Termine um cercado', 'Finish an animal pen'), tr('Um cercado pronto para as galinhas.', 'A pen ready for the chickens.'), s.pens, 1),
      o('tame', tr('Domestique galinhas', 'Tame chickens'), tr('As galinhas agora moram no cercado.', 'The chickens now live in the pen.'), s.tamed, 3),
      o('eggs', tr('Recolha ovos', 'Collect eggs'), tr('Ovos frescos no café da manhã.', 'Fresh eggs for breakfast.'), s.eggs, 5),
      o('share', tr('Duas pessoas numa casa', 'Two people in one house'), tr('Dois humanos agora dividem uma casa.', 'Two humans now share a house.'), s.shared, 1),
      o('expand', tr('Amplie uma casa com um quarto', 'Add a bedroom to a house'), tr('A casa ganhou um quarto novo.', 'The house got a new bedroom.'), s.expanded, 1),
      o('storey', tr('Construa um andar de cima (prédio)', 'Build an upper floor (building)'), tr('A vila tem seu primeiro prédio, com escada e tudo.', 'The village has its first building, stairs and all.'), s.storeys, 1),
      o('birth', tr('Tenha um filho na vila', 'Have a child in the village'), tr('Nasceu a primeira criança da vila!', "The village's first child was born!"), s.births, 1),
      o('visit', tr('Receba um visitante', 'Welcome a visitor'), tr('Um viajante visitou a vila.', 'A traveler visited the village.'), s.visitors, 1),
      o('pop', tr('Tenha humanos vivos ao mesmo tempo', 'Have humans alive at the same time'), tr('A vila está crescendo.', 'The village is growing.'), st.aliveCount(), 3),
      o('nights', tr('Sobreviva a noites', 'Survive nights'), tr('A vila sobreviveu às primeiras noites.', 'The village survived its first nights.'), s.nights, 3),
    ];
  }
  function houseText(h: Human): string {
    const H = h.house;
    if (h.visitor) return tr('De passagem', 'Passing through');
    if (!H) return tr('Sem casa', 'Homeless');
    const others = household.aliveResidents(H).filter((id) => id !== h.id).map((id) => st.humans.find((o) => o.id === id)?.name);
    const withWho = h.bornAt >= 0 ? tr(' (mora com os pais)', ' (lives with parents)') : others.length ? tr(` (com ${others.join(', ')})`, ` (with ${others.join(', ')})`) : '';
    const pct = Math.round((100 * H.next) / H.steps.length);
    if (H.raising) return tr(`Construindo o ${H.storeys!.levels}º andar (${pct}%)${withWho}`, `Building floor ${H.storeys!.levels} (${pct}%)${withWho}`);
    if (H.expanding) return tr(`Ampliando a casa (${pct}%)${withWho}`, `Expanding the house (${pct}%)${withWho}`);
    if (!H.finished) return tr(`Construindo (${pct}%)`, `Building (${pct}%)`);
    return (H.furnished ? tr('Casa mobiliada', 'Furnished house') : tr('Casa pronta', 'House built')) + withWho;
  }

  function humanInfo(h: Human): HumanInfo {
    const child = h.bornAt >= 0;
    return {
      id: h.id,
      name: h.name,
      shirt: `#${h.shirt.toString(16).padStart(6, '0')}`,
      status: h.alive ? h.status : tr('Morto', 'Dead'),
      alive: h.alive,
      hunger: Math.round(h.hunger),
      energy: Math.round(h.energy),
      health: Math.round(Math.max(0, h.health)),
      inv: { ...h.inv },
      tools: { ...h.tools },
      house: houseText(h),
      role: h.visitor ? tr('Visitante', 'Visitor') : child ? tr('Criança', 'Child') : h.prof ? PROFESSION_NAME[h.prof] : '',
      child,
      visitor: !!h.visitor,
    };
  }

  function villageInfo(): VillageInfo {
    let ripe = 0;
    for (const p of st.plots.values()) if (p.state === 'ripe') ripe++;
    return {
      chickens: st.animals.filter((an) => an.state === 'penned').length,
      plots: st.plots.size,
      ripe,
      eggs: st.pens.reduce((s, p) => s + p.eggs, 0),
    };
  }

  return {
    st,
    spawn,
    update,
    pose,
    objectives,
    humanInfo,
    villageInfo,
    pens,
    terra,
    storeys,
    won: () => won,
    lost: () => st.stats.spawned > 0 && st.aliveCount() === 0,
  };
}
