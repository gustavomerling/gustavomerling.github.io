/** Vidro claro: transparente, com reflexo leve. Não escreve profundidade para não esconder o que está atrás. */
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
