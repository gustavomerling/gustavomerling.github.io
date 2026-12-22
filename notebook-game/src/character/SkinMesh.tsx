import { useEffect, useLayoutEffect, useMemo, useRef } from 'react';
import { Matrix4, Skeleton, type Bone, type Object3D, type SkinnedMesh } from 'three';
import { BONE_IDS } from './skeleton';
import { skinGeometry } from './skinGeometry';
import type { BoneId, PartSpec } from './types';

type Props = {
  skin: Record<BoneId, PartSpec[]>;
  /** The bone objects, already posed by the animator. */
  rig: Partial<Record<BoneId, Object3D>>;
};

// The whole body as a single mesh that follows the bones: one draw call in the mirror and in each shadow, instead of one per part.
export function SkinMesh({ skin, rig }: Props) {
  const ref = useRef<SkinnedMesh>(null);
  const geometry = useMemo(() => skinGeometry(skin), [skin]);
  useEffect(() => () => geometry.dispose(), [geometry]);

  useLayoutEffect(() => {
    // the vertices are already in the space of each bone: no rest pose to undo
    const skeleton = new Skeleton(BONE_IDS.map((id) => rig[id] as Bone), BONE_IDS.map(() => new Matrix4()));
    ref.current?.bind(skeleton, new Matrix4());
    return () => skeleton.dispose();
  }, [rig, geometry]);

  return (
    <skinnedMesh ref={ref} geometry={geometry} frustumCulled={false} raycast={() => null} castShadow receiveShadow>
      <meshStandardMaterial vertexColors roughness={0.75} />
    </skinnedMesh>
  );
}
