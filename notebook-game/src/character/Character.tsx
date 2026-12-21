import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import type { Object3D } from 'three';
import type { Animator } from './animator';
import { Rig } from './Rig';
import { buildSkeleton, segments } from './skeleton';
import { buildSkin } from './skin';
import type { BoneId, CharacterDef } from './types';

type Props = {
  def: CharacterDef;
  animator: Animator;
  showSkin?: boolean;
  showColliders?: boolean;
};

/**
 * Any character: skeleton + skin from its def, posed every frame by the animator.
 * Feet at y = 0, looking along local -z. Whoever owns it decides the clips.
 */
export function Character({ def, animator, showSkin = true, showColliders = false }: Props) {
  const bones = useMemo(() => buildSkeleton(def.body), [def]);
  const skin = useMemo(() => buildSkin(def, bones), [def, bones]);
  const hipY = useMemo(() => segments(def.body).hipY, [def]);
  const rig = useRef<Partial<Record<BoneId, Object3D>>>({});

  useFrame((_, dt) => {
    animator.update(Math.min(dt, 0.05));
    animator.apply(rig.current, hipY);
  });

  return <Rig bones={bones} skin={skin} rig={rig.current} showSkin={showSkin} showColliders={showColliders} />;
}
