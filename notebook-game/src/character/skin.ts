import { segments } from './skeleton';
import type { BoneDef, BoneId, CharacterDef, Collider, PartSpec } from './types';

type ColorKey = 'skin' | 'top' | 'bottom' | 'shoe';

// Which look color covers each bone (sleeves/legs adjust forearm and shin).
const COVER: Record<BoneId, ColorKey> = {
  hips: 'bottom', spine: 'top', chest: 'top', neck: 'skin', head: 'skin',
  upperArmL: 'top', forearmL: 'top', handL: 'skin', upperArmR: 'top', forearmR: 'top', handR: 'skin',
  thighL: 'bottom', shinL: 'bottom', footL: 'shoe', thighR: 'bottom', shinR: 'bottom', footR: 'shoe',
};

// Base mesh = the collider itself, slightly rounded.
function fromCollider(c: Collider, color: string): PartSpec {
  if (c.kind === 'capsule') {
    const dir = c.axis === 'down' ? -1 : 1;
    return { shape: 'capsule', center: [0, (dir * c.length) / 2, 0], radius: c.radius, length: c.length, color };
  }
  if (c.kind === 'sphere') return { shape: 'sphere', center: c.center, radius: c.radius, scale: [0.95, 1.08, 1], color };
  return { shape: 'box', center: c.center, size: c.size, radius: Math.min(...c.size) * 0.35, color };
}

function hair(def: CharacterDef, headR: number, cy: number): PartSpec[] {
  const { hair: color, hairStyle, accent } = def.look;
  const cap = (r: number, theta: number, c = color): PartSpec => ({ shape: 'sphere', center: [0, cy + 0.01, 0.005], radius: r, scale: [1, 1.08, 1.04], thetaLength: theta, color: c, roughness: 0.95 });
  switch (hairStyle) {
    case 'bald':
      return [];
    case 'short':
      return [cap(headR * 1.06, Math.PI * 0.5)];
    case 'long':
      return [cap(headR * 1.07, Math.PI * 0.55), { shape: 'box', center: [0, cy - headR * 0.55, headR * 0.45], size: [headR * 1.9, headR * 1.5, headR * 0.6], radius: headR * 0.25, color, roughness: 0.95 }];
    case 'bun':
      return [cap(headR * 1.06, Math.PI * 0.52), { shape: 'sphere', center: [0, cy + headR * 0.75, headR * 0.75], radius: headR * 0.42, color, roughness: 0.95 }];
    case 'cap':
      return [
        cap(headR * 1.04, Math.PI * 0.6),
        cap(headR * 1.1, Math.PI * 0.4, accent ?? color),
        { shape: 'box', center: [0, cy + headR * 0.42, -headR * 1.05], size: [headR * 1.5, headR * 0.08, headR * 0.8], radius: headR * 0.03, color: accent ?? color },
      ];
  }
}

/** Meshes per bone: the collider dressed in the look, plus face, hair and details. */
export function buildSkin(def: CharacterDef, bones: BoneDef[]): Record<BoneId, PartSpec[]> {
  const { look } = def;
  const g = segments(def.body);
  const out = {} as Record<BoneId, PartSpec[]>;
  for (const b of bones) {
    let key = COVER[b.id];
    if (look.sleeves === 'short' && b.id.startsWith('forearm')) key = 'skin';
    if (look.legs === 'shorts' && b.id.startsWith('shin')) key = 'skin';
    out[b.id] = [fromCollider(b.collider, look[key])];
  }
  // Short sleeves / shorts: a stub of cloth over the joint.
  for (const side of ['L', 'R'] as const) {
    if (look.sleeves === 'short') out[`upperArm${side}`].push({ shape: 'capsule', center: [0, -0.06 * g.s, 0], radius: 0.056 * def.body.girth, length: 0.16 * g.s, color: look.top });
  }
  // Collar and hands a bit rounder.
  out.chest.push({ shape: 'cylinder', center: [0, g.chest - 0.01, 0], radius: 0.075 * def.body.girth, length: 0.05, color: look.accent ?? look.top });
  const r = g.head;
  const cy = r;
  out.head.push(
    { shape: 'sphere', center: [-r * 0.36, cy + r * 0.12, -r * 0.9], radius: r * 0.1, color: '#15110f', roughness: 0.3 },
    { shape: 'sphere', center: [r * 0.36, cy + r * 0.12, -r * 0.9], radius: r * 0.1, color: '#15110f', roughness: 0.3 },
    { shape: 'box', center: [0, cy - r * 0.08, -r * 1.0], size: [r * 0.2, r * 0.3, r * 0.22], radius: r * 0.08, color: look.skin },
    { shape: 'sphere', center: [-r * 0.98, cy, 0], radius: r * 0.2, scale: [0.6, 1, 1], color: look.skin },
    { shape: 'sphere', center: [r * 0.98, cy, 0], radius: r * 0.2, scale: [0.6, 1, 1], color: look.skin },
    ...hair(def, r, cy),
  );
  return out;
}
