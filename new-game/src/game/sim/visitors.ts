// Visitantes: de vez em quando, de dia, chega um viajante pela borda do mapa. Vai até a fogueira, descansa,
// deixa um presente para quem está com mais fome e vai embora; às vezes gosta da vila e fica para morar.
import { BAG_MAX, DAY_LEN, VISIT_GAP, type Res } from '../config';
import type { Ctx } from '../ctx';
import { tr } from '../../i18n';
import type { Actions } from './actions';
import type { State } from './state';
import type { Human, Job } from './types';

const GIFTS: { k: Res; amount: number; text: string; en: string }[] = [
  { k: 'veg', amount: 5, text: 'legumes', en: 'vegetables' },
  { k: 'cooked', amount: 3, text: 'peixe assado', en: 'grilled fish' },
  { k: 'wood', amount: 20, text: 'madeira', en: 'wood' },
  { k: 'stone', amount: 8, text: 'pedras', en: 'stone' },
  { k: 'egg', amount: 4, text: 'ovos', en: 'eggs' },
];

export function createVisitors(ctx: Ctx, st: State, a: Actions, hooks: { arrive(cell: number): Human; settle(h: Human): void; leave(h: Human): void }) {
  const { n } = ctx;
  let nextVisit = 0.9 * DAY_LEN;
  const border = (c: number) => {
    const x = c % n;
    const y = (c / n) | 0;
    return x === 0 || y === 0 || x === n - 1 || y === n - 1;
  };

  /** Chega um visitante se for a hora (de dia, com vila e fogueira). */
  function update() {
    if (ctx.time.sim < nextVisit || ctx.isNight() || ctx.tod() > 0.45 || !st.fireCells.size || !st.aliveCount()) return;
    nextVisit = ctx.time.sim + VISIT_GAP * (0.7 + 0.6 * Math.random());
    if (st.humans.some((h) => h.visitor && h.alive && !h.gone)) return;
    // Um ponto da borda alcançável a pé a partir da fogueira (BFS em ordem de distância; sorteia entre os achados).
    const edges: number[] = [];
    const fire = st.fireCells.values().next().value!;
    st.search(fire, (c) => {
      if (border(c) && st.canSpawn(c)) edges.push(c);
      return edges.length >= 30;
    });
    if (!edges.length) return;
    const h = hooks.arrive(edges[Math.floor(Math.random() * edges.length)]);
    st.stats.visitors++;
    ctx.event(tr(`Um viajante, ${h.name}, chegou pela borda da clareira.`, `A traveler, ${h.name}, arrived from the edge of the clearing.`), 'info');
  }

  function leaveJob(h: Human): Job | null {
    const p = st.search(h.cur, border);
    if (!p) return null;
    return a.newJob([
      a.walk(p, tr('Indo embora', 'Leaving')),
      a.act({ anim: 'idle', dur: 0.2, status: tr('Indo embora', 'Leaving'), done: (h) => hooks.leave(h) }),
    ]);
  }

  function think(h: Human): Job | null {
    const v = h.visitor!;
    h.hunger = Math.max(h.hunger, 70); // viajante traz o próprio lanche
    if (a.sleepy(h)) return a.sleepJob(h);
    if (v.leaving || ctx.time.sim > v.leaveAt) {
      v.leaving = true;
      return leaveJob(h) ?? a.newJob([a.act({ anim: 'idle', dur: 0.2, status: tr('Indo embora', 'Leaving'), done: (h) => hooks.leave(h) })]);
    }
    if (!v.gift) {
      // Vai até a fogueira e senta.
      let fire = -1;
      const p = st.search(h.cur, (c) => !st.fireCells.has(c) && (fire = st.adj(c, (q) => st.fireCells.has(q))) >= 0);
      if (!p) {
        v.leaving = true;
        return null;
      }
      return a.newJob([
        a.walk(p, tr('Visitando a vila', 'Visiting the village')),
        a.act({
          anim: 'sit', dur: 25, face: fire, status: tr('Contando histórias na fogueira', 'Telling stories by the fire'),
          done: (h) => {
            v.gift = true;
            giveGift(h);
            if (v.stays && st.aliveCount() < st.popCap()) hooks.settle(h);
            else v.leaving = true;
          },
        }),
      ]);
    }
    return a.leisureJob(h);
  }

  function giveGift(h: Human) {
    const villagers = st.humans.filter((o) => o.alive && !o.visitor && !o.gone);
    if (!villagers.length) return;
    const to = villagers.reduce((m, o) => (o.hunger < m.hunger ? o : m));
    const g = GIFTS[Math.floor(Math.random() * GIFTS.length)];
    const amount = Math.min(g.amount, BAG_MAX[g.k] - to.inv[g.k]);
    if (amount <= 0) return;
    a.give(to, g.k, amount);
    ctx.event(tr(`${h.name} deu ${amount} de ${g.text} para ${to.name}.`, `${h.name} gave ${amount} ${g.en} to ${to.name}.`), 'good');
  }

  return { update, think };
}
