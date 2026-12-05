/** Vetor 3D simples, sem three: o que a lógica pura do jogo usa. */
export type Vec3 = { x: number; y: number; z: number }

export function vec3(x = 0, y = 0, z = 0): Vec3 {
  return { x, y, z }
}

export function clamp(value: number, min: number, max: number): number {
  return value < min ? min : value > max ? max : value
}

/** Corpo em pé: um segmento vertical com raio (cápsula). Serve para jogador e inimigos. */
export type Capsule = { x: number; z: number; bottom: number; top: number; radius: number }

/** Uma esfera em `p` com raio `r` toca a cápsula? */
export function sphereHitsCapsule(p: Vec3, r: number, c: Capsule): boolean {
  const y = clamp(p.y, c.bottom + c.radius, c.top - c.radius)
  const reach = r + c.radius
  const dx = p.x - c.x
  const dy = p.y - y
  const dz = p.z - c.z
  return dx * dx + dy * dy + dz * dz < reach * reach
}
