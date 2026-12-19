// Modos de ver as casas: completa (paredes e telhado) ou casa de boneca (sem telhado e sem as paredes
// viradas para a câmera, que mudam quando a câmera gira). Também abre a porta quando alguém chega perto.
import type { HouseViewMode } from '../config';
import type { Ctx } from '../ctx';
import type { Human } from '../sim/types';
import type { createBuildings } from './buildings';
import type { Screen } from './camera';

export function createHouseView(ctx: Ctx, screen: Screen, humans: Human[], buildings: ReturnType<typeof createBuildings>) {
  const { n } = ctx;
  let mode: HouseViewMode = 'full';
  let key = '';
  const approach = (cur: number, target: number, k: number) => (Math.abs(cur - target) < 0.01 ? target : cur + (target - cur) * k);

  /** A célula está na borda da casa virada para a câmera: chão atrás dela, nenhum chão na frente. */
  const isFront = (floor: Set<number>, c: number) => {
    const x = c % n;
    const y = (c / n) | 0;
    const fx = screen.facing.x;
    const fz = screen.facing.z;
    const has = (cx: number, cy: number) => cx >= 0 && cy >= 0 && cx < n && cy < n && floor.has(cy * n + cx);
    if (has(x + fx, y) || has(x, y + fz)) return false;
    return has(x - fx, y) || has(x, y - fz) || has(x - fx, y - fz);
  };

  /** Telhados e portas a cada quadro (são poucos); paredes só quando o modo, o ângulo ou as casas mudam. */
  function apply() {
    const doll = mode === 'doll';
    let floors = 0;
    for (const v of buildings.houseVisuals) {
      floors += v.house.floor.size;
      for (const r of v.roofs) r.visible = !doll;
      if (v.doorPivot) v.doorPivot.visible = !(doll && isFront(v.house.floor, v.house.doorCell));
    }
    const k = `${mode}|${screen.facing.x}|${screen.facing.z}|${buildings.wallOcc.length}|${floors}`;
    if (k === key) return;
    key = k;
    for (const o of buildings.wallOcc) buildings.setWallHidden(o, doll && isFront(o.house.floor, o.cell));
  }

  return {
    get mode() {
      return mode;
    },
    setMode(m: HouseViewMode) {
      mode = m;
    },
    update(dt: number) {
      apply();
      const k = Math.min(1, dt * 8);
      for (const v of buildings.houseVisuals) {
        if (!v.doorPivot) continue;
        const dx = ctx.cellX(v.house.doorCell);
        const dz = ctx.cellZ(v.house.doorCell);
        const near = humans.some((h) => h.alive && Math.hypot(h.m.group.position.x - dx, h.m.group.position.z - dz) < 1.3);
        v.doorOpen = approach(v.doorOpen, near ? 1 : 0, k);
        v.doorPivot.rotation.y = -1.5 * v.doorOpen;
      }
    },
  };
}
