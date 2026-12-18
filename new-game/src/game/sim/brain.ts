// Decisão: o que o humano faz agora. Necessidades primeiro, depois a progressão (fogo, vara, comida,
// machado), as ordens do jogador, a casa, os móveis e a picareta; sem nada a fazer, estoca e descansa.
import { COST } from '../config';
import type { Ctx } from '../ctx';
import type { Actions } from './actions';
import type { Building } from './building';
import type { State } from './state';
import type { Human, Job } from './types';

export function createBrain(ctx: Ctx, st: State, a: Actions, b: Building) {
  return function think(h: Human): Job | null {
    // Necessidades.
    if (ctx.isNight() || h.energy < 8) return a.sleepJob(h);
    if (h.hunger < 45) {
      if (h.inv.cooked > 0) return a.eatJob('cooked');
      const cook = a.cookJob(h);
      if (cook) return cook;
      if (h.hunger < 20 && h.inv.fish > 0) return a.eatJob('fish');
      const f = a.fishJob(h, 1);
      if (f) return f;
    }
    // Progressão.
    if (h.fire < 0) {
      if (st.fireCells.size) h.fire = st.fireCells.values().next().value!; // usa a fogueira de outro
      else {
        const j = a.makeOrGet(h, COST.fire, () => a.fireJob(h));
        if (j) return j;
      }
    }
    if (!h.tools.rod) {
      const j = a.makeOrGet(h, COST.rod, () => a.craftJob('rod'));
      if (j) return j;
    }
    if (h.inv.fish + h.inv.cooked < 2) {
      const j = a.fishJob(h, 2);
      if (j) return j;
    }
    if (h.inv.fish > 0 && h.inv.cooked < 2) {
      const j = a.cookJob(h);
      if (j) return j;
    }
    if (!h.tools.axe) {
      const j = a.makeOrGet(h, COST.axe, () => a.craftJob('axe'));
      if (j) return j;
    }
    // Ordens do jogador vêm antes da casa.
    const orders = a.ordersJob(h);
    if (orders) return orders;
    const house = b.houseJob(h);
    if (house) return house;
    if (h.house?.finished) {
      const furn = b.furnishJob(h);
      if (furn) return furn;
      if (!h.tools.pickaxe) {
        const j = a.makeOrGet(h, COST.pickaxe, () => a.craftJob('pickaxe'));
        if (j) return j;
      }
      if (h.house.furnished) b.markDoorTorch(h.house);
    }
    // Estoque para as próximas ordens.
    if (h.inv.branch < 4) {
      const j = a.collectJob(h, 'branch', 2500);
      if (j) return j;
    }
    if (h.inv.stone < 6) {
      const j = a.collectJob(h, 'stone', 2500) ?? a.mineJob(h);
      if (j) return j;
    }
    if (h.inv.wood < 15) {
      const j = a.chopJob(h);
      if (j) return j;
    }
    return a.leisureJob(h);
  };
}
