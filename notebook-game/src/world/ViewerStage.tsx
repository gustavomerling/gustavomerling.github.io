// Light, floor and grid shared by every /3d scene.
export function ViewerStage() {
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
    </>
  );
}
