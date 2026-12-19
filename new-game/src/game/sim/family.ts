// Família: dois adultos que dividem uma casa com duas camas podem ter um filho ao amanhecer (bem alimentados,
// com lugar na vila). A criança brinca perto de casa, pede comida aos pais e vira adulto depois de dois dias.
import { BIRTH_GAP, GROW_UP, type Food } from '../config';
import type { Ctx } from '../ctx';
import { tr } from '../../i18n';
import type { Actions } from './actions';
import type { State } from './state';
import type { House, Human, Job } from './types';

export type Family = ReturnType<typeof createFamily>;

export function createFamily(
  ctx: Ctx,
  st: State,
  a: Actions,
  hooks: { bear(H: House, parents: Human[]): Human; grow(h: Human): void },
) {
  const { n } = ctx;
  const isChild = (h: Human) => h.bornAt >= 0;
  const cheb = (p: number, q: number) => Math.max(Math.abs((p % n) - (q % n)), Math.abs(((p / n) | 0) - ((q / n) | 0)));

  /** Amanhecer: casais com duas camas podem ter um filho. */
  function dawn() {
    for (const H of st.houses) {
      const adults = H.residents
        .map((id) => st.humans.find((h) => h.id === id))
        .filter((h): h is Human => !!h && h.alive && !isChild(h));
      if (adults.length < 2 || H.beds.length < 2 || H.expanding) continue;
      if (ctx.time.sim - H.lastBirth < BIRTH_GAP || st.aliveCount() >= st.popCap()) continue;
      if (adults.some((h) => h.hunger < 25 || h.health < 60) || Math.random() > 0.6) continue;
      H.lastBirth = ctx.time.sim;
      const kid = hooks.bear(H, adults);
      st.stats.births++;
      ctx.event(
        tr(`${adults[0].name} e ${adults[1].name} tiveram um filho: ${kid.name}!`, `${adults[0].name} and ${adults[1].name} had a child: ${kid.name}!`),
        'good',
      );
    }
  }

  /** Crianças que já cresceram viram adultas. */
  function update() {
    for (const h of st.humans) if (h.alive && isChild(h) && ctx.time.sim - h.bornAt >= GROW_UP) hooks.grow(h);
  }

  /** O que a criança faz: dormir, comer o que tem, esperar comida dos pais ou brincar perto de casa. */
  function childThink(h: Human): Job | null {
    if (a.sleepy(h)) return a.sleepJob(h);
    if (h.hunger < 50) {
      const eat = a.eatBest(h, true);
      if (eat) return eat;
      return a.newJob([a.act({ anim: 'sit', dur: 4, status: tr('Com fome, esperando comida', 'Hungry, waiting for food') })]);
    }
    const home = h.house?.outsideCell ?? h.cur;
    let k = 0;
    const p = st.search(h.cur, (c) => c !== h.cur && cheb(c, home) <= 5 && ++k > 3 && Math.random() < 0.15, 300);
    const playing = tr('Brincando', 'Playing');
    if (!p) return a.newJob([a.act({ anim: 'idle', dur: 3, status: playing })]);
    return a.newJob([a.walk(p, playing), a.act({ anim: Math.random() < 0.5 ? 'sit' : 'idle', dur: 2 + Math.random() * 4, status: playing })]);
  }

  /** Pai ou mãe leva comida para o filho com fome. */
  function feedJob(h: Human): Job | null {
    const kid = st.humans.find(
      (c) => c.alive && isChild(c) && c.parents.includes(h.id) && c.hunger < 55 && a.foodCount(c) === 0 && !st.reserved.has(`feed:${c.id}`),
    );
    if (!kid) return null;
    const food = (['cooked', 'veg', 'egg', 'fish'] as Food[]).find((k) => h.inv[k] > 0);
    if (!food) return null;
    const p = st.search(h.cur, (c) => cheb(c, kid.cur) <= 1, 5000);
    if (!p) return null;
    return a.newJob(
      [
        a.walk(p, tr(`Levando comida para ${kid.name}`, `Taking food to ${kid.name}`)),
        a.act({
          anim: 'gather', dur: 1, hold: food, face: kid.cur, status: tr(`Dando comida para ${kid.name}`, `Feeding ${kid.name}`),
          start: (h) => (kid.alive && cheb(h.cur, kid.cur) <= 2 && h.inv[food] > 0 ? undefined : false),
          done: (h) => {
            const give = Math.min(2, h.inv[food]);
            h.inv[food] -= give;
            a.give(kid, food, give);
          },
        }),
      ],
      [`feed:${kid.id}`],
    );
  }

  return { dawn, update, childThink, feedJob, isChild };
}
