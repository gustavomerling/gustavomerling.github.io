// Clear glass: transparent, with light reflection. Does not write depth so it does not hide what is behind.
export function GlassMaterial({ tint = '#d6eaee', opacity = 0.16 }: { tint?: string; opacity?: number }) {
  return (
    <meshStandardMaterial
      color={tint}
      transparent
      opacity={opacity}
      roughness={0.05}
      metalness={0.1}
      depthWrite={false}
    />
  );
}
