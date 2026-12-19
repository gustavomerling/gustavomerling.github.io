import { useEffect, useRef, useState } from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { ASSETS, type AssetDef } from './threeDCatalog';

/** Só o que o rig usa do OrbitControls. */
type ControlsLike = { target: { set: (x: number, y: number, z: number) => void }; update: () => void };

/** Mira a câmera no centro do asset selecionado, numa distância que cabe na tela. */
function CameraRig({ def }: { def: AssetDef }) {
  const camera = useThree((s) => s.camera);
  const controls = useRef<ControlsLike>(null);
  const targetY = def.offsetY ? 0.45 : Math.min(0.7, (def.props.w + def.props.d) * 0.25);

  useEffect(() => {
    const d = def.dist;
    camera.position.set(d * 0.7, targetY + d * 0.45, d * 0.85);
    camera.lookAt(0, targetY, 0);
    if (controls.current) {
      controls.current.target.set(0, targetY, 0);
      controls.current.update();
    }
  }, [def, camera, targetY]);

  return (
    <OrbitControls
      ref={(c) => {
        controls.current = c;
      }}
      makeDefault
      enableDamping
      target={[0, targetY, 0]}
    />
  );
}

/** Cena de um asset: luz, piso, grade e o próprio componente. */
function AssetScene({ def }: { def: AssetDef }) {
  const { Component, props, offsetY = 0 } = def;
  return (
    <>
      <color attach="background" args={['#0b0f14']} />
      <hemisphereLight args={['#dfe8f0', '#1a1d20', 0.7]} />
      <directionalLight position={[3, 5, 4]} intensity={1.8} castShadow shadow-mapSize={[1024, 1024]} />
      <directionalLight position={[-4, 3, -3]} intensity={0.5} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow position={[0, -0.002, 0]}>
        <planeGeometry args={[20, 20]} />
        <meshStandardMaterial color="#151a20" roughness={1} />
      </mesh>
      <gridHelper args={[20, 20, '#2b3440', '#1c232c']} position={[0, 0.001, 0]} />
      <group position={[0, offsetY, 0]}>
        <Component w={props.w} d={props.d} />
      </group>
      <CameraRig def={def} />
    </>
  );
}

export function ThreeDPage() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selected = ASSETS.find((a) => a.id === selectedId) ?? null;
  const groups: AssetDef['group'][] = ['móveis', 'itens'];

  return (
    <div className="three-d-page">
      <aside>
        <h2>Assets 3D do Jogo</h2>
        <nav>
          {groups.map((g) => (
            <section key={g} className="three-d-group">
              <h3>{g}</h3>
              {ASSETS.filter((a) => a.group === g).map((a) => (
                <button
                  key={a.id}
                  className="plan-btn"
                  onClick={() => setSelectedId(a.id)}
                  aria-pressed={selectedId === a.id}
                >
                  {a.label}
                </button>
              ))}
            </section>
          ))}
        </nav>
      </aside>

      <main>
        {selected ? (
          <>
            <div className="three-d-viewer">
              <Canvas camera={{ fov: 45, near: 0.02, far: 100 }} dpr={[1, 2]} shadows>
                <AssetScene def={selected} />
              </Canvas>
            </div>
            <p className="three-d-caption">{selected.label} — arraste para girar, roda do mouse para aproximar</p>
          </>
        ) : (
          <p>Selecione um asset acima para visualizar em 3D.</p>
        )}
      </main>
    </div>
  );
}
