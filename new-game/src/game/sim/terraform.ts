// Nivelar terreno (ordem do jogador): cada célula marcada vai, um bloco por pazada, até a altura alvo.
// Baixar só precisa da pá; subir gasta 2 pedras de aterro por bloco.
import { COST } from '../config';
import type { Ctx } from '../ctx';
import { tr } from '../../i18n';
import { LAND_H } from '../world';
import type { Actions } from './actions';
import type { State } from './state';
import type { Human, Job, View } from './types';

export type Terraform = ReturnType<typeof createTerraform>;

/** Até onde dá para aterrar. */
export const LEVEL_MAX_H = LAND_H + 4;

export function createTerraform(ctx: Ctx, st: State, view: View, a: Actions) {
  const { cols } = ctx;

  /** Marca (ou desmarca, se já está na altura) uma célula para ficar na altura `target`. */
  function mark(c: number, target: number): boolean {
    if (!st.levelOk(c) && !st.levelMarks.has(c)) return false;
    if (cols[c].h === target || target < LAND_H || target > LEVEL_MAX_H) return false;
    st.levelMarks.set(c, target);
    a.marks();
    return true;
  }

  function levelJob(h: Human): Job | null {
    if (!st.levelMarks.size) return null;
    if (!h.tools.shovel) return a.needTool(h, 'shovel');
    const canRaise = a.has(h, COST.raise);
    const pred = (c: number) => {
      const t = st.levelMarks.get(c);
      return t !== undefined && !st.reserved.has(`level:${c}`) && (cols[c].h > t || canRaise);
    };
    let target = -1;
    const p = st.search(h.cur, (c) => (target = st.adj(c, pred)) >= 0, 8000);
    if (!p) {
      // Só sobrou aterro e falta pedra.
      const needStone = [...st.levelMarks].some(([c, t]) => cols[c].h < t);
      return needStone && !canRaise ? a.acquire(h, 'stone') : null;
    }
    const c = target;
    const down = cols[c].h > st.levelMarks.get(c)!;
    return a.newJob(
      [
        a.walk(p, tr('Indo nivelar o terreno', 'Going to level the ground')),
        a.act({
          anim: 'mine', dur: 1.5, hold: 'shovel', face: c, status: down ? tr('Cavando para nivelar', 'Digging to level') : tr('Aterrando para nivelar', 'Filling in to level'), trade: 'pedreiro',
          start: (h) => {
            const t = st.levelMarks.get(c);
            if (t === undefined || st.humanOn(c, h) || st.solidTree(c)) return false;
            if (cols[c].h < t && !a.has(h, COST.raise)) return false;
          },
          done: (h) => {
            const t = st.levelMarks.get(c);
            if (t === undefined) return;
            const col = cols[c];
            if (col.h > t) col.h -= 1;
            else if (col.h < t) {
              a.pay(h, COST.raise);
              col.h += 1;
            }
            const kind = st.itemAt(c);
            if (kind) {
              st.gone.add(c);
              view.hideItem(c);
              a.give(h, kind, 1);
            }
            view.refreshColumn(c);
            if (!st.stats.leveled++) ctx.event(tr(`${h.name} começou a nivelar o terreno.`, `${h.name} started leveling the ground.`), 'good');
            if (col.h === t) {
              st.levelMarks.delete(c);
              a.marks();
            }
          },
        }),
      ],
      [`level:${c}`],
    );
  }

  return { mark, levelJob };
}
