import type { Object3D } from 'three';
import { ColliderShape } from './ColliderShape';
import { SkinPart } from './SkinPart';
import type { BoneDef, BoneId, PartSpec } from './types';

type Props = {
  bones: BoneDef[];
  skin: Record<BoneId, PartSpec[]>;
  /** Filled with the bone objects, for the animator. */
  rig: Partial<Record<BoneId, Object3D>>;
  showSkin: boolean;
  showColliders: boolean;
};

// Bone hierarchy as nested groups; each bone carries its skin and its collider.
export function Rig({ bones, skin, rig, showSkin, showColliders }: Props) {
  const bone = (b: BoneDef) => (
    <group
      key={b.id}
      name={b.id}
      position={b.offset}
      ref={(o) => {
        if (o) rig[b.id] = o;
        else delete rig[b.id];
      }}
    >
      {showSkin && skin[b.id].map((p, i) => <SkinPart key={i} part={p} />)}
      {showColliders && <ColliderShape collider={b.collider} />}
      {bones.filter((c) => c.parent === b.id).map(bone)}
    </group>
  );
  return <>{bones.filter((b) => !b.parent).map(bone)}</>;
}
