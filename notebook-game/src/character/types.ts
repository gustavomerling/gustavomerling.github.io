// Character system types: skeleton (bones + colliders), look, skin parts and poses.

export type Vec3 = [number, number, number];

export type BoneId =
  | 'hips' | 'spine' | 'chest' | 'neck' | 'head'
  | 'upperArmL' | 'forearmL' | 'handL'
  | 'upperArmR' | 'forearmR' | 'handR'
  | 'thighL' | 'shinL' | 'footL'
  | 'thighR' | 'shinR' | 'footR';

/** Collision shape of a bone, in the bone's local space (origin = joint). */
export type Collider =
  | { kind: 'capsule'; axis: 'up' | 'down'; length: number; radius: number }
  | { kind: 'box'; center: Vec3; size: Vec3 }
  | { kind: 'sphere'; center: Vec3; radius: number };

export type BoneDef = {
  id: BoneId;
  parent: BoneId | null;
  /** Joint position relative to the parent joint (root: relative to the feet). */
  offset: Vec3;
  collider: Collider;
};

/** Body measurements: every model shares the same bones, only these change. */
export type Proportions = {
  height: number; // m, top of the head
  shoulder: number; // half width of the chest (arms hang just outside it)
  hip: number; // half distance between hip joints
  girth: number; // thickness multiplier of torso and limbs
};

export type HairStyle = 'short' | 'long' | 'bun' | 'bald' | 'cap';

export type Look = {
  skin: string;
  top: string;
  bottom: string;
  shoe: string;
  hair: string;
  sleeves: 'long' | 'short';
  legs: 'long' | 'shorts';
  hairStyle: HairStyle;
  /** Accent (cap, collar). */
  accent?: string;
};

/** Visual mesh hung on a bone. */
export type PartSpec = {
  color: string;
  roughness?: number;
  rot?: Vec3;
} & (
  | { shape: 'capsule'; center: Vec3; radius: number; length: number }
  | { shape: 'sphere'; center: Vec3; radius: number; scale?: Vec3; thetaLength?: number }
  | { shape: 'box'; center: Vec3; size: Vec3; radius?: number }
  | { shape: 'cylinder'; center: Vec3; radius: number; length: number }
);

export type CharacterDef = {
  id: string;
  label: string;
  body: Proportions;
  look: Look;
};

/** Local Euler rotation per bone (rest = 0) and vertical offset of the hips. */
export type Pose = {
  bones: Partial<Record<BoneId, Vec3>>;
  rootY?: number;
};

export type ClipId = 'idle' | 'walk' | 'run' | 'sit' | 'hold' | 'wave' | 'interact';
