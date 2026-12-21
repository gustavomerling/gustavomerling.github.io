import type { ClipId, Pose } from './types';

/**
 * Procedural clips (no keyframes): a pose as a function of time.
 * base = whole body (one at a time); overlay = replaces only the bones it poses.
 * Axes: +x swings a limb forward (legs/arms), -x bends the spine/head forward;
 * +z raises the right arm sideways, -z the left.
 */
export type Clip = {
  id: ClipId;
  label: string;
  layer: 'base' | 'overlay';
  /** One-shot duration in s (undefined = loops). */
  duration?: number;
  sample: (t: number) => Pose;
};

const TAU = Math.PI * 2;
const pos = (v: number) => Math.max(0, v);
// 0 → 1 → hold → 0 envelope over a one-shot.
const envelope = (t: number, up: number, hold: number, down: number) =>
  t < up ? smooth(t / up) : t < up + hold ? 1 : smooth(1 - (t - up - hold) / down);
const smooth = (x: number) => {
  const c = Math.min(1, Math.max(0, x));
  return c * c * (3 - 2 * c);
};

function gait(t: number, freq: number, a: { leg: number; knee: number; arm: number; elbow: number; lean: number; bob: number }): Pose {
  const ph = t * TAU * freq;
  const s = Math.sin(ph);
  const kneeL = a.knee * (0.15 + pos(Math.sin(ph + 1.7)));
  const kneeR = a.knee * (0.15 + pos(Math.sin(ph + 1.7 + Math.PI)));
  return {
    rootY: a.bob * (Math.abs(Math.cos(ph)) - 0.7),
    bones: {
      hips: [0, s * 0.06, 0],
      spine: [-a.lean * 0.5, -s * 0.05, 0],
      chest: [-a.lean * 0.5, -s * 0.08, 0],
      head: [a.lean * 0.6, s * 0.05, 0],
      thighL: [s * a.leg, 0, 0],
      shinL: [-kneeL, 0, 0],
      footL: [kneeL * 0.35 - s * 0.15, 0, 0],
      thighR: [-s * a.leg, 0, 0],
      shinR: [-kneeR, 0, 0],
      footR: [kneeR * 0.35 + s * 0.15, 0, 0],
      upperArmL: [-s * a.arm, 0, -0.06],
      forearmL: [a.elbow + pos(-s) * a.elbow, 0, 0],
      upperArmR: [s * a.arm, 0, 0.06],
      forearmR: [a.elbow + pos(s) * a.elbow, 0, 0],
    },
  };
}

const CLIP_LIST: Clip[] = [
  {
    id: 'idle',
    label: 'Idle',
    layer: 'base',
    sample: (t) => {
      const b = Math.sin(t * TAU * 0.25);
      return {
        rootY: b * 0.003,
        bones: {
          chest: [b * 0.02, 0, 0],
          head: [-b * 0.015, Math.sin(t * 0.37) * 0.12, 0],
          upperArmL: [0.02, 0, -0.07 - b * 0.01],
          upperArmR: [0.02, 0, 0.07 + b * 0.01],
          forearmL: [0.12, 0, 0],
          forearmR: [0.12, 0, 0],
          thighL: [0, 0, -0.02],
          thighR: [0, 0, 0.02],
        },
      };
    },
  },
  { id: 'walk', label: 'Walk', layer: 'base', sample: (t) => gait(t, 0.9, { leg: 0.5, knee: 0.75, arm: 0.42, elbow: 0.18, lean: 0.04, bob: 0.03 }) },
  { id: 'run', label: 'Run', layer: 'base', sample: (t) => gait(t, 1.45, { leg: 0.85, knee: 1.35, arm: 0.75, elbow: 0.75, lean: 0.2, bob: 0.07 }) },
  {
    id: 'sit',
    label: 'Sit',
    layer: 'base',
    sample: (t) => {
      const b = Math.sin(t * TAU * 0.25);
      return {
        rootY: -0.43,
        bones: {
          spine: [0.06, 0, 0],
          chest: [b * 0.02 - 0.08, 0, 0],
          head: [-0.1, Math.sin(t * 0.37) * 0.1, 0],
          thighL: [Math.PI / 2, 0, -0.06],
          thighR: [Math.PI / 2, 0, 0.06],
          shinL: [-Math.PI / 2, 0, 0],
          shinR: [-Math.PI / 2, 0, 0],
          upperArmL: [0.35, 0, -0.05],
          upperArmR: [0.35, 0, 0.05],
          forearmL: [0.9, 0, 0],
          forearmR: [0.9, 0, 0],
        },
      };
    },
  },
  {
    id: 'hold',
    label: 'Hold item',
    layer: 'overlay',
    sample: () => ({ bones: { upperArmR: [0.55, 0, -0.12], forearmR: [0.95, 0, 0], handR: [-0.3, 0, 0] } }),
  },
  {
    id: 'wave',
    label: 'Wave',
    layer: 'overlay',
    sample: (t) => ({
      bones: {
        upperArmR: [0.1, 0, 2.55],
        forearmR: [0, 0, 0.35 + Math.sin(t * TAU * 1.8) * 0.4],
        handR: [0, 0, 0.1],
        head: [0.05, -0.15, 0.06],
      },
    }),
  },
  {
    id: 'interact',
    label: 'Interact',
    layer: 'overlay',
    duration: 0.9,
    sample: (t) => {
      const w = envelope(t, 0.3, 0.25, 0.35);
      return {
        bones: {
          upperArmR: [1.3 * w, 0, -0.18 * w],
          forearmR: [0.25 * w + 0.1, 0, 0],
          handR: [-0.25 * w, 0, 0],
          head: [-0.2 * w, -0.05 * w, 0],
          chest: [-0.06 * w, -0.12 * w, 0],
        },
      };
    },
  },
];

export const CLIPS = Object.fromEntries(CLIP_LIST.map((c) => [c.id, c])) as Record<ClipId, Clip>;
export const CLIP_IDS = CLIP_LIST.map((c) => c.id);
