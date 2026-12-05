import { Quaternion, Vector3 } from 'three'

export interface RubberBandOptions {
  /** Number of nodes in the closed loop. */
  nodeCount?: number
  /** Total rest length of the closed band. */
  length?: number
  /** Drop height of the loop center. */
  height?: number
  /** Fixed timestep in seconds. */
  dt?: number
  /** Gravity acceleration (m/s²). */
  gravity?: number
  /** Velocity damping per step (0..1, 1 = no damping). */
  damping?: number
  /** Position constraint iterations per step. */
  iterations?: number
  /** Distance (spring) constraint stiffness (0..1). */
  stiffness?: number
  /** Bending constraint stiffness (0..1). */
  bendStiffness?: number
  /** Maximum turn angle (radians) between consecutive segments. */
  maxBendAngle?: number
  /** Band thickness, also used as ground clearance. */
  thickness?: number
  /** Horizontal velocity retention when touching the ground (0..1). */
  groundFriction?: number
  /** Horizontal offset of the loop center. */
  originX?: number
  originZ?: number
  /** Extra horizontal velocity applied to every node (throw). */
  throwVelocityX?: number
  throwVelocityZ?: number
  /** Kinetic energy below which the simulation counts as settled. */
  settleThreshold?: number
  /** Seed for the deterministic initial impulse. */
  seed?: number
}

export interface RubberBandNode {
  position: Vector3
  previous: Vector3
}

const DEFAULTS: Required<RubberBandOptions> = {
  nodeCount: 120,
  length: 2 * Math.PI * 8,
  height: 12,
  dt: 1 / 60,
  gravity: 9.81,
  damping: 0.995,
  iterations: 6,
  stiffness: 1,
  bendStiffness: 0.35,
  maxBendAngle: Math.PI / 2,
  thickness: 0.15,
  groundFriction: 0.8,
  originX: 0,
  originZ: 0,
  throwVelocityX: 0,
  throwVelocityZ: 0,
  settleThreshold: 0.01,
  seed: 1,
}

/** Small deterministic PRNG (Mulberry32). */
export function mulberry32(seed: number): () => number {
  let state = seed >>> 0
  return () => {
    state = (state + 0x6d2b79f5) >>> 0
    let t = state
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/**
 * Forma inicial do elástico antes da queda: laço ondulado, oito torcido ou
 * trevo. Os dois últimos já caem com cruzamentos (viram pontes na pista).
 * O perímetro é normalizado para `length`, então as molas começam relaxadas.
 */
function initialShape(count: number, length: number, rng: () => number): Vector3[] {
  const roll = rng()
  const kind = roll < 0.3 ? 'loop' : roll < 0.75 ? 'eight' : 'trefoil'
  const wobble = [2, 3, 4].map((k) => ({ k, a: (rng() - 0.5) * 0.5, p: rng() * Math.PI * 2 }))
  const lift = 1.2 + rng() * 1.5
  const raw: Vector3[] = []
  for (let i = 0; i < count; i++) {
    const t = (i / count) * Math.PI * 2
    let r = 1
    for (const w of wobble) r += w.a * Math.sin(w.k * t + w.p)
    if (kind === 'loop') raw.push(new Vector3(Math.cos(t) * r, 0, Math.sin(t) * r))
    else if (kind === 'eight')
      raw.push(new Vector3(Math.cos(t) * r * 1.4, Math.sin(t) * lift * 0.5, Math.sin(2 * t) * 0.55 * r))
    else
      raw.push(
        new Vector3(
          (Math.sin(t) + 2 * Math.sin(2 * t)) * 0.45 * r,
          -Math.sin(3 * t) * lift * 0.35,
          (Math.cos(t) - 2 * Math.cos(2 * t)) * 0.45 * r,
        ),
      )
  }
  let perimeter = 0
  for (let i = 0; i < count; i++) perimeter += raw[i].distanceTo(raw[(i + 1) % count])
  return raw.map((p) => p.multiplyScalar(length / perimeter))
}

/**
 * Closed-loop rubber band simulated with Verlet integration and
 * position-based constraints (distance, bending and self-collision).
 */
export class RubberBandSim {
  nodes: RubberBandNode[] = []
  restLength = 0
  settledSteps = 0
  /** Maior velocidade de queda (m/s) de um nó que tocou a mesa no último passo. */
  impact = 0

  private options: Required<RubberBandOptions>
  private readonly tmp = new Vector3()
  private grabIndex: number | null = null
  private readonly grabTarget = new Vector3()

  constructor(options: RubberBandOptions = {}) {
    this.options = { ...DEFAULTS, ...options }
    this.reset()
  }

  get nodeCount(): number {
    return this.options.nodeCount
  }

  /** Rebuilds the loop with a new initial impulse. Same seed => same result. */
  reset(seed: number = this.options.seed): void {
    this.options.seed = seed
    const {
      nodeCount,
      length,
      height,
      dt,
      originX,
      originZ,
      throwVelocityX,
      throwVelocityZ,
    } = this.options
    this.restLength = length / nodeCount
    this.settledSteps = 0
    this.grabIndex = null
    this.nodes = []

    const rng = mulberry32(seed)
    const spin = 0.6
    // Random tilt of the initial loop: drops are never a flat circle.
    const tiltAxis = new Vector3(rng() - 0.5, 0, rng() - 0.5)
    if (tiltAxis.lengthSq() < 1e-6) tiltAxis.set(1, 0, 0)
    tiltAxis.normalize()
    const tilt = new Quaternion().setFromAxisAngle(
      tiltAxis,
      (rng() - 0.5) * (Math.PI / 3),
    )
    const center = new Vector3(originX, height, originZ)
    const throwVelocity = new Vector3(throwVelocityX, 0, throwVelocityZ)

    const shape = initialShape(nodeCount, length, rng)
    for (let i = 0; i < nodeCount; i++) {
      const offset = shape[i].applyQuaternion(tilt)
      const position = center.clone().add(offset)

      // Giro em torno do centro + arremesso + tremida aleatória.
      const velocity = new Vector3(-offset.z, 0, offset.x).multiplyScalar(spin).add(throwVelocity)
      velocity.x += (rng() - 0.5) * 2
      velocity.y += (rng() - 0.5) * 3
      velocity.z += (rng() - 0.5) * 2

      const previous = position.clone().addScaledVector(velocity, -dt)
      this.nodes.push({ position, previous })
    }
  }

  /** Advances the simulation by one fixed timestep. */
  step(): void {
    const { dt, gravity, damping, iterations, thickness } = this.options
    const gravityStep = gravity * dt * dt
    this.impact = 0
    for (const node of this.nodes) {
      const fall = (node.previous.y - node.position.y) / dt
      if (node.position.y - fall * dt < thickness + 0.02 && node.position.y > thickness + 0.02) {
        this.impact = Math.max(this.impact, fall)
      }
    }

    for (const node of this.nodes) {
      const { position, previous } = node
      const vx = (position.x - previous.x) * damping
      const vy = (position.y - previous.y) * damping
      const vz = (position.z - previous.z) * damping
      previous.copy(position)
      position.set(position.x + vx, position.y + vy - gravityStep, position.z + vz)
    }

    for (let i = 0; i < iterations; i++) {
      this.solveDistanceConstraints()
      this.solveBendConstraints()
      this.solveSelfCollisions()
      if (this.grabIndex !== null) {
        this.nodes[this.grabIndex].position.copy(this.grabTarget)
      }
      this.clampToGround()
    }

    this.applyGroundFriction()

    if (this.grabIndex !== null) {
      // While held, the band never counts as settled.
      this.settledSteps = 0
    } else if (this.kineticEnergy() < this.options.settleThreshold) {
      this.settledSteps++
    } else {
      this.settledSteps = 0
    }
  }

  isSettled(frames = 30): boolean {
    return this.settledSteps >= frames
  }

  kineticEnergy(): number {
    const invDt = 1 / this.options.dt
    let energy = 0
    for (const node of this.nodes) {
      const vx = (node.position.x - node.previous.x) * invDt
      const vy = (node.position.y - node.previous.y) * invDt
      const vz = (node.position.z - node.previous.z) * invDt
      energy += vx * vx + vy * vy + vz * vz
    }
    return energy * 0.5
  }

  /** Worst edge elongation relative to the rest length (1 = relaxed). */
  maxStretchRatio(): number {
    let max = 0
    for (let i = 0; i < this.nodes.length; i++) {
      const a = this.nodes[i].position
      const b = this.nodes[(i + 1) % this.nodes.length].position
      max = Math.max(max, a.distanceTo(b) / this.restLength)
    }
    return max
  }

  /** Copies of the node positions, in loop order. */
  getPoints(): Vector3[] {
    return this.nodes.map((node) => node.position.clone())
  }

  /** Updates the band rest length live (e.g. from a slider). */
  setLength(length: number): void {
    this.options.length = length
    this.restLength = length / this.nodes.length
  }

  /** Pins a node so it follows `moveGrab` (cursor grabbing). */
  grab(index: number): void {
    if (index < 0 || index >= this.nodes.length) return
    this.grabIndex = index
    this.grabTarget.copy(this.nodes[index].position)
  }

  moveGrab(position: Vector3): void {
    this.grabTarget.copy(position)
  }

  releaseGrab(): void {
    const index = this.grabIndex
    if (index === null) return
    const node = this.nodes[index]
    // Limits momentum so a fast swing does not explode the solver.
    const delta = this.tmp.subVectors(node.position, node.previous)
    const maxDelta = 0.5
    const length = delta.length()
    if (length > maxDelta) {
      node.previous
        .copy(node.position)
        .addScaledVector(delta.multiplyScalar(1 / length), -maxDelta)
    }
    this.grabIndex = null
  }

  private solveDistanceConstraints(): void {
    const { stiffness } = this.options
    const count = this.nodes.length
    const rest = this.restLength
    for (let i = 0; i < count; i++) {
      const a = this.nodes[i]
      const b = this.nodes[(i + 1) % count]
      const delta = this.tmp.subVectors(b.position, a.position)
      const distance = delta.length()
      if (distance === 0) continue
      const correction = ((distance - rest) / distance) * 0.5 * stiffness
      a.position.addScaledVector(delta, correction)
      b.position.addScaledVector(delta, -correction)
    }
  }

  private solveBendConstraints(): void {
    const { bendStiffness, maxBendAngle } = this.options
    const count = this.nodes.length
    // Chord length between i and i+2 for the sharpest allowed turn.
    const minChord = 2 * this.restLength * Math.cos(maxBendAngle / 2)
    for (let i = 0; i < count; i++) {
      const a = this.nodes[i]
      const c = this.nodes[(i + 2) % count]
      const ac = this.tmp.subVectors(c.position, a.position)
      const distance = ac.length()
      if (distance === 0 || distance >= minChord) continue
      const correction = ((distance - minChord) / distance) * 0.5 * bendStiffness
      a.position.addScaledVector(ac, correction)
      c.position.addScaledVector(ac, -correction)
    }
  }

  private solveSelfCollisions(): void {
    const count = this.nodes.length
    const minDistance = this.options.thickness * 2
    const minDistanceSq = minDistance * minDistance
    for (let i = 0; i < count; i++) {
      const a = this.nodes[i]
      for (let j = i + 1; j < count; j++) {
        const gap = Math.min(j - i, count - (j - i))
        if (gap <= 2) continue
        const b = this.nodes[j]
        const delta = this.tmp.subVectors(b.position, a.position)
        const distanceSq = delta.lengthSq()
        if (distanceSq === 0 || distanceSq >= minDistanceSq) continue
        const distance = Math.sqrt(distanceSq)
        const correction = ((distance - minDistance) / distance) * 0.5
        a.position.addScaledVector(delta, correction)
        b.position.addScaledVector(delta, -correction)
      }
    }
  }

  private clampToGround(): void {
    const minY = this.options.thickness
    for (const node of this.nodes) {
      if (node.position.y < minY) node.position.y = minY
    }
  }

  private applyGroundFriction(): void {
    const { thickness, groundFriction } = this.options
    const minY = thickness + 1e-4
    for (const node of this.nodes) {
      if (node.position.y > minY) continue
      node.previous.x += (node.position.x - node.previous.x) * (1 - groundFriction)
      node.previous.z += (node.position.z - node.previous.z) * (1 - groundFriction)
    }
  }
}
