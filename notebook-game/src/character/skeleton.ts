import type { BoneDef, BoneId, Proportions } from './types';

export const BONE_IDS: BoneId[] = [
  'hips', 'spine', 'chest', 'neck', 'head',
  'upperArmL', 'forearmL', 'handL', 'upperArmR', 'forearmR', 'handR',
  'thighL', 'shinL', 'footL', 'thighR', 'shinR', 'footR',
];

/** Segment lengths of a body; skin and skeleton read from here. */
export function segments(p: Proportions) {
  const s = p.height / 1.75;
  return {
    s,
    hipY: 0.93 * s,
    pelvis: 0.05 * s,
    spine: 0.17 * s,
    chest: 0.28 * s,
    neck: 0.08 * s,
    head: 0.115 * s,
    upperArm: 0.29 * s,
    forearm: 0.25 * s,
    hand: 0.09 * s,
    thigh: 0.42 * s,
    shin: 0.42 * s,
    ankle: 0.06 * s,
  };
}

/**
 * Humanoid skeleton: feet at y = 0, looking along local -z, L on -x.
 * Each bone carries its collider (the hit/collision body of the model).
 */
export function buildSkeleton(p: Proportions): BoneDef[] {
  const g = segments(p);
  const k = p.girth;
  const arm = (side: 'L' | 'R', x: number): BoneDef[] => [
    { id: `upperArm${side}`, parent: 'chest', offset: [x * (p.shoulder + 0.045 * k), g.chest - 0.04 * g.s, 0], collider: { kind: 'capsule', axis: 'down', length: g.upperArm, radius: 0.05 * k } },
    { id: `forearm${side}`, parent: `upperArm${side}`, offset: [0, -g.upperArm, 0], collider: { kind: 'capsule', axis: 'down', length: g.forearm, radius: 0.043 * k } },
    { id: `hand${side}`, parent: `forearm${side}`, offset: [0, -g.forearm, 0], collider: { kind: 'capsule', axis: 'down', length: g.hand, radius: 0.036 * k } },
  ];
  const leg = (side: 'L' | 'R', x: number): BoneDef[] => [
    { id: `thigh${side}`, parent: 'hips', offset: [x * p.hip, -0.03 * g.s, 0], collider: { kind: 'capsule', axis: 'down', length: g.thigh, radius: 0.075 * k } },
    { id: `shin${side}`, parent: `thigh${side}`, offset: [0, -g.thigh, 0], collider: { kind: 'capsule', axis: 'down', length: g.shin, radius: 0.058 * k } },
    { id: `foot${side}`, parent: `shin${side}`, offset: [0, -g.shin, 0], collider: { kind: 'box', center: [0, -0.028 * g.s, -0.05 * g.s], size: [0.1 * k, 0.065 * g.s, 0.27 * g.s] } },
  ];
  return [
    { id: 'hips', parent: null, offset: [0, g.hipY, 0], collider: { kind: 'box', center: [0, 0, 0], size: [2 * p.hip + 0.14 * k, 0.16 * g.s, 0.21 * k] } },
    { id: 'spine', parent: 'hips', offset: [0, g.pelvis, 0], collider: { kind: 'box', center: [0, g.spine / 2, 0], size: [2 * p.hip + 0.1 * k, g.spine, 0.19 * k] } },
    { id: 'chest', parent: 'spine', offset: [0, g.spine, 0], collider: { kind: 'box', center: [0, g.chest / 2, 0], size: [2 * p.shoulder, g.chest, 0.22 * k] } },
    { id: 'neck', parent: 'chest', offset: [0, g.chest, 0], collider: { kind: 'capsule', axis: 'up', length: g.neck + 0.03, radius: 0.045 * k } },
    { id: 'head', parent: 'neck', offset: [0, g.neck, 0], collider: { kind: 'sphere', center: [0, g.head, -0.01], radius: g.head } },
    ...arm('L', -1),
    ...arm('R', 1),
    ...leg('L', -1),
    ...leg('R', 1),
  ];
}
