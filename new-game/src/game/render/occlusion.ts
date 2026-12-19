// Transparência: árvores, paredes e telhados que estão entre a câmera e um humano ficam pontilhados (dither).
// Humano dentro de casa: o telhado some. Também abre a porta quando alguém chega perto.
import { WALL_ROWS } from '../config';
import type { House, Human } from '../sim/types';
import type { Ctx } from '../ctx';
import type { Screen, ScreenBox } from './camera';
import type { createBuildings } from './buildings';
import type { createTrees } from './trees';

const TREE_FADE = 0.3;
const WALL_FADE = 0.2;
const ROOF_FADE = 0.25;

export function createOcclusion(
  ctx: Ctx,
  screen: Screen,
  humans: Human[],
  trees: ReturnType<typeof createTrees>,
  buildings: ReturnType<typeof createBuildings>,
) {
  const boxes: ScreenBox[] = [];
  const cut = new Map<House, number>();
  /** O objeto está na frente (mais perto da câmera) de algum humano e cobre ele na tela. */
  const covers = (b: ScreenBox, margin: number) => {
    for (const hb of boxes) if (b.d > hb.d + margin && screen.overlaps(b, hb)) return true;
    return false;
  };
  const approach = (cur: number, target: number, k: number) => (Math.abs(cur - target) < 0.01 ? target : cur + (target - cur) * k);

  return function update(dt: number, choppedAt: Map<number, number>) {
    boxes.length = 0;
    for (const h of humans) {
      const p = h.m.group.position;
      const cx = screen.sx(p.x, 0, p.z);
      boxes.push({ x0: cx - 0.4, x1: cx + 0.4, y0: screen.sy(p.x, p.y, p.z), y1: screen.sy(p.x, p.y + 1.8, p.z), d: screen.sd(p.x, p.z) });
    }
    const k = Math.min(1, dt * 8);
    for (const o of trees.occ) {
      const target = boxes.length && !choppedAt.has(o.cell) && covers(o.box, 0.3) ? TREE_FADE : 1;
      if (o.fade !== target) trees.setFade(o, approach(o.fade, target, k));
    }
    // Andar mais baixo com alguém dentro, por casa (-1 = ninguém): tudo acima dele some (corte do prédio).
    cut.clear();
    for (const v of buildings.houseVisuals) {
      let lv = -1;
      for (const h of humans) {
        if (!h.alive || !v.house.floor.has(h.cur)) continue;
        const l = Math.max(0, Math.floor((h.m.group.position.y - v.house.base + 0.3) / WALL_ROWS));
        if (lv < 0 || l < lv) lv = l;
      }
      cut.set(v.house, lv);
    }
    for (const o of buildings.wallOcc) {
      const lv = cut.get(o.house) ?? -1;
      const above = lv >= 0 && o.row >= (lv + 1) * WALL_ROWS;
      const target = above ? 0 : boxes.length && covers(o.box, 0.6) ? WALL_FADE : 1;
      if (o.fade !== target) buildings.setWallFade(o, approach(o.fade, target, k));
    }
    for (const v of buildings.houseVisuals) {
      const lv = cut.get(v.house) ?? -1;
      const inside = lv >= 0;
      for (const r of v.roofs) {
        const target = inside ? 0 : covers(r.box, 0.5) ? ROOF_FADE : 1;
        r.fade.value = approach(r.fade.value, target, k);
        r.mesh.visible = r.fade.value > 0.02;
      }
      for (const u of v.upper) u.obj.visible = !inside || u.level <= lv;
      if (v.doorPivot) {
        const dx = ctx.cellX(v.house.doorCell);
        const dz = ctx.cellZ(v.house.doorCell);
        const near = humans.some((h) => h.alive && Math.hypot(h.m.group.position.x - dx, h.m.group.position.z - dz) < 1.3);
        v.doorOpen = approach(v.doorOpen, near ? 1 : 0, k);
        v.doorPivot.rotation.y = -1.5 * v.doorOpen;
      }
    }
  };
}
