import { Character } from '../character/Character';
import type { Animator } from '../character/animator';
import type { CharacterDef } from '../character/types';
import { CameraRig } from './CameraRig';
import { ViewerStage } from './ViewerStage';

type Props = { def: CharacterDef; animator: Animator; showSkin: boolean; showColliders: boolean };

// /3d scene of a character, turned to face the camera, animated in place.
export function CharacterScene({ def, animator, showSkin, showColliders }: Props) {
  return (
    <>
      <ViewerStage />
      <group rotation={[0, Math.PI * 0.85, 0]}>
        <Character def={def} animator={animator} showSkin={showSkin} showColliders={showColliders} />
      </group>
      <CameraRig id={def.id} targetY={def.body.height * 0.52} dist={3.6} />
    </>
  );
}
