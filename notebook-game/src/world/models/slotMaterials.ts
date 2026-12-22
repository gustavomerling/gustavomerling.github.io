import { DoubleSide, FrontSide, MeshStandardMaterial } from 'three';
import { sharedTexture, type TextureKind } from '../materials/textures';
import palette from './slots.json';

export interface Slot {
  color: string;
  roughness: number;
  metalness?: number;
  opacity?: number;
  texture?: TextureKind;
  emissive?: string;
  glow?: number;
  // Lights up when it gets dark (see `setNight`).
  night?: boolean;
  side?: 'double';
}

// Palette shared with the Blender scripts.
const SLOTS = palette as Record<string, Slot>;
const made = new Map<string, MeshStandardMaterial>();
const nightly: { material: MeshStandardMaterial; glow: number }[] = [];
let night = 0;

export function slotOf(name: string): Slot {
  const slot = SLOTS[name];
  if (!slot) throw new Error(`Material slot ${name} missing in slots.json`);
  return slot;
}

/** Material of a slot, shared by every model. `color` paints a variation (car, building). */
export function slotMaterial(name: string, color?: string): MeshStandardMaterial {
  const key = color ? `${name} ${color}` : name;
  const ready = made.get(key);
  if (ready) return ready;
  const s = slotOf(name);
  const glow = s.glow ?? 0;
  const material = new MeshStandardMaterial({
    color: color ?? s.color,
    roughness: s.roughness,
    metalness: s.metalness ?? 0,
    map: s.texture ? sharedTexture(s.texture) : null,
    emissive: s.emissive ?? '#000000',
    emissiveIntensity: s.night ? glow * night : glow,
    side: s.side ? DoubleSide : FrontSide,
  });
  if (s.opacity) Object.assign(material, { transparent: true, opacity: s.opacity, depthWrite: false });
  if (s.night) {
    nightly.push({ material, glow });
    // changes at night: may not be joined with another that only looks the same by day
    material.userData.shared = true;
  }
  made.set(key, material);
  return material;
}

/** How lit the night is: 0 = day, 1 = night. */
export const nightNow = () => night;

/** 0 = day, 1 = night: windows, shops and street lamps. */
export function setNight(k: number) {
  if (k === night) return;
  night = k;
  for (const n of nightly) n.material.emissiveIntensity = n.glow * k;
}
