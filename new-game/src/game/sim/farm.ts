// Roça: arar (enxada), plantar, regar (balde com água do rio) e colher legumes. A planta cresce em um dia
// se estiver regada; seca, cresce bem mais devagar. Cada casa mobiliada marca uma roça 3×2 perto da porta.
import { BAG_MAX, FARM_DRY_RATE, FARM_GROW, VEG_PER_HARVEST, WATER_CHARGES, WET_TIME } from '../config';
import type { Ctx } from '../ctx';
import { tr } from '../../i18n';
import type { Actions } from './actions';
import type { State } from './state';
import type { House, Human, Job, Plot, Step, View } from './types';

export type Farm = ReturnType<typeof createFarm>;

export function createFarm(ctx: Ctx, st: State, view: View, a: Actions) {
  const { cols, n } = ctx;
  const changed = () => st.plotsVersion++;
  const wet = (p: Plot) => ctx.time.sim - p.wetAt < WET_TIME;
  const canTill = (c: number) => {
    const g = cols[c].ground;
    return (g === 'grass' || g === 'dirt') && !st.solidTree(c) && !st.houseCells[c] && !st.penCells[c] && !st.fireCells.has(c) && !st.torchCells.has(c);
  };

  let growT = 0;
  /** Crescimento (a cada segundo de simulação). */
  function update(dt: number) {
    growT += dt;
    if (growT < 1) return;
    let any = false;
    for (const p of st.plots.values()) {
      if (p.state !== 'growing') continue;
      p.t = Math.min(1, p.t + (growT / FARM_GROW) * (wet(p) ? 1 : FARM_DRY_RATE));
      if (p.t >= 1) p.state = 'ripe';
      any = true;
    }
    growT = 0;
    if (any) changed();
  }

  /** Anda até ficar em cima ou ao lado de um canteiro que satisfaz `pred`. */
  function goTo(h: Human, pred: (c: number) => boolean): { path: number[]; target: number } | null {
    let target = -1;
    const p = st.search(h.cur, (c) => (target = pred(c) ? c : st.adj(c, pred)) >= 0, 6000);
    return p ? { path: p, target } : null;
  }

  function plantStep(c: number): Step {
    return a.act({
      anim: 'gather', dur: 1, face: c, status: tr('Plantando sementes', 'Planting seeds'), trade: 'agricultor',
      done: () => {
        const p = st.plots.get(c);
        if (!p || p.state !== 'empty') return;
        p.state = 'growing';
        p.t = 0;
        changed();
      },
    });
  }

  function harvestJob(h: Human): Job | null {
    if (h.inv.veg > BAG_MAX.veg - VEG_PER_HARVEST) return null;
    const g = goTo(h, (c) => st.plots.get(c)?.state === 'ripe' && !st.reserved.has(`plot:${c}`));
    if (!g) return null;
    const c = g.target;
    return a.newJob(
      [
        a.walk(g.path, tr('Indo colher legumes', 'Going to harvest vegetables')),
        a.act({
          anim: 'gather', dur: 1.2, hold: 'veg', face: c, status: tr('Colhendo legumes', 'Harvesting vegetables'), trade: 'agricultor',
          start: () => (st.plots.get(c)?.state === 'ripe' ? undefined : false),
          done: (h) => {
            const p = st.plots.get(c)!;
            p.state = 'empty';
            p.t = 0;
            changed();
            a.give(h, 'veg', VEG_PER_HARVEST);
            if (!st.stats.harvests++) ctx.event(tr(`${h.name} colheu os primeiros legumes da roça.`, `${h.name} harvested the first vegetables from the field.`), 'good');
            h.job!.steps.unshift(plantStep(c)); // replanta na hora
          },
        }),
      ],
      [`plot:${c}`],
    );
  }

  function plantJob(h: Human): Job | null {
    const g = goTo(h, (c) => st.plots.get(c)?.state === 'empty' && !st.reserved.has(`plot:${c}`));
    if (!g) return null;
    return a.newJob([a.walk(g.path, tr('Indo plantar', 'Going to plant')), plantStep(g.target)], [`plot:${g.target}`]);
  }

  const dry = (c: number) => {
    const p = st.plots.get(c);
    return !!p && p.state === 'growing' && !wet(p) && !st.reserved.has(`plot:${c}`);
  };
  function waterJob(h: Human): Job | null {
    let anyDry = false;
    for (const [c] of st.plots) if (dry(c)) anyDry = true;
    if (!anyDry) return null;
    if (!h.tools.bucket) return a.needTool(h, 'bucket');
    if (h.water <= 0) {
      // Enche o balde na margem (água sem ponte).
      let wc = -1;
      const p = st.search(h.cur, (c) => (wc = st.adj(c, (q) => cols[q].ground === 'water' && !st.bridgeCells.has(q))) >= 0, 8000);
      if (!p) return null;
      const w = wc;
      return a.newJob([
        a.walk(p, tr('Indo encher o balde', 'Going to fill the bucket')),
        a.act({ anim: 'cook', dur: 1.5, hold: 'bucket', face: w, status: tr('Enchendo o balde', 'Filling the bucket'), done: (h) => void (h.water = WATER_CHARGES) }),
      ]);
    }
    const g = goTo(h, dry);
    if (!g) return null;
    const c = g.target;
    return a.newJob(
      [
        a.walk(g.path, tr('Indo regar a roça', 'Going to water the field')),
        a.act({
          anim: 'cook', dur: 1.2, hold: 'bucket', face: c, status: tr('Regando a roça', 'Watering the field'), trade: 'agricultor',
          start: (h) => (h.water > 0 ? undefined : false),
          done: (h) => {
            const p = st.plots.get(c);
            if (!p) return;
            p.wetAt = ctx.time.sim;
            h.water--;
            changed();
          },
        }),
      ],
      [`plot:${c}`],
    );
  }

  function tillJob(h: Human): Job | null {
    if (!st.farmMarks.size) return null;
    if (!h.tools.hoe) return a.needTool(h, 'hoe');
    const g = goTo(h, (c) => st.farmMarks.has(c) && !st.reserved.has(`till:${c}`));
    if (!g) return null;
    const c = g.target;
    return a.newJob(
      [
        a.walk(g.path, tr('Indo arar a terra', 'Going to till the soil')),
        a.act({
          anim: 'mine', dur: 2, hold: 'hoe', face: c, status: tr('Arando a terra', 'Tilling the soil'), trade: 'agricultor',
          start: () => (st.farmMarks.has(c) && canTill(c) ? undefined : false),
          done: (h) => {
            st.farmMarks.delete(c);
            a.marks();
            const kind = st.itemAt(c);
            if (kind) {
              st.gone.add(c);
              view.hideItem(c);
              a.give(h, kind, 1);
            }
            cols[c].ground = 'soil';
            view.refreshColumn(c);
            st.plots.set(c, { state: 'empty', t: 0, wetAt: -Infinity });
            changed();
          },
        }),
      ],
      [`till:${c}`],
    );
  }

  /** O trabalho da roça, do mais urgente ao menos. */
  function workJob(h: Human): Job | null {
    return harvestJob(h) ?? plantJob(h) ?? waterJob(h) ?? tillJob(h);
  }

  /** Marca uma roça 3×2 perto da porta da casa (uma vez por casa). */
  function markForHouse(H: House, who: Human) {
    if (H.farm) return;
    H.farm = true;
    const rect = (c: number) => {
      const x = c % n;
      const y = (c / n) | 0;
      if (x + 2 >= n || y + 1 >= n) return null;
      const cells: number[] = [];
      for (let dy = 0; dy < 2; dy++) for (let dx = 0; dx < 3; dx++) cells.push(c + dy * n + dx);
      return cells.every((q) => st.tillOk(q) && Math.abs(cols[q].h - cols[c].h) <= 1) ? cells : null;
    };
    let found = null as number[] | null;
    st.search(H.outsideCell, (c) => c !== H.outsideCell && !!(found = rect(c)), 2000);
    if (!found) return;
    for (const c of found) st.farmMarks.add(c);
    a.marks();
    ctx.event(tr(`${who.name} marcou uma roça perto de casa.`, `${who.name} marked out a field near home.`), 'info');
  }

  return { update, workJob, harvestJob, markForHouse };
}
