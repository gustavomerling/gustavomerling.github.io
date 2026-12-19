// Visual das casas: paredes e janelas (InstancedMesh com fade), porta que abre, telhado de quatro águas
// por sala e móveis (cama, mesa, cadeira, baú).
import * as THREE from 'three';
import { levelY, ROOF_COLOR, SLAB_T, WALL_COLOR, WALL_ROWS, WINDOW_COLOR } from '../config';
import type { Ctx } from '../ctx';
import { addFadeAttribute, fadeInstancedMaterial, fadeMeshMaterial } from '../fade';
import type { FurnitureSpot } from '../house';
import { idx, LAND_H } from '../world';
import type { House } from '../sim/types';
import type { Screen, ScreenBox } from './camera';

const WALL_CAP = 6000;
const WINDOW_CAP = 1500;
/** Opacidade do vidro das janelas. */
const WINDOW_OPACITY = 0.2;

export interface WallOcc {
  window: boolean;
  house: House;
  /** Fileira absoluta (andar = row / WALL_ROWS). */
  row: number;
  k: number;
  box: ScreenBox;
  fade: number;
}

export interface HouseVisual {
  house: House;
  doorPivot: THREE.Object3D | null;
  doorOpen: number;
  roofs: { mesh: THREE.Mesh; fade: { value: number }; box: ScreenBox; y: number; rh: number; cx: number; cz: number; w: number; d: number }[];
  /** Pisos, escadas e móveis dos andares de cima (somem quando alguém está num andar de baixo). */
  upper: { level: number; obj: THREE.Object3D }[];
}

export function createBuildings(ctx: Ctx, screen: Screen, boxGeo: THREE.BufferGeometry) {
  const { scene } = ctx;
  const m = new THREE.Matrix4();
  const wallGeo = new THREE.BoxGeometry(1, 1, 1);
  wallGeo.translate(0, 0.5, 0);
  const windowGeo = wallGeo.clone(); // geometria própria: cada InstancedMesh tem o seu atributo de fade
  // Vidro: quase transparente (opacidade WINDOW_OPACITY); de noite brilha pela luz de dentro.
  const windowMat = fadeInstancedMaterial({ color: WINDOW_COLOR, emissive: 0x000000, transparent: true, opacity: WINDOW_OPACITY, depthWrite: false });
  const walls = new THREE.InstancedMesh(wallGeo, fadeInstancedMaterial({ color: WALL_COLOR }), WALL_CAP);
  const windows = new THREE.InstancedMesh(windowGeo, windowMat, WINDOW_CAP);
  const wallFade = addFadeAttribute(walls, WALL_CAP);
  const windowFade = addFadeAttribute(windows, WINDOW_CAP);
  walls.count = 0;
  windows.count = 0;
  for (const mesh of [walls, windows]) {
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.frustumCulled = false;
    scene.add(mesh);
  }
  windows.castShadow = false; // vidro não faz sombra
  /** Caixa na tela de um telhado (base w×d em y, ponta em y + rh). */
  const roofBox = (cx: number, cz: number, w: number, d: number, y: number, rh: number): ScreenBox => {
    const xs: number[] = [];
    const ys: number[] = [screen.sy(cx, y + rh, cz)];
    for (const [ax, az] of [[-w / 2, -d / 2], [w / 2, -d / 2], [-w / 2, d / 2], [w / 2, d / 2]]) {
      xs.push(screen.sx(cx + ax, 0, cz + az));
      ys.push(screen.sy(cx + ax, y, cz + az));
    }
    return { x0: Math.min(...xs), x1: Math.max(...xs), y0: Math.min(...ys), y1: Math.max(...ys), d: screen.sd(cx, cz) };
  };
  const wallOcc: WallOcc[] = [];
  /** Instâncias de parede/janela de cada célula (para abrir passagem na ampliação). */
  const wallsAt = new Map<number, { mesh: THREE.InstancedMesh; k: number }[]>();
  const zero = new THREE.Matrix4().makeScale(0, 0, 0);
  const houseVisuals: HouseVisual[] = [];
  const visualOf = (H: House) => houseVisuals.find((v) => v.house === H)!;

  // Telhado de quatro águas: cone de 4 lados girado 45° = pirâmide de base quadrada 1×1.
  const roofGeo = new THREE.ConeGeometry(Math.SQRT1_2, 1, 4, 1);
  roofGeo.rotateY(Math.PI / 4);
  roofGeo.translate(0, 0.5, 0);
  const doorGeo = new THREE.BoxGeometry(0.9, WALL_ROWS * 0.95, 0.1);
  doorGeo.translate(0.45, WALL_ROWS * 0.475, 0);
  const doorMat = new THREE.MeshLambertMaterial({ color: 0x6b4423 });
  const furnWood = new THREE.MeshLambertMaterial({ color: 0x8a5a33 });
  const blanketMat = new THREE.MeshLambertMaterial({ color: 0xb84a4a });
  const pillowMat = new THREE.MeshLambertMaterial({ color: 0xf2efe6 });
  // Pontes: tábuas (3 por célula) na altura da margem, viradas no sentido em que a ponte atravessa.
  const PLANK_CAP = 3000;
  const planks = new THREE.InstancedMesh(boxGeo, furnWood, PLANK_CAP);
  planks.count = 0;
  planks.castShadow = true;
  planks.receiveShadow = true;
  planks.frustumCulled = false;
  scene.add(planks);

  return {
    wallOcc,
    houseVisuals,
    windowMat,
    setWallFade(o: WallOcc, f: number) {
      o.fade = f;
      const attr = o.window ? windowFade : wallFade;
      attr.setX(o.k, f);
      attr.needsUpdate = true;
    },
    /** `alongX` = a ponte atravessa no eixo x (tábuas no sentido z). */
    addBridge(cell: number, alongX: boolean) {
      const x = ctx.cellX(cell);
      const z = ctx.cellZ(cell);
      const put = (px: number, py: number, pz: number, sx: number, sy: number, sz: number) => {
        if (planks.count >= PLANK_CAP) return;
        m.makeScale(sx, sy, sz);
        m.setPosition(px, py, pz);
        planks.setMatrixAt(planks.count++, m);
      };
      for (let k = -1; k <= 1; k++) {
        const o = k * 0.33;
        put(alongX ? x + o : x, LAND_H - 0.12, alongX ? z : z + o, alongX ? 0.3 : 1, 0.12, alongX ? 1 : 0.3);
      }
      // Corrimão dos dois lados: poste no meio da célula e travessa no sentido da ponte.
      for (const s of [-0.47, 0.47]) {
        const px = alongX ? x : x + s;
        const pz = alongX ? z + s : z;
        put(px, LAND_H, pz, 0.08, 0.6, 0.08);
        put(px, LAND_H + 0.55, pz, alongX ? 1 : 0.07, 0.07, alongX ? 0.07 : 1);
      }
      planks.instanceMatrix.needsUpdate = true;
    },
    removeWall(cell: number) {
      for (const w of wallsAt.get(cell) ?? []) {
        w.mesh.setMatrixAt(w.k, zero);
        w.mesh.instanceMatrix.needsUpdate = true;
        const o = wallOcc.find((q) => q.k === w.k && q.window === (w.mesh === windows));
        if (o) o.box = { x0: 0, x1: 0, y0: 0, y1: 0, d: -1e9 }; // não entra mais na transparência
      }
      wallsAt.delete(cell);
    },
    addHouse(H: House) {
      houseVisuals.push({ house: H, doorPivot: null, doorOpen: 0, roofs: [], upper: [] });
    },
    addWall(H: House, cell: number, row: number, isWindow: boolean) {
      const mesh = isWindow ? windows : walls;
      const k = mesh.count;
      if (k >= (isWindow ? WINDOW_CAP : WALL_CAP)) return;
      const x = ctx.cellX(cell);
      const z = ctx.cellZ(cell);
      m.makeScale(0.98, 1, 0.98);
      m.setPosition(x, H.base + row, z);
      mesh.setMatrixAt(k, m);
      mesh.count = k + 1;
      wallsAt.set(cell, [...(wallsAt.get(cell) ?? []), { mesh, k }]);
      mesh.instanceMatrix.needsUpdate = true;
      wallOcc.push({ window: isWindow, house: H, row, k, box: screen.boxOf(x, z, H.base + row, H.base + row + 1, 0.75), fade: 1 });
    },
    addDoor(H: House) {
      const p = H.plan;
      const dx = p.inside.x - p.door.x;
      const dz = p.inside.y - p.door.y;
      const g = new THREE.Group();
      g.position.set(ctx.cellX(H.doorCell) - dx * 0.45, H.base, ctx.cellZ(H.doorCell) - dz * 0.45);
      g.rotation.y = Math.atan2(dx, dz);
      const pivot = new THREE.Group(); // dobradiça num lado do vão
      pivot.position.x = -0.45;
      const leaf = new THREE.Mesh(doorGeo, doorMat);
      leaf.castShadow = true;
      pivot.add(leaf);
      g.add(pivot);
      scene.add(g);
      visualOf(H).doorPivot = pivot;
    },
    addRoof(H: House, room: number) {
      const r = H.plan.rooms[room];
      // Cobre a sala e o anel de parede, com um beiral.
      const cx = ctx.cellX(idx(H.ox + r.x, H.oy + r.y)) + (r.w - 1) / 2;
      const cz = ctx.cellZ(idx(H.ox + r.x, H.oy + r.y)) + (r.h - 1) / 2;
      const w = r.w + 2.4;
      const d = r.h + 2.4;
      const rh = 1.1 + 0.15 * Math.min(r.w, r.h);
      const y = H.base + WALL_ROWS * (H.storeys?.levels ?? 1);
      const mat = fadeMeshMaterial({ color: ROOF_COLOR });
      const mesh = new THREE.Mesh(roofGeo, mat);
      mesh.scale.set(w, rh, d);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      scene.add(mesh);
      const roof = { mesh, fade: mat.userData.fade, box: roofBox(cx, cz, w, d, y, rh), y, rh, cx, cz, w, d };
      mesh.position.set(cx, y, cz);
      visualOf(H).roofs.push(roof);
    },
    raiseRoofs(H: House, levels: number) {
      for (const r of visualOf(H).roofs) {
        r.y = H.base + WALL_ROWS * levels;
        r.mesh.position.y = r.y;
        r.box = roofBox(r.cx, r.cz, r.w, r.d, r.y, r.rh);
      }
    },
    addSlab(H: House, level: number, cells: number[]) {
      const mesh = new THREE.InstancedMesh(boxGeo, furnWood, cells.length);
      const y = levelY(H.base, level);
      cells.forEach((c, k) => {
        m.makeScale(1, SLAB_T, 1);
        m.setPosition(ctx.cellX(c), y - SLAB_T, ctx.cellZ(c));
        mesh.setMatrixAt(k, m);
      });
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      scene.add(mesh);
      visualOf(H).upper.push({ level, obj: mesh });
    },
    addStair(H: House, cell: number, from: number, level: number) {
      // Degraus do andar `level` até o de cima, subindo para longe do patamar.
      const g = new THREE.Group();
      const y0 = levelY(H.base, level);
      const rise = levelY(H.base, level + 1) - y0;
      g.position.set(ctx.cellX(cell), y0, ctx.cellZ(cell));
      g.rotation.y = Math.atan2(ctx.cellX(cell) - ctx.cellX(from), ctx.cellZ(cell) - ctx.cellZ(from));
      const STEPS = 5;
      for (let k = 0; k < STEPS; k++) {
        const p = new THREE.Mesh(boxGeo, furnWood);
        const h = (rise * (k + 1)) / STEPS;
        p.scale.set(0.9, h, 1 / STEPS);
        p.position.set(0, 0, -0.5 + (k + 0.5) / STEPS);
        p.castShadow = true;
        p.receiveShadow = true;
        g.add(p);
      }
      scene.add(g);
      visualOf(H).upper.push({ level, obj: g });
    },
    addFurniture(H: House, f: FurnitureSpot, cells: number[], level = 0) {
      const g = new THREE.Group();
      g.position.set(
        cells.reduce((s, c) => s + ctx.cellX(c), 0) / cells.length,
        levelY(H.base, level),
        cells.reduce((s, c) => s + ctx.cellZ(c), 0) / cells.length,
      );
      if (level > 0) visualOf(H).upper.push({ level, obj: g });
      g.rotation.y = f.yaw; // +z local aponta para longe da parede (pé da cama, frente do baú)
      const part = (mat: THREE.Material, w: number, h: number, d: number, px: number, top: number, pz: number) => {
        const p = new THREE.Mesh(boxGeo, mat);
        p.scale.set(w, h, d);
        p.position.set(px, top - h, pz);
        p.castShadow = true;
        p.receiveShadow = true;
        g.add(p);
      };
      if (f.kind === 'bed') {
        part(furnWood, 0.9, 0.3, 1.9, 0, 0.3, 0);
        part(blanketMat, 0.86, 0.1, 1.2, 0, 0.36, 0.3);
        part(pillowMat, 0.6, 0.1, 0.35, 0, 0.36, -0.68);
        part(furnWood, 0.9, 0.55, 0.08, 0, 0.6, -0.92);
      } else if (f.kind === 'table') {
        part(furnWood, 0.85, 0.08, 0.85, 0, 0.78, 0);
        for (const [lx, lz] of [[-0.35, -0.35], [0.35, -0.35], [-0.35, 0.35], [0.35, 0.35]]) part(furnWood, 0.08, 0.7, 0.08, lx, 0.7, lz);
      } else if (f.kind === 'chair') {
        part(furnWood, 0.45, 0.06, 0.45, 0, 0.46, 0);
        for (const [lx, lz] of [[-0.18, -0.18], [0.18, -0.18], [-0.18, 0.18], [0.18, 0.18]]) part(furnWood, 0.06, 0.4, 0.06, lx, 0.4, lz);
        part(furnWood, 0.45, 0.5, 0.06, 0, 0.96, -0.2);
      } else {
        part(doorMat, 0.75, 0.45, 0.5, 0, 0.45, 0);
        part(furnWood, 0.78, 0.08, 0.53, 0, 0.5, 0);
      }
      scene.add(g);
    },
  };
}
