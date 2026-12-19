// Boneco de blocos do humano: partes, itens na mão direita e poses de cada ação.
import * as THREE from 'three';

export type HandItem = 'branch' | 'stone' | 'axe' | 'pickaxe' | 'rod' | 'fish' | 'cooked' | 'plank' | 'torch' | 'hoe' | 'shovel' | 'bucket' | 'veg' | 'egg';
export type Anim = 'idle' | 'walk' | 'gather' | 'chop' | 'mine' | 'fish' | 'build' | 'cook' | 'eat' | 'sit' | 'sleep';
const ANIMS: Anim[] = ['idle', 'walk', 'gather', 'chop', 'mine', 'fish', 'build', 'cook', 'eat', 'sit', 'sleep'];

export const HIP_Y = 0.7;
const LIMB_SWING = 0.7;
const SIT_DROP = 0.4;

export const SHIRTS = [0x2f6fb0, 0xb0432f, 0x3f9a4a, 0x8a4fb0, 0xc9a227, 0x2a9a9a, 0xd06a9a, 0x5a5a5a];

export interface HumanAssets {
  box: THREE.BoxGeometry;
  skin: THREE.MeshLambertMaterial;
  pants: THREE.MeshLambertMaterial;
  hair: THREE.MeshLambertMaterial;
  wood: THREE.MeshLambertMaterial;
  stone: THREE.MeshLambertMaterial;
  fish: THREE.MeshLambertMaterial;
  cooked: THREE.MeshLambertMaterial;
  veg: THREE.MeshLambertMaterial;
  egg: THREE.MeshLambertMaterial;
  bucket: THREE.MeshLambertMaterial;
  hat: THREE.MeshLambertMaterial;
  flame: THREE.MeshBasicMaterial;
  ring: THREE.MeshBasicMaterial;
  ringGeo: THREE.RingGeometry;
  rodGeo: THREE.CylinderGeometry;
  stickGeo: THREE.CylinderGeometry;
  flameGeo: THREE.ConeGeometry;
  fishGeo: THREE.SphereGeometry;
  shirts: Map<number, THREE.MeshLambertMaterial>;
  dispose(): void;
}

export function createHumanAssets(wood: THREE.MeshLambertMaterial, stone: THREE.MeshLambertMaterial): HumanAssets {
  const box = new THREE.BoxGeometry(1, 1, 1);
  const rodGeo = new THREE.CylinderGeometry(0.035, 0.035, 2.2, 5);
  rodGeo.translate(0, 1.1, 0);
  const stickGeo = new THREE.CylinderGeometry(1, 1, 1, 5);
  stickGeo.translate(0, 0.5, 0);
  const flameGeo = new THREE.ConeGeometry(0.1, 0.3, 6);
  const fishGeo = new THREE.SphereGeometry(1, 8, 6);
  const ringGeo = new THREE.RingGeometry(0.45, 0.6, 24);
  ringGeo.rotateX(-Math.PI / 2);
  const a: HumanAssets = {
    box,
    skin: new THREE.MeshLambertMaterial({ color: 0xf1c27d }),
    pants: new THREE.MeshLambertMaterial({ color: 0x3b3f4a }),
    hair: new THREE.MeshLambertMaterial({ color: 0x4a2e1a }),
    wood,
    stone,
    fish: new THREE.MeshLambertMaterial({ color: 0xf2862e }),
    cooked: new THREE.MeshLambertMaterial({ color: 0x9a5a2a }),
    veg: new THREE.MeshLambertMaterial({ color: 0xe8862a }),
    egg: new THREE.MeshLambertMaterial({ color: 0xf4eedc }),
    bucket: new THREE.MeshLambertMaterial({ color: 0x5f7f99 }),
    hat: new THREE.MeshLambertMaterial({ color: 0x5a3e22 }),
    flame: new THREE.MeshBasicMaterial({ color: 0xffa030 }),
    ring: new THREE.MeshBasicMaterial({ color: 0xffe066, transparent: true, opacity: 0.9, depthWrite: false }),
    ringGeo,
    rodGeo,
    stickGeo,
    flameGeo,
    fishGeo,
    shirts: new Map(),
    dispose() {
      for (const g of [box, rodGeo, stickGeo, flameGeo, fishGeo, ringGeo]) g.dispose();
      for (const m of [a.skin, a.pants, a.hair, a.fish, a.cooked, a.veg, a.egg, a.bucket, a.hat, a.flame, a.ring, ...a.shirts.values()]) m.dispose();
    },
  };
  return a;
}

export interface HumanModel {
  group: THREE.Group;
  torso: THREE.Group;
  legs: THREE.Group[];
  arms: THREE.Group[];
  hand: Record<HandItem, THREE.Object3D>;
  /** Anel de seleção no chão. */
  ring: THREE.Mesh;
  /** Peso suavizado de cada pose. */
  w: Record<Anim, number>;
  phase: number;
}

/** hat: visitante (chapéu de aba larga). */
export function createHumanModel(a: HumanAssets, shirtColor: number, hat = false): HumanModel {
  let shirt = a.shirts.get(shirtColor);
  if (!shirt) {
    shirt = new THREE.MeshLambertMaterial({ color: shirtColor });
    a.shirts.set(shirtColor, shirt);
  }
  const group = new THREE.Group();
  group.rotation.order = 'YXZ'; // vira (y) e depois deita (x) no próprio eixo
  const torso = new THREE.Group();
  torso.position.y = HIP_Y;
  group.add(torso);
  const OVER = 0.12;
  const part = (mat: THREE.Material, x: number, y: number, s: [number, number, number]) => {
    const m = new THREE.Mesh(a.box, mat);
    m.position.set(x, y, 0);
    m.scale.set(...s);
    m.castShadow = true;
    m.receiveShadow = true;
    return m;
  };
  const legs: THREE.Group[] = [];
  for (const x of [-0.15, 0.15]) {
    const pivot = new THREE.Group();
    pivot.position.set(x, HIP_Y, 0);
    pivot.add(part(a.pants, 0, -0.35 + OVER / 2, [0.26, 0.7 + OVER, 0.26]));
    group.add(pivot);
    legs.push(pivot);
  }
  torso.add(part(shirt, 0, 1.05 - HIP_Y, [0.5, 0.7, 0.3]));
  torso.add(part(a.skin, 0, 1.59 - HIP_Y, [0.38, 0.38, 0.38]));
  torso.add(part(a.hair, 0, 1.8 - HIP_Y, [0.4, 0.08, 0.4]));
  if (hat) {
    torso.add(part(a.hat, 0, 1.84 - HIP_Y, [0.7, 0.05, 0.7]));
    torso.add(part(a.hat, 0, 1.93 - HIP_Y, [0.4, 0.16, 0.4]));
  }
  const arms: THREE.Group[] = [];
  for (const x of [-0.35, 0.35]) {
    const pivot = new THREE.Group();
    pivot.position.set(x, 1.35 - HIP_Y, 0);
    pivot.add(part(shirt, 0, -0.325 + OVER / 2, [0.2, 0.65 + OVER, 0.2]));
    torso.add(pivot);
    arms.push(pivot);
  }
  // Itens na mão direita (arms[0]); só um visível por vez.
  const mount = (o: THREE.Object3D, tilt = 0) => {
    o.position.set(0, -0.68, 0);
    o.rotation.x = tilt;
    o.visible = false;
    o.traverse((c) => (c.castShadow = true));
    arms[0].add(o);
    return o;
  };
  const mesh = (geo: THREE.BufferGeometry, mat: THREE.Material, s: [number, number, number], y = 0) => {
    const m = new THREE.Mesh(geo, mat);
    m.scale.set(...s);
    m.position.y = y;
    return m;
  };
  const tool = (headMat: THREE.Material, headScale: [number, number, number]) => {
    const g = new THREE.Group();
    g.add(mesh(a.stickGeo, a.wood, [0.03, 0.7, 0.03]));
    g.add(mesh(a.box, headMat, headScale, 0.68));
    return g;
  };
  const torch = new THREE.Group();
  torch.add(mesh(a.stickGeo, a.wood, [0.035, 0.5, 0.035]));
  torch.add(mesh(a.flameGeo, a.flame, [1, 1, 1], 0.62));
  const hand: Record<HandItem, THREE.Object3D> = {
    branch: mount(mesh(a.stickGeo, a.wood, [0.05, 0.5, 0.05], -0.25), Math.PI / 2),
    stone: mount(mesh(a.box, a.stone, [0.14, 0.1, 0.12])),
    axe: mount(tool(a.stone, [0.14, 0.12, 0.05]), 1.2),
    pickaxe: mount(tool(a.stone, [0.42, 0.06, 0.06]), 1.2),
    rod: mount(new THREE.Mesh(a.rodGeo, a.wood), 1.2),
    fish: mount(mesh(a.fishGeo, a.fish, [0.16, 0.06, 0.07])),
    cooked: mount(mesh(a.fishGeo, a.cooked, [0.16, 0.06, 0.07])),
    plank: mount(mesh(a.box, a.wood, [0.12, 0.06, 0.45])),
    torch: mount(torch, 1.0),
    hoe: mount(tool(a.stone, [0.05, 0.05, 0.22]), 1.2),
    shovel: mount(tool(a.stone, [0.2, 0.25, 0.03]), 1.2),
    bucket: mount(mesh(a.box, a.bucket, [0.22, 0.2, 0.22], -0.1)),
    veg: mount(mesh(a.fishGeo, a.veg, [0.08, 0.13, 0.08])),
    egg: mount(mesh(a.fishGeo, a.egg, [0.06, 0.08, 0.06])),
  };
  const ring = new THREE.Mesh(a.ringGeo, a.ring);
  ring.position.y = 0.03;
  ring.visible = false;
  ring.renderOrder = 2;
  group.add(ring);
  const w = Object.fromEntries(ANIMS.map((k) => [k, 0])) as Record<Anim, number>;
  w.idle = 1;
  return { group, torso, legs, arms, hand, ring, w, phase: 0 };
}

/** Mostra só o item `item` na mão (ou nenhum). */
export function holdItem(m: HumanModel, item: HandItem | null) {
  for (const k in m.hand) m.hand[k as HandItem].visible = k === item;
}

/**
 * Aplica a pose. `anim` = ação atual (os pesos das outras descem suaves), `t` = tempo corrido da ação,
 * `walkRate` = passos por segundo. Devolve o deslocamento vertical do corpo (sentar abaixa, deitar sobe).
 */
export function poseHuman(m: HumanModel, anim: Anim, dt: number, t: number, walkRate: number, lieLift: number): number {
  const k = Math.min(1, dt * 8);
  for (const a of ANIMS) m.w[a] += ((a === anim ? 1 : 0) - m.w[a]) * k;
  const w = m.w;
  m.phase += dt * walkRate * 4;
  const s = Math.sin(m.phase) * LIMB_SWING * w.walk;
  const sitLeg = Math.PI / 2 * w.sit + 0.9 * w.cook;
  m.legs[0].rotation.x = s - sitLeg;
  m.legs[1].rotation.x = -s - sitLeg;
  m.torso.rotation.x = 1.4 * w.gather + 0.3 * w.chop + 0.5 * w.mine + 0.6 * w.build + 0.35 * w.cook;
  const chopSwing = -1.1 + 0.9 * Math.sin(t * 9);
  const mineSwing = -2.0 + 1.3 * Math.max(0, Math.sin(t * 6));
  const hammer = -1.2 + 0.6 * Math.sin(t * 14);
  const eatArm = -2.5 + 0.15 * Math.sin(t * 10);
  m.arms[0].rotation.x =
    -s - 1.65 * w.gather + chopSwing * w.chop + mineSwing * w.mine - 1.3 * w.fish + hammer * w.build - 1.1 * w.cook + eatArm * w.eat - 0.2 * w.sit;
  m.arms[1].rotation.x = s - 1.4 * w.gather + 1.65 * w.gather + mineSwing * w.mine - 0.4 * w.cook - 0.2 * w.sit;
  // Deitado: o corpo gira no eixo x do grupo (pés na origem, cabeça para -z local).
  m.group.rotation.x = -Math.PI / 2 * w.sleep;
  return -SIT_DROP * w.sit - 0.3 * w.cook + w.sleep * (0.16 + lieLift);
}
