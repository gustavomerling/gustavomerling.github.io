// Decisão: o que o humano adulto faz agora. Necessidades primeiro, depois a progressão (fogo, vara, comida,
// machado), os filhos, as ordens do jogador, a casa (sua ou dividida), os móveis e as obras da vila; então o
// trabalho do seu ofício antes do trabalho dos outros; sem nada a fazer, estoca e descansa.
import { COST, type Profession } from '../config';
import type { Ctx } from '../ctx';
import type { Actions } from './actions';
import type { Animals } from './animals';
import type { Building } from './building';
import type { Family } from './family';
import type { Farm } from './farm';
import type { createHousehold } from './household';
import type { Pens } from './pens';
import type { State } from './state';
import type { StoreysSim } from './storeys';
import type { Terraform } from './terraform';
import type { Human, Job } from './types';
import type { createVillage } from './village';

export interface BrainDeps {
  a: Actions;
  b: Building;
  farm: Farm;
  pens: Pens;
  animals: Animals;
  terra: Terraform;
  village: ReturnType<typeof createVillage>;
  household: ReturnType<typeof createHousehold>;
  family: Family;
  storeys: StoreysSim;
}

export function createBrain(_ctx: Ctx, st: State, d: BrainDeps) {
  const { a, b, farm, pens, animals, terra, village, household, family, storeys } = d;

  /** O trabalho de cada ofício (o humano faz o seu antes dos outros). */
  const trades: Record<Profession, (h: Human) => Job | null> = {
    agricultor: (h) => farm.workJob(h),
    pastor: (h) => pens.fenceJob(h) ?? animals.workJob(h),
    lenhador: (h) => (h.inv.wood < 45 ? a.chopJob(h) : null),
    pedreiro: (h) => terra.levelJob(h) ?? (h.inv.stone < 15 ? (a.collectJob(h, 'stone', 2500) ?? a.mineJob(h)) : null),
    pescador: (h) => (h.inv.fish + h.inv.cooked < 4 ? a.fishJob(h, 4) : null) ?? (h.inv.fish > 0 && h.inv.cooked < 4 ? a.cookJob(h) : null),
  };
  /** Trabalho da vila que qualquer um faz quando sobra tempo. */
  const shared = [(h: Human) => farm.workJob(h), (h: Human) => pens.fenceJob(h), (h: Human) => animals.workJob(h)];

  return function think(h: Human): Job | null {
    // Necessidades.
    if (a.sleepy(h)) return a.sleepJob(h);
    if (h.hunger < 45) {
      const j = a.eatBest(h, h.hunger < 20) ?? a.cookJob(h) ?? farm.harvestJob(h) ?? a.fishJob(h, 1);
      if (j) return j;
    }
    // Progressão.
    if (h.fire < 0) {
      if (st.fireCells.size) h.fire = st.fireCells.values().next().value!; // usa a fogueira de outro
      else {
        const j = a.makeOrGet(h, COST.fire, () => a.fireJob(h));
        if (j) return j;
      }
    }
    const rod = a.needTool(h, 'rod');
    if (rod) return rod;
    if (a.foodCount(h) < 2) {
      const j = farm.harvestJob(h) ?? a.fishJob(h, 2);
      if (j) return j;
    }
    if (h.inv.fish > 0 && h.inv.cooked < 2) {
      const j = a.cookJob(h);
      if (j) return j;
    }
    const axe = a.needTool(h, 'axe');
    if (axe) return axe;
    // Filho com fome vem antes de tudo o mais.
    const feed = family.feedJob(h);
    if (feed) return feed;
    // Ordens do jogador vêm antes da casa.
    const orders = a.ordersJob(h) ?? terra.levelJob(h);
    if (orders) return orders;
    if (!h.house) household.tryJoin(h);
    const house = b.houseJob(h);
    if (house) return house;
    const H = h.house;
    if (H?.finished) {
      const furn = b.furnishJob(h);
      if (furn) return furn;
      if (!h.tools.pickaxe) {
        const j = a.makeOrGet(h, COST.pickaxe, () => a.craftJob('pickaxe'));
        if (j) return j;
      }
      if (H.furnished) {
        b.markDoorTorch(H);
        farm.markForHouse(H, h);
        village.roadFor(H, h);
        village.autoBridge(H, h);
        pens.autoPen(H, h);
        // Casa cheia (uma cama por morador): vira prédio, um andar de cada vez, até o limite.
        if (H.beds.length >= 2 && household.aliveResidents(H).length >= H.beds.length && !storeys.why(H)) storeys.order(H);
      }
    }
    // Ofício primeiro, depois o que a vila precisar.
    if (h.prof) {
      const j = trades[h.prof](h);
      if (j) return j;
    }
    for (const work of shared) {
      const j = work(h);
      if (j) return j;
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
