// Galinhas: soltas pelo mapa, andam à toa. Um humano pega uma no colo e leva para um cercado com lugar:
// ali ela fica domesticada e bota ovos, que os humanos recolhem para comer.
import { BAG_MAX, EGG_MAX, EGG_TIME, PEN_CAP, WILD_CHICKENS } from '../config';
import type { Ctx } from '../ctx';
import { tr } from '../../i18n';
import type { Actions } from './actions';
import type { State } from './state';
import type { Animal, Human, Job, Pen } from './types';

export type Animals = ReturnType<typeof createAnimals>;

const STEP_SPEED = 1.6;

export function createAnimals(ctx: Ctx, st: State, a: Actions) {
  const { cols, n, N } = ctx;
  let nextId = 1;

  const wildOk = (c: number) => !st.blocked(c) && cols[c].ground !== 'water' && !st.penCells[c] && !st.houseCells[c] && !st.fireCells.has(c);
  const cheb = (p: number, q: number) => Math.max(Math.abs((p % n) - (q % n)), Math.abs(((p / n) | 0) - ((q / n) | 0)));

  function spawnWild(count: number) {
    for (let tries = 0; tries < 400 && count > 0; tries++) {
      const c = Math.floor(Math.random() * N);
      if (cols[c].ground !== 'grass' || !wildOk(c)) continue;
      st.animals.push({ id: nextId++, cell: c, next: -1, prog: 0, yaw: Math.random() * 6.28, state: 'wild', pen: null, carrier: null, moveT: Math.random() * 4, layT: EGG_TIME });
      count--;
    }
  }
  spawnWild(WILD_CHICKENS);

  function update(dt: number) {
    for (const an of st.animals) {
      if (an.state === 'carried') {
        const c = an.carrier!;
        if (!c.alive || !st.reserved.has(`animal:${an.id}`)) {
          // Largou (anoiteceu, tarefa cancelada): volta a ser solta.
          an.state = 'wild';
          an.cell = c.cur;
          an.carrier = null;
          an.next = -1;
        } else an.cell = c.cur;
        continue;
      }
      if (an.state === 'penned') {
        an.layT -= dt;
        if (an.layT <= 0) {
          an.layT = EGG_TIME * (0.8 + 0.4 * Math.random());
          an.pen!.eggs = Math.min(EGG_MAX, an.pen!.eggs + 1);
        }
      }
      if (an.next >= 0) {
        an.prog += STEP_SPEED * dt;
        if (an.prog >= 1) {
          an.cell = an.next;
          an.next = -1;
          an.prog = 0;
        }
        continue;
      }
      if (an.state === 'wild' && st.reserved.has(`animal:${an.id}`)) continue; // fica quieta para ser pega
      an.moveT -= dt;
      if (an.moveT > 0) continue;
      an.moveT = 1.5 + Math.random() * 5;
      const dirs: [number, number][] = [[1, 0], [-1, 0], [0, 1], [0, -1]];
      const [dx, dy] = dirs[Math.floor(Math.random() * 4)];
      const x = (an.cell % n) + dx;
      const y = ((an.cell / n) | 0) + dy;
      if (x < 0 || y < 0 || x >= n || y >= n) continue;
      const c = y * n + x;
      const ok = an.state === 'penned' ? an.pen!.interior.has(c) : wildOk(c);
      if (!ok) continue;
      an.next = c;
      an.prog = 0;
      an.yaw = Math.atan2(dx, dy);
    }
  }

  /** Amanhecer: repõe galinhas soltas se estiverem acabando. */
  function dawn() {
    const wild = st.animals.filter((an) => an.state === 'wild').length;
    if (wild < 4) spawnWild(3);
  }

  const penWithRoom = (): Pen | null =>
    st.pens.find((p) => p.finished && p.animals < PEN_CAP && !st.reserved.has(`tame:${p.id}`)) ?? null;

  /** Pega uma galinha solta e leva para o cercado. */
  function tameJob(h: Human): Job | null {
    const pen = penWithRoom();
    if (!pen) return null;
    const at = new Map<number, Animal>();
    for (const an of st.animals) if (an.state === 'wild' && an.next < 0 && !st.reserved.has(`animal:${an.id}`)) at.set(an.cell, an);
    if (!at.size) return null;
    let found = undefined as Animal | undefined;
    const p = st.search(h.cur, (c) => {
      const q = at.has(c) ? c : st.adj(c, (q) => at.has(q));
      if (q < 0) return false;
      found = at.get(q);
      return true;
    }, 6000);
    if (!p || !found) return null;
    const an = found;
    const release = () =>
      a.act({
        anim: 'gather', dur: 0.8, status: tr('Soltando a galinha no cercado', 'Releasing the chicken into the pen'), trade: 'pastor',
        done: (h) => {
          an.state = 'penned';
          an.pen = pen;
          an.carrier = null;
          an.cell = h.cur;
          an.layT = EGG_TIME * Math.random();
          pen.animals++;
          if (!st.stats.tamed++) ctx.event(tr(`${h.name} domesticou a primeira galinha.`, `${h.name} tamed the first chicken.`), 'good');
        },
      });
    return a.newJob(
      [
        a.walk(p, tr('Indo pegar uma galinha', 'Going to catch a chicken')),
        a.act({
          anim: 'gather', dur: 1.2, face: an.cell, status: tr('Pegando a galinha', 'Catching the chicken'), trade: 'pastor',
          start: (h) => {
            if (an.state !== 'wild' || cheb(an.cell, h.cur) > 1) return false;
            an.next = -1;
          },
          done: (h) => {
            const back = st.search(h.cur, (c) => pen.interior.has(c), 8000);
            if (!back) return false;
            an.state = 'carried';
            an.carrier = h;
            h.job!.steps.unshift(a.walk(back, tr('Levando a galinha ao cercado', 'Taking the chicken to the pen')), release());
          },
        }),
      ],
      [`animal:${an.id}`, `tame:${pen.id}`],
    );
  }

  /** Recolhe os ovos de um cercado. */
  function eggJob(h: Human): Job | null {
    if (h.inv.egg >= BAG_MAX.egg) return null;
    const pen = st.pens.find((p) => p.eggs >= 2 && !st.reserved.has(`eggs:${p.id}`));
    if (!pen) return null;
    const p = st.search(h.cur, (c) => pen.interior.has(c), 8000);
    if (!p) return null;
    return a.newJob(
      [
        a.walk(p, tr('Indo recolher ovos', 'Going to collect eggs')),
        a.act({
          anim: 'gather', dur: 1.2, hold: 'egg', status: tr('Recolhendo ovos', 'Collecting eggs'), trade: 'pastor',
          done: (h) => {
            const take = Math.min(pen.eggs, BAG_MAX.egg - h.inv.egg);
            pen.eggs -= take;
            a.give(h, 'egg', take);
            if (!st.stats.eggs && take) ctx.event(tr(`${h.name} recolheu os primeiros ovos.`, `${h.name} collected the first eggs.`), 'good');
            st.stats.eggs += take;
          },
        }),
      ],
      [`eggs:${pen.id}`],
    );
  }

  return { update, dawn, workJob: (h: Human) => tameJob(h) ?? eggJob(h) };
}
