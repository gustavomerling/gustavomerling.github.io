import type { Object3D } from 'three';
import { CLIPS } from './clips';
import { BONE_IDS } from './skeleton';
import type { BoneId, ClipId, Pose, Vec3 } from './types';

const FADE = 0.2; // s of crossfade between clips
const ZERO: Vec3 = [0, 0, 0];

type Track = { id: ClipId; t: number; w: number; on: boolean };

/**
 * Plays the clips of a character: one base (with crossfade), one persistent
 * overlay (hold, wave) and one one-shot overlay (interact) on top.
 * Pure logic: Character calls update/apply every frame.
 */
export class Animator {
  /** Speeds up the base clip (walk cadence follows the ground speed). */
  timeScale = 1;
  private base: Track = { id: 'idle', t: 0, w: 1, on: true };
  private prev: Track | null = null;
  private hold: Track | null = null;
  private shot: Track | null = null;

  get baseClip() {
    return this.base.id;
  }

  setBase(id: ClipId) {
    if (id === this.base.id) return;
    this.prev = { ...this.base };
    // Gaits keep their phase so walk ↔ run does not stumble.
    this.base = { id, t: this.base.t, w: 0, on: true };
  }

  /** Persistent overlay (null = none). */
  setOverlay(id: ClipId | null) {
    if (id && this.hold?.id === id && this.hold.on) return;
    if (!id) {
      if (this.hold) this.hold.on = false;
      return;
    }
    this.hold = { id, t: 0, w: this.hold?.w ?? 0, on: true };
  }

  /** One-shot overlay: restarts every call. */
  play(id: ClipId) {
    this.shot = { id, t: 0, w: this.shot?.w ?? 0, on: true };
  }

  update(dt: number) {
    const k = dt / FADE;
    this.base.t += dt * this.timeScale;
    this.base.w = Math.min(1, this.base.w + k);
    if (this.prev) {
      this.prev.t += dt * this.timeScale;
      if (this.base.w >= 1) this.prev = null;
    }
    for (const tr of [this.hold, this.shot]) {
      if (!tr) continue;
      tr.t += dt;
      const dur = CLIPS[tr.id].duration;
      if (dur !== undefined && tr.t >= dur) tr.on = false;
      tr.w = Math.min(1, Math.max(0, tr.w + (tr.on ? k : -k)));
    }
    if (this.hold && !this.hold.on && this.hold.w === 0) this.hold = null;
    if (this.shot && !this.shot.on && this.shot.w === 0) this.shot = null;
  }

  /** Current pose, blended. */
  pose(): Required<Pose> {
    const cur = CLIPS[this.base.id].sample(this.base.t);
    const bones: Partial<Record<BoneId, Vec3>> = {};
    let rootY = cur.rootY ?? 0;
    const old = this.prev ? CLIPS[this.prev.id].sample(this.prev.t) : null;
    const bw = this.base.w;
    for (const id of BONE_IDS) {
      const a = cur.bones[id] ?? ZERO;
      bones[id] = old ? lerp3(old.bones[id] ?? ZERO, a, bw) : a;
    }
    if (old) rootY = (old.rootY ?? 0) + (rootY - (old.rootY ?? 0)) * bw;
    for (const tr of [this.hold, this.shot]) {
      if (!tr || tr.w === 0) continue;
      const p = CLIPS[tr.id].sample(tr.t);
      for (const id of Object.keys(p.bones) as BoneId[]) bones[id] = lerp3(bones[id]!, p.bones[id]!, tr.w);
    }
    return { bones, rootY };
  }

  /** Writes the pose into the bone objects (rest pose = rotation 0). */
  apply(rig: Partial<Record<BoneId, Object3D>>, hipY: number) {
    const { bones, rootY } = this.pose();
    for (const id of BONE_IDS) {
      const o = rig[id];
      const r = bones[id];
      if (o && r) o.rotation.set(r[0], r[1], r[2]);
    }
    if (rig.hips) rig.hips.position.y = hipY + rootY;
  }
}

function lerp3(a: Vec3, b: Vec3, t: number): Vec3 {
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
}
