import * as THREE from 'three'

/** Intenção de movimento, independente de teclado/controle. */
export interface MoveIntent {
  forward: number // -1..1
  right: number // -1..1
  up: number // -1..1 (só noclip)
  run: boolean
  jump: boolean
}

export type SolidQuery = (x: number, y: number, z: number) => boolean
/**
 * Célula sólida COM topo inclinado (terreno): maior altura (mundo) do topo
 * sobre o retângulo [x0,x1]×[z0,z1]. null = célula é cubo cheio.
 */
export type TopQuery = (x: number, y: number, z: number, x0: number, x1: number, z0: number, z1: number) => number | null

/** Cilindro vertical extra (tronco de árvore): bloqueia sem ocupar a célula inteira. */
export interface CylinderCollider {
  x: number
  z: number
  r: number
  y0: number
  y1: number
}

const GRAVITY = 20
const JUMP_SPEED = 7
const WALK = 4.5
const RUN = 8
const FLY = 9
const MAX_STEP = 0.05
/** Degrau que se sobe andando (rampa, borda de terreno); um bloco inteiro não. */
const STEP_UP = 0.55
/** Quanto o pé "gruda" no chão descendo ladeira (senão o jogador voa da rampa). */
const STICK_DOWN = 0.55
/** segundos para sentar/levantar */
const SIT_TIME = 0.35
/** quanto (rad) dá para virar a cabeça sentado, para cada lado */
const SEAT_LOOK = 1.9

/** Água mais funda que isto (m, do pé à superfície) e o jogador nada. */
const SWIM_ENTER = 1.1
/** Volta a andar quando o pé está a menos disto da superfície e há chão. */
const SWIM_EXIT = 0.9
/** Boiando, o pé fica isto abaixo da superfície (olho ~25 cm acima d'água). */
const FLOAT_DEPTH = 1.25
/** Segurando Espaço, o corpo sobe até aqui (meio corpo fora: dá para subir no barranco). */
const SWIM_UP_DEPTH = 0.35
const SWIM = 2.2
const SWIM_FAST = 3.4
/** Velocidade vertical mergulhando (m/s). */
const DIVE = 2.2
/** Subindo/descendo escada de mão (m/s). */
const CLIMB = 2.6

/**
 * Água que o jogador pode atravessar: nível, onde ela existe e (opcionais) a
 * superfície com ondas e a correnteza (m/s) num ponto.
 */
export interface WaterVolume {
  level: number
  contains(x: number, z: number): boolean
  surfaceAt?(x: number, z: number): number
  currentAt?(x: number, z: number, out?: { x: number; z: number }): { x: number; z: number }
}

/** Ângulo em (-π, π]. */
function wrapAngle(a: number) {
  return Math.atan2(Math.sin(a), Math.cos(a))
}

/**
 * Controlador em primeira pessoa com colisão AABB contra uma grade de células
 * (qualquer coisa que responda "esta célula é sólida?").
 * `position` é o ponto dos pés.
 */
export class PlayerController {
  readonly position = new THREE.Vector3()
  readonly radius = 0.3
  readonly height = 1.6
  readonly eyeHeight = 1.5
  yaw = 0
  pitch = 0
  vy = 0
  onGround = false
  noclip = false
  sensitivity = 0.0022
  /** Multiplica a velocidade de andar (escudo levantado, arco puxado). */
  speedScale = 1
  /** Obstáculos fora da grade (troncos). */
  colliders: () => readonly CylinderCollider[] = () => []
  /** Água do mapa (nadar, boiar, correnteza). null = sem água. */
  water: WaterVolume | null = null
  /** Nadando (água funda): sem chão, boia e se move nas três direções. */
  swimming = false
  /** Pé abaixo da superfície (m); 0 fora d'água. */
  submersion = 0
  /**
   * Células de subir (escada de mão). Encostado numa delas, andar para a
   * frente (ou Espaço) sobe, para trás desce; parado, fica pendurado.
   */
  ladder: SolidQuery | null = null
  /** Subindo/pendurado numa escada agora. */
  climbing = false
  /** Relógio do balanço de boiar. */
  private bobTime = 0
  private readonly flow = { x: 0, z: 0 }

  private camera: THREE.Camera
  private isSolid: SolidQuery
  private topOf: TopQuery | null

  /** Sentado: olho fixo no assento; `stand` é onde os pés voltam ao levantar. */
  private seat: { eye: THREE.Vector3; yaw: number; stand: THREE.Vector3 } | null = null
  /** Transição suave da câmera (sentar/levantar). t: 0 → 1 */
  private transition: {
    from: THREE.Vector3
    yawFrom: number
    yawTo: number | null
    pitchFrom: number
    pitchTo: number | null
    t: number
  } | null = null

  constructor(camera: THREE.Camera, isSolid: SolidQuery, topOf: TopQuery | null = null) {
    this.camera = camera
    this.isSolid = isSolid
    this.topOf = topOf
    camera.rotation.order = 'YXZ'
  }

  /** Olhar com deslocamento do mouse em pixels. */
  look(dx: number, dy: number) {
    this.turn(-dx * this.sensitivity, -dy * this.sensitivity)
  }

  /** Girar em radianos (teclado, bordas da tela...). */
  turn(dYaw: number, dPitch: number) {
    // Enquanto vira para a frente da cadeira, o yaw é da animação
    const turning = this.transition != null && this.transition.yawTo !== null
    if (!turning) this.yaw += dYaw
    if (this.transition?.pitchTo == null) this.pitch += dPitch
    const lim = Math.PI / 2 - 0.01
    this.pitch = Math.max(-lim, Math.min(lim, this.pitch))
    if (this.seat && !turning) {
      // Sentado, dá para olhar em volta, mas sem girar o corpo inteiro
      const d = wrapAngle(this.yaw - this.seat.yaw)
      this.yaw = this.seat.yaw + Math.max(-SEAT_LOOK, Math.min(SEAT_LOOK, d))
    }
  }

  get seated() {
    return this.seat !== null
  }

  /**
   * Senta/deita: olho vai para `eye`, virado para `yaw`, cabeça inclinada em
   * `pitch` (deitado ≈ olhando o teto). Os pés voltam para onde estão agora ao levantar.
   */
  sit(eye: THREE.Vector3, yaw: number, pitch = 0) {
    if (this.noclip) return
    this.transition = {
      from: this.camera.position.clone(),
      yawFrom: this.yaw,
      yawTo: yaw,
      pitchFrom: this.pitch,
      pitchTo: pitch,
      t: 0,
    }
    this.seat = { eye: eye.clone(), yaw, stand: this.position.clone() }
    this.vy = 0
  }

  /** Levanta e volta para o lugar de onde sentou. */
  stand() {
    if (!this.seat) return
    // Saindo deitado (olhando para cima), a cabeça volta ao horizonte
    const pitchTo = Math.abs(this.pitch) > 0.8 ? 0 : null
    this.transition = { from: this.camera.position.clone(), yawFrom: this.yaw, yawTo: null, pitchFrom: this.pitch, pitchTo, t: 0 }
    this.position.copy(this.seat.stand)
    this.seat = null
    this.vy = 0
  }

  update(dt: number, intent: MoveIntent) {
    dt = Math.min(dt, 0.05)

    if (this.seat) {
      this.applyCamera(this.seat.eye, dt)
      return
    }
    const sin = Math.sin(this.yaw)
    const cos = Math.cos(this.yaw)
    this.climbing = false

    if (this.noclip) {
      const cp = Math.cos(this.pitch)
      const sp = Math.sin(this.pitch)
      const fwd = new THREE.Vector3(-sin * cp, sp, -cos * cp)
      const right = new THREE.Vector3(cos, 0, -sin)
      const v = fwd
        .multiplyScalar(intent.forward)
        .addScaledVector(right, intent.right)
        .add(new THREE.Vector3(0, intent.up, 0))
      if (v.lengthSq() > 1) v.normalize()
      this.position.addScaledVector(v, FLY * (intent.run ? 2 : 1) * dt)
      this.vy = 0
    } else if (this.updateWater(dt, intent, sin, cos)) {
      // nadando: tudo resolvido em updateWater
    } else {
      let mx = -sin * intent.forward + cos * intent.right
      let mz = -cos * intent.forward - sin * intent.right
      const len = Math.hypot(mx, mz)
      if (len > 1) {
        mx /= len
        mz /= len
      }
      const wasOnGround = this.onGround
      // Escada: encostado nela e indo para a frente (ou já fora do chão) = escalando
      const onLadder = this.touchesLadder()
      this.climbing = onLadder && (intent.forward > 0 || intent.jump || !this.onGround)
      const speed = (intent.run && !this.climbing ? RUN : WALK) * this.speedScale * (this.climbing ? 0.5 : 1)
      this.moveAxis('x', mx * speed * dt, wasOnGround || this.climbing)
      this.moveAxis('z', mz * speed * dt, wasOnGround || this.climbing)

      if (this.climbing) {
        this.vy = intent.forward > 0 || intent.jump ? CLIMB : intent.forward < 0 ? -CLIMB : 0
        const blocked = this.moveAxis('y', this.vy * dt)
        this.onGround = blocked && this.vy < 0
        if (this.onGround) this.settleFeet()
        if (blocked) this.vy = 0
        this.applyCamera(new THREE.Vector3(this.position.x, this.position.y + this.eyeHeight, this.position.z), dt)
        return
      }

      const jumping = intent.jump && this.onGround
      if (jumping) this.vy = JUMP_SPEED
      this.vy -= GRAVITY * dt
      let blocked = this.moveAxis('y', this.vy * dt)
      // Descendo ladeira: gruda no chão se ele estiver logo abaixo
      if (!blocked && wasOnGround && !jumping && this.vy <= 0) {
        const y = this.position.y
        if (this.moveAxis('y', -STICK_DOWN)) blocked = true
        else this.position.y = y
      }
      this.onGround = blocked && this.vy < 0
      if (this.onGround) this.settleFeet()
      if (blocked) this.vy = 0

      if (this.position.y < -30) this.position.set(0, 2, 0)
    }

    this.applyCamera(new THREE.Vector3(this.position.x, this.position.y + this.eyeHeight, this.position.z), dt)
  }

  /**
   * Água: calcula a submersão, empurra com a correnteza e, se estiver fundo,
   * faz o jogador nadar. Retorna true quando nadou (o movimento a pé é pulado).
   */
  private updateWater(dt: number, intent: MoveIntent, sin: number, cos: number): boolean {
    const w = this.water
    const p = this.position
    if (!w || !w.contains(p.x, p.z)) {
      this.swimming = false
      this.submersion = 0
      return false
    }
    const surface = w.surfaceAt?.(p.x, p.z) ?? w.level
    this.submersion = Math.max(0, surface - p.y)
    if (this.submersion <= 0) {
      this.swimming = false
      return false
    }
    // Correnteza: empurra rio abaixo, mais quanto mais fundo (vadeando, de leve)
    if (w.currentAt) {
      const c = w.currentAt(p.x, p.z, this.flow)
      const k = this.swimming ? 1 : Math.min(1, this.submersion / 0.6) * 0.6
      // (deriva fraquinha do vento no lago não arrasta o jogador, só coisas boiando)
      if (Math.hypot(c.x, c.z) > 0.1) {
        this.moveAxis('x', c.x * k * dt, true)
        this.moveAxis('z', c.z * k * dt, true)
      }
    }
    // Entra nadando no fundo; sai quando dá pé de novo
    if (!this.swimming && this.submersion > SWIM_ENTER) this.swimming = true
    else if (this.swimming && this.submersion < SWIM_EXIT && this.onGround) this.swimming = false
    if (!this.swimming) return false

    // Direção do nado: olhando para baixo e andando para a frente, mergulha
    const cp = Math.cos(this.pitch)
    const sp = Math.sin(this.pitch)
    let mx = -sin * cp * intent.forward + cos * intent.right
    let mz = -cos * cp * intent.forward - sin * intent.right
    const len = Math.hypot(mx, mz)
    if (len > 1) {
      mx /= len
      mz /= len
    }
    const speed = (intent.run ? SWIM_FAST : SWIM) * this.speedScale
    // Margem: sobe degraus nadando (o leito subindo leva o jogador para fora)
    this.moveAxis('x', mx * speed * dt, true)
    this.moveAxis('z', mz * speed * dt, true)

    // Vertical: C/agachar ou olhar para baixo andando = mergulha; Espaço (ou olhar
    // para cima andando) = sobe;
    // senão a boia puxa o corpo para a linha d'água, balançando de leve
    const look = intent.forward > 0 && Math.abs(sp) > 0.3 ? sp * intent.forward : 0
    const vert = intent.up + look
    this.bobTime += dt
    let target: number
    if (vert < -0.05) target = Number.NaN
    else if (vert > 0.05) target = surface - SWIM_UP_DEPTH
    else target = surface - FLOAT_DEPTH + Math.sin(this.bobTime * 2.1) * 0.035
    const desired = Number.isNaN(target)
      ? Math.max(-1, vert) * DIVE
      : THREE.MathUtils.clamp((target - p.y) * 3, -2.5, vert > 0.05 ? 2.5 : 1.2)
    // Água amortece: a velocidade vertical persegue a desejada (sem gravidade seca)
    // (caindo de cima na água freia mais forte)
    const rate = this.vy < desired - 2 ? 8 : 3
    this.vy += (desired - this.vy) * (1 - Math.exp(-rate * dt))
    const blocked = this.moveAxis('y', this.vy * dt)
    this.onGround = blocked && this.vy < 0
    if (blocked) this.vy = 0
    this.submersion = Math.max(0, surface - p.y)
    return true
  }

  /** Posiciona a câmera no olho, suavizando se houver transição em andamento. */
  private applyCamera(eye: THREE.Vector3, dt: number) {
    const tr = this.transition
    if (tr) {
      tr.t = Math.min(1, tr.t + dt / SIT_TIME)
      const e = tr.t * tr.t * (3 - 2 * tr.t)
      this.camera.position.lerpVectors(tr.from, eye, e)
      if (tr.yawTo !== null) this.yaw = tr.yawFrom + wrapAngle(tr.yawTo - tr.yawFrom) * e
      if (tr.pitchTo !== null) this.pitch = tr.pitchFrom + (tr.pitchTo - tr.pitchFrom) * e
      if (tr.t === 1) this.transition = null
    } else this.camera.position.copy(eye)
    this.camera.rotation.set(this.pitch, this.yaw, 0)
  }

  /** Alguma célula de escada entre um pouco abaixo dos pés e a cintura? */
  private touchesLadder(): boolean {
    const q = this.ladder
    if (!q) return false
    const p = this.position
    const r = this.radius
    // Abaixo dos pés também: continua subindo até o pé passar do topo (sai em cima do muro)
    for (let x = Math.floor(p.x - r); x <= Math.floor(p.x + r); x++)
      for (let y = Math.floor(p.y - 0.45); y <= Math.floor(p.y + 1); y++)
        for (let z = Math.floor(p.z - r); z <= Math.floor(p.z + r); z++) if (q(x, y, z)) return true
    return false
  }

  /** A AABB do jogador sobrepõe a célula (cx,cy,cz)? */
  overlapsCell(cx: number, cy: number, cz: number) {
    const p = this.position
    const r = this.radius
    return (
      p.x + r > cx && p.x - r < cx + 1 &&
      p.z + r > cz && p.z - r < cz + 1 &&
      p.y + this.height > cy && p.y < cy + 1
    )
  }

  private collides() {
    const p = this.position
    const r = this.radius
    const e = 1e-6
    for (let x = Math.floor(p.x - r); x <= Math.floor(p.x + r - e); x++)
      for (let y = Math.floor(p.y); y <= Math.floor(p.y + this.height - e); y++)
        for (let z = Math.floor(p.z - r); z <= Math.floor(p.z + r - e); z++) {
          if (!this.isSolid(x, y, z)) continue
          // Topo inclinado: só bate se o pé estiver abaixo da superfície sob o jogador
          const top = this.topOf?.(x, y, z, p.x - r, p.x + r, p.z - r, p.z + r) ?? null
          if (top === null || p.y < top - 1e-4) return true
        }
    // Cilindros (troncos) contra a caixa do jogador: distância do centro ao quadrado
    for (const c of this.colliders()) {
      if (p.y + this.height <= c.y0 || p.y >= c.y1) continue
      const dx = Math.max(Math.abs(c.x - p.x) - r, 0)
      const dz = Math.max(Math.abs(c.z - p.z) - r, 0)
      if (dx * dx + dz * dz < c.r * c.r) return true
    }
    return false
  }

  /** Encosta o pé exatamente no chão (sem a folga do sub-passo): bissecção entre livre e colidindo. */
  private settleFeet() {
    const y = this.position.y
    // Cubo: o topo é inteiro, logo abaixo
    const f = Math.floor(y)
    if (y - f < MAX_STEP + 1e-6) {
      this.position.y = f
      if (!this.collides()) return
    }
    // Rampa: o chão está entre y - passo (colide) e y (livre)
    let hi = y
    let lo = y - MAX_STEP
    this.position.y = lo
    if (!this.collides()) {
      this.position.y = y
      return
    }
    for (let i = 0; i < 10; i++) {
      const mid = (hi + lo) / 2
      this.position.y = mid
      if (this.collides()) lo = mid
      else hi = mid
    }
    this.position.y = hi
  }

  /**
   * Move num eixo em passos pequenos; retorna true se bateu. Na horizontal,
   * com `climb`, sobe degraus baixos (rampa, borda de terreno) em vez de parar.
   */
  private moveAxis(axis: 'x' | 'y' | 'z', amount: number, climb = false): boolean {
    const steps = Math.ceil(Math.abs(amount) / MAX_STEP)
    const step = amount / Math.max(1, steps)
    for (let i = 0; i < steps; i++) {
      this.position[axis] += step
      if (this.collides()) {
        if (climb && this.stepUp()) continue
        this.position[axis] -= step
        return true
      }
    }
    return false
  }

  /** Tenta subir até STEP_UP para sair da colisão; false = parede (volta para onde estava). */
  private stepUp(): boolean {
    const y = this.position.y
    for (let lift = 0.02; lift <= STEP_UP; lift += 0.02) {
      this.position.y = y + lift
      if (!this.collides()) return true
    }
    this.position.y = y
    return false
  }
}
