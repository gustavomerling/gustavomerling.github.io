/** Cartão de papel, deitado (face para +y). Origem no centro, embaixo. */
export function NoteModel() {
  return (
    <>
      <mesh position={[0, 0.001, 0]}>
        <boxGeometry args={[0.15, 0.002, 0.1]} />
        <meshStandardMaterial color="#efe9da" roughness={0.95} />
      </mesh>
      {[-0.025, 0, 0.025].map((z) => (
        <mesh key={z} position={[-0.005, 0.0021, z]}>
          <boxGeometry args={[0.11, 0.0004, 0.004]} />
          <meshStandardMaterial color="#3a3f4a" roughness={1} />
        </mesh>
      ))}
    </>
  );
}
