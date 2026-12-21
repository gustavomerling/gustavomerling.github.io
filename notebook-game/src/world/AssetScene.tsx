import { type AssetDef, assetTargetY } from './threeDCatalog';
import { CameraRig } from './CameraRig';
import { ViewerStage } from './ViewerStage';

// /3d scene of a furniture piece or item.
export function AssetScene({ def }: { def: AssetDef }) {
  const { Component, props, offsetY = 0 } = def;
  return (
    <>
      <ViewerStage />
      <group position={[0, offsetY, 0]}>
        <Component w={props.w} d={props.d} />
      </group>
      <CameraRig id={def.id} targetY={assetTargetY(def)} dist={def.dist} />
    </>
  );
}
