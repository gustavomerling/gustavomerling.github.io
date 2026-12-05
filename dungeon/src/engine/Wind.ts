/**
 * Vento global: uma direção que deriva devagar e rajadas que viajam pelo
 * mapa na direção do vento (ruído). Todo mundo consulta o mesmo vento:
 * árvores, arbustos, chamas, partículas, chuva e a água.
 *
 * Força ~1 = brisa normal (o balanço "padrão" da vegetação); tempestade ~2.5.
 */

/** Hash 1D estável (0..1). */
function hash1(n: number) {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453
  return s - Math.floor(s)
}

/** Ruído de valor 1D suave (0..1). */
export function noise1(x: number) {
  const i = Math.floor(x)
  const f = x - i
  const u = f * f * (3 - 2 * f)
  return hash1(i) * (1 - u) + hash1(i + 1) * u
}

/** Ruído 1D em oitavas (0..1). */
export function fbm1(x: number) {
  return noise1(x) * 0.6 + noise1(x * 2.3 + 17.1) * 0.28 + noise1(x * 5.1 + 41.7) * 0.12
}

/** Amostra do vento num ponto: direção unitária (x, z), vetor e força. */
export interface WindSample {
  /** Direção unitária. */
  dx: number
  dz: number
  /** Força (≥ 0). */
  strength: number
  /** Vetor = direção · força. */
  x: number
  z: number
}

export const newWindSample = (): WindSample => ({ dx: 1, dz: 0, strength: 1, x: 1, z: 0 })

export class Wind {
  /** Força média alvo (o clima mexe aqui). */
  baseStrength = 1
  /** Força média atual (segue a alvo devagar). */
  strength = 1
  /** Quanto as rajadas variam em volta da média (0..1). */
  gustiness = 0.45
  /** Direção média atual (radianos, 0 = +x). */
  angle = 0.65
  private readonly scratch = newWindSample()
  private time = 0

  /** Avança a deriva da direção e a força média. Chame uma vez por quadro. */
  update(dt: number, time: number) {
    this.time = time
    // Direção: deriva lenta (minutos) em volta de um rumo predominante
    this.angle = 0.65 + (fbm1(time * 0.004) - 0.5) * 3.2
    this.strength += (this.baseStrength - this.strength) * (1 - Math.exp(-dt * 0.4))
  }

  /**
   * Vento em (x, z) no tempo `time`. Rajadas são faixas de ruído que andam
   * na direção do vento: o arbusto da frente balança antes do de trás.
   * Sem `out`, devolve um objeto interno reaproveitado (copie se for guardar).
   */
  at(x: number, z: number, time = this.time, out: WindSample = this.scratch): WindSample {
    // Desvio local pequeno da direção (redemoinhos)
    const a = this.angle + (noise1(x * 0.05 + z * 0.031 + time * 0.07) - 0.5) * 0.5
    const dx = Math.cos(a)
    const dz = Math.sin(a)
    // Coordenada ao longo do vento: a rajada viaja a ~3 m/s (mais rápido com mais vento)
    const along = x * dx + z * dz
    const across = -x * dz + z * dx
    const g = fbm1(along * 0.07 - time * (0.18 + 0.12 * this.strength) + noise1(across * 0.04) * 3)
    // Rajada: realça os picos (a maior parte do tempo é brisa, às vezes sopra forte)
    const gust = Math.max(0, g - 0.35) * 2.2
    const s = this.strength * (1 - this.gustiness + this.gustiness * (0.4 + gust * gust * 1.6))
    out.dx = dx
    out.dz = dz
    out.strength = s
    out.x = dx * s
    out.z = dz * s
    return out
  }
}

/** O vento do mundo (único: todos os sistemas leem daqui). */
export const wind = new Wind()
