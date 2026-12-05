import * as THREE from 'three'
import { generateMonster, MonsterRig, randomMonsterSeed, type MonsterSpec } from '../assets/monsters'
import { createRng, type Rng } from '../assets/textures/rng'
import { hideDistance } from '../engine/lod'
import { frameBox, type ShadowBox } from '../engine/shadowBoxes'

/** Altura da superfície abaixo de (x, y, z), ou null (vazio, fora do mapa). */
export type GroundHeight = (x: number, y: number, z: number) => number | null

export interface MonsterLayerOptions {
  /** Chamado em todo material dos monstros (sombras de voxel). */
  patchMaterial: (m: THREE.MeshLambertMaterial) => void
}

export interface MonsterInfo {
  id: number
  spec: MonsterSpec
  position: THREE.Vector3
}

export interface MonsterHit {
  id: number
  spec: MonsterSpec
  distance: number
  point: THREE.Vector3
}

type Mode = 'idle' | 'wander' | 'watch' | 'chase' | 'flee' | 'return'

interface Monster {
  id: number
  spec: MonsterSpec
  rig: MonsterRig
  home: THREE.Vector3
  yaw: number
  mode: Mode
  target: THREE.Vector3
  /** Segundos parado antes de vagar de novo. */
  wait: number
  /** Velocidade atual (m/s). */
  speed: number
  cooldown: number
  rng: Rng
  /** Altura do chão sob o monstro (null = ainda não sondado). */
  ground: number | null
  boxes: ShadowBox[]
  /** Vida atual (começa em stats.health). */
  hp: number
  /** Empurrão recebido (m/s, decai). */
  knock: THREE.Vector3
  /** Tempo do tremor de dor. */
  hurt: number
  /** Caminho atual (centros de célula: x0, z0, x1, z1...) e o próximo ponto. */
  path: number[]
  pathIdx: number
  /** Segundos até recalcular o caminho. */
  pathTimer: number
  /** Para onde o caminho foi calculado (recalcula se o alvo andar muito). */
  pathGoal: THREE.Vector3
  /** Ponto do caminho que o monstro está seguindo agora. */
  waypoint: THREE.Vector3
  /** Segundos fugindo para se recuperar (vida baixa); 0 = não está recuando. */
  retreat: number
}

/** Degrau máximo que um monstro sobe (m); voadores passam por cima do dobro. */
const STEP_UP = 0.6
/** Queda máxima que um andador aceita (não se joga de penhasco). */
const DROP_MAX = 1.6
/** Além disso (m) o monstro não anima nem refaz a sombra. */
const ANIM_FAR = 30

/** Raio (células) da busca de caminho em volta do monstro. */
const PATH_RADIUS = 16
/** Máximo de células expandidas por busca. */
const PATH_NODES = 700
/** Buscas de caminho por quadro (somando todos os monstros). */
const PATH_PER_FRAME = 2
/** Vida (fração) abaixo da qual o monstro recua para se recuperar. */
const RETREAT_HP = 0.3

const v = new THREE.Vector3()
const reachOut = { bodyH: 0, climb: 0, drop: 0 }

// ---------------------------------------------------------------- caminho (A*)

const W = PATH_RADIUS * 2 + 1
const N = W * W
/** Buffers reaproveitados entre buscas; `stamp` marca o que vale nesta busca. */
const stamp = new Uint32Array(N)
const gScore = new Float32Array(N)
const heightAt = new Float32Array(N)
const cameFrom = new Int32Array(N)
const closed = new Uint32Array(N)
let searchId = 0
const heapNode: number[] = []
const heapF: number[] = []

function heapPush(n: number, f: number) {
  let i = heapNode.length
  heapNode.push(n)
  heapF.push(f)
  while (i > 0) {
    const p = (i - 1) >> 1
    if (heapF[p] <= f) break
    heapNode[i] = heapNode[p]
    heapF[i] = heapF[p]
    i = p
  }
  heapNode[i] = n
  heapF[i] = f
}

function heapPop(): number {
  const top = heapNode[0]
  const lastN = heapNode.pop()!
  const lastF = heapF.pop()!
  const len = heapNode.length
  if (len > 0) {
    let i = 0
    for (;;) {
      const l = i * 2 + 1
      if (l >= len) break
      const r = l + 1
      const c = r < len && heapF[r] < heapF[l] ? r : l
      if (heapF[c] >= lastF) break
      heapNode[i] = heapNode[c]
      heapF[i] = heapF[c]
      i = c
    }
    heapNode[i] = lastN
    heapF[i] = lastF
  }
  return top
}

const NB = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]] as const

/**
 * A* em grade (x, z) sobre as células onde o monstro consegue ficar em pé.
 * Vizinha é andável se o chão nela (sondado à altura do corpo, a partir do
 * chão atual) não sobe mais que `climb` nem cai mais que `drop`. Diagonal só
 * se as duas laterais também forem (não corta quina de parede).
 * Sem chegar ao alvo (porta fechada, fora do raio), vai até a célula
 * explorada mais perto dele. Devolve centros de célula [x, z, x, z...] (sem a de partida).
 */
function findPath(
  sx: number, sz: number, sy: number, gx: number, gz: number,
  ground: GroundHeight, bodyH: number, climb: number, drop: number,
): number[] {
  searchId++
  heapNode.length = 0
  heapF.length = 0
  const cx0 = Math.floor(sx)
  const cz0 = Math.floor(sz)
  const tgx = Math.floor(gx)
  const tgz = Math.floor(gz)
  const idx = (x: number, z: number) => (x - cx0 + PATH_RADIUS) * W + (z - cz0 + PATH_RADIUS)
  const h = (x: number, z: number) => Math.hypot(x - tgx, z - tgz)
  const start = idx(cx0, cz0)
  stamp[start] = searchId
  gScore[start] = 0
  heightAt[start] = sy
  cameFrom[start] = -1
  heapPush(start, h(cx0, cz0))
  let best = start
  let bestH = h(cx0, cz0)
  let expanded = 0
  /** Altura do chão na vizinha vindo de uma célula com chão `from`, ou NaN se não dá para pisar. */
  const stand = (x: number, z: number, from: number) => {
    const g = ground(x + 0.5, from + bodyH, z + 0.5)
    if (g === null || g - from > climb || from - g > drop) return NaN
    return g
  }
  while (heapNode.length && expanded < PATH_NODES) {
    const cur = heapPop()
    if (closed[cur] === searchId) continue
    closed[cur] = searchId
    expanded++
    const x = Math.floor(cur / W) - PATH_RADIUS + cx0
    const z = (cur % W) - PATH_RADIUS + cz0
    const hc = h(x, z)
    if (hc < bestH) {
      bestH = hc
      best = cur
    }
    if (x === tgx && z === tgz) break
    const from = heightAt[cur]
    let okMask = 0
    for (let k = 0; k < 8; k++) {
      const [dx, dz] = NB[k]
      // Diagonal: só se as duas laterais deram certo
      if (k >= 4) {
        const ix = dx > 0 ? 0 : 1
        const iz = dz > 0 ? 2 : 3
        if (!(okMask & (1 << ix)) || !(okMask & (1 << iz))) continue
      }
      const nx = x + dx
      const nz = z + dz
      if (Math.abs(nx - cx0) > PATH_RADIUS || Math.abs(nz - cz0) > PATH_RADIUS) continue
      const n = idx(nx, nz)
      const hn = stand(nx, nz, from)
      if (Number.isNaN(hn)) continue
      okMask |= 1 << k
      if (closed[n] === searchId) continue
      const g = gScore[cur] + (k >= 4 ? Math.SQRT2 : 1) + Math.max(0, hn - from) * 0.5
      if (stamp[n] === searchId && g >= gScore[n]) continue
      stamp[n] = searchId
      gScore[n] = g
      heightAt[n] = hn
      cameFrom[n] = cur
      heapPush(n, g + h(nx, nz))
    }
  }
  const out: number[] = []
  for (let n = best; n !== start && n >= 0; n = cameFrom[n]) {
    out.push((n % W) - PATH_RADIUS + cz0 + 0.5, Math.floor(n / W) - PATH_RADIUS + cx0 + 0.5)
  }
  // Montado do fim para o começo (z, x invertidos): desvira
  out.reverse()
  return out
}

/** Diferença de ângulo em (-π, π]. */
function angleDiff(a: number, b: number) {
  let d = (a - b) % (Math.PI * 2)
  if (d > Math.PI) d -= Math.PI * 2
  if (d <= -Math.PI) d += Math.PI * 2
  return d
}

/**
 * Monstros vivos no mundo. IA simples (sem dano ainda — combate vem depois):
 * - vaga perto de onde nasceu, com pausas;
 * - vê o jogador dentro do alcance de visão: olha para ele;
 * - agressivo persegue até o alcance do ataque (e toca a animação de ataque);
 *   territorial só persegue de perto; arisco foge;
 * - longe demais de casa (coleira), desiste e volta;
 * - não sobe degrau > 0,6 m nem pula de mais de 1,6 m; voadores sobem o dobro,
 *   descem qualquer altura e pairam sobre o chão (a altura de voo é do rig).
 */
export class MonsterLayer {
  readonly group = new THREE.Group()
  /** Gancho para o combate futuro: chamado quando um monstro desfere um ataque. */
  onAttack?: (id: number, spec: MonsterSpec) => void
  /** Monstro levou golpe (som de dor); `killed` = morreu (já removido). */
  onHurt?: (id: number, spec: MonsterSpec, position: THREE.Vector3, killed: boolean) => void

  private monsters = new Map<number, Monster>()
  private nextId = 1
  /** Buscas de caminho que ainda cabem neste quadro. */
  private searchesLeft = 0
  private patchMaterial: (m: THREE.MeshLambertMaterial) => void

  constructor({ patchMaterial }: MonsterLayerOptions) {
    this.patchMaterial = patchMaterial
  }

  get count() {
    return this.monsters.size
  }

  /** Cria um monstro em `position` (pés no chão). Seed aleatória se omitida. Retorna o id. */
  spawn(position: THREE.Vector3, seed: number = randomMonsterSeed()): number {
    const id = this.nextId++
    const spec = generateMonster(seed)
    const rig = new MonsterRig(spec, { patchMaterial: this.patchMaterial })
    const rng = createRng(spec.seed ^ 0xa1)
    const yaw = rng() * Math.PI * 2
    rig.root.position.copy(position)
    rig.root.rotation.y = yaw
    rig.root.traverse((o) => (o.userData.monsterId = id))
    this.group.add(rig.root)
    this.monsters.set(id, {
      id,
      spec,
      rig,
      home: position.clone(),
      yaw,
      mode: 'idle',
      target: position.clone(),
      wait: 0.5 + rng() * 2,
      speed: 0,
      cooldown: 0,
      rng,
      ground: null,
      boxes: [],
      hp: spec.stats.health,
      knock: new THREE.Vector3(),
      hurt: 0,
      path: [],
      pathIdx: 0,
      pathTimer: 0,
      pathGoal: new THREE.Vector3(Infinity, 0, Infinity),
      waypoint: new THREE.Vector3(),
      retreat: 0,
    })
    return id
  }

  remove(id: number): boolean {
    const m = this.monsters.get(id)
    if (!m) return false
    this.group.remove(m.rig.root)
    m.rig.dispose()
    this.monsters.delete(id)
    return true
  }

  clear() {
    for (const id of [...this.monsters.keys()]) this.remove(id)
  }

  list(): MonsterInfo[] {
    return [...this.monsters.values()].map((m) => ({ id: m.id, spec: m.spec, position: m.rig.root.position.clone() }))
  }

  /**
   * Percorre os monstros sem alocar (posição viva: não guardar nem alterar).
   * `hunting` = perseguindo o jogador agora.
   */
  forEach(fn: (id: number, spec: MonsterSpec, position: THREE.Vector3, hunting: boolean, radius: number) => void) {
    for (const m of this.monsters.values()) fn(m.id, m.spec, m.rig.root.position, m.mode === 'chase', m.rig.radius)
  }

  /** Ficha e rig de um monstro (para HUD/combate). */
  get(id: number): { spec: MonsterSpec; rig: MonsterRig } | null {
    const m = this.monsters.get(id)
    return m ? { spec: m.spec, rig: m.rig } : null
  }

  update(dt: number, _time: number, playerPosition: THREE.Vector3, groundHeight: GroundHeight) {
    const step = Math.min(dt, 0.1)
    if (step <= 0) return
    this.searchesLeft = PATH_PER_FRAME
    for (const m of this.monsters.values()) {
      this.think(m, step, playerPosition, groundHeight)
      // Empurrão de golpe: desliza e para (sem atravessar parede: só se o chão continuar)
      if (m.knock.lengthSq() > 1e-4) {
        const p = m.rig.root.position
        const nx = p.x + m.knock.x * step
        const nz = p.z + m.knock.z * step
        const g = groundHeight(nx, p.y + 0.3, nz)
        if (g !== null && g - p.y < STEP_UP) {
          p.x = nx
          p.z = nz
        }
        m.knock.multiplyScalar(Math.exp(-step * 7))
      }
      if (m.hurt > 0) {
        m.hurt -= step
        // Tremor de dor: achata e estica rápido
        const k = Math.max(0, m.hurt) * 4
        m.rig.root.scale.set(1 + 0.12 * k, 1 - 0.15 * k, 1 + 0.12 * k)
      } else m.rig.root.scale.set(1, 1, 1)
    }
    this.separate(playerPosition, groundHeight)
    for (const m of this.monsters.values()) {
      const root = m.rig.root
      root.rotation.y = m.yaw
      const d = root.position.distanceTo(playerPosition)
      root.visible = d < hideDistance(m.rig.height)
      if (!root.visible || d > ANIM_FAR) continue
      m.rig.update(step)
      root.updateMatrixWorld(true)
      const boxes: ShadowBox[] = []
      root.traverse((o) => o instanceof THREE.Mesh && !o.userData.noShadow && boxes.push(frameBox([o], m.yaw)))
      m.boxes = boxes
    }
  }

  /** Caixas de sombra (uma por peça) dos monstros visíveis. */
  shadowBoxes(): ShadowBox[] {
    const out: ShadowBox[] = []
    for (const m of this.monsters.values()) if (m.rig.root.visible) out.push(...m.boxes)
    return out
  }

  raycast(raycaster: THREE.Raycaster): MonsterHit | null {
    for (const hit of raycaster.intersectObjects(this.group.children, true)) {
      const m = this.monsters.get(hit.object.userData.monsterId as number)
      if (m) return { id: m.id, spec: m.spec, distance: hit.distance, point: hit.point }
    }
    return null
  }

  /**
   * Golpe: a defesa absorve parte do dano, o empurrão diminui com o tamanho.
   * Quem apanha fica bravo (persegue), a não ser que seja arisco.
   * Retorna o dano aplicado e se morreu (já removido) — ou null se não existe.
   */
  damage(id: number, amount: number, push: THREE.Vector3): { dealt: number; killed: boolean; position: THREE.Vector3; spec: MonsterSpec } | null {
    const m = this.monsters.get(id)
    if (!m) return null
    const dealt = Math.max(1, Math.round(amount - m.spec.stats.defense * 0.5))
    m.hp -= dealt
    m.knock.addScaledVector(push, 1 / Math.max(0.6, m.rig.height))
    m.hurt = 0.25
    const killed = m.hp <= 0
    // Vida baixa: recua para se recuperar e volta depois
    if (!killed && m.retreat <= 0 && m.hp < m.spec.stats.health * RETREAT_HP) {
      m.retreat = 6 + m.rng() * 5
      m.pathTimer = 0
    }
    if (m.mode !== 'flee' && m.retreat <= 0) m.mode = m.spec.stats.temperament === 'skittish' ? 'flee' : 'chase'
    else if (m.retreat > 0) m.mode = 'flee'
    const position = m.rig.root.position.clone().setY(m.rig.root.position.y + m.rig.height * 0.5)
    if (killed) this.remove(id)
    this.onHurt?.(id, m.spec, position, killed)
    return { dealt, killed, position, spec: m.spec }
  }

  /** Vida atual / máxima (barra no HUD). */
  health(id: number): [number, number] | null {
    const m = this.monsters.get(id)
    return m ? [Math.max(0, m.hp), m.spec.stats.health] : null
  }

  dispose() {
    this.clear()
  }

  // --- IA ---

  private think(m: Monster, dt: number, player: THREE.Vector3, ground: GroundHeight) {
    const { stats } = m.spec
    const rig = m.rig
    const pos = rig.root.position
    if (m.ground === null) m.ground = ground(pos.x, pos.y + 0.5, pos.z) ?? pos.y

    const toPlayerX = player.x - pos.x
    const toPlayerZ = player.z - pos.z
    const dist = Math.hypot(toPlayerX, toPlayerZ)
    const yawToPlayer = Math.atan2(toPlayerX, toPlayerZ)
    const sees = dist < stats.sight && Math.abs(player.y - pos.y) < 4
    const fromHome = Math.hypot(pos.x - m.home.x, pos.z - m.home.z)
    const leash = stats.sight * 2 + 6
    m.cooldown -= dt

    // Recuando (vida baixa): foge e se recupera; acabado o tempo, volta a agir normalmente
    let retreating = false
    if (m.retreat > 0) {
      m.retreat -= dt
      m.hp = Math.min(stats.health * 0.7, Math.max(m.hp, m.hp + stats.health * 0.04 * dt))
      if (m.retreat <= 0) {
        m.mode = 'idle'
        m.wait = 0.5 + m.rng()
        m.pathTimer = 0
      } else {
        m.mode = 'flee'
        retreating = true
      }
    }

    // Decide o modo
    if (m.mode === 'return' && fromHome < 1.5) {
      m.mode = 'idle'
      m.wait = 1 + m.rng() * 2
    }
    if (!retreating && m.mode !== 'return' && fromHome > leash) m.mode = 'return'
    if (!retreating && m.mode !== 'return') {
      if (sees) {
        const t = stats.temperament
        if (t === 'aggressive' || (t === 'territorial' && dist < stats.sight * 0.4)) m.mode = 'chase'
        else if (t === 'skittish' && dist < stats.sight * 0.6) m.mode = 'flee'
        else m.mode = 'watch'
      } else if (m.mode === 'chase' || m.mode === 'watch' || m.mode === 'flee') {
        m.mode = 'idle'
        m.wait = 1 + m.rng() * 2
      }
    }

    let moveTo: THREE.Vector3 | null = null
    let pace = 0
    // Distância que o monstro mantém: atirador fica longe, corpo a corpo encosta
    const keep = stats.projectile ? Math.min(stats.attackRange, stats.sight) * 0.6 : rig.radius + 0.4 + stats.attackRange * 0.5
    switch (m.mode) {
      case 'chase':
        if (dist > keep) {
          moveTo = v.set(player.x, pos.y, player.z)
          pace = 1
        }
        if (m.cooldown <= 0 && dist <= (stats.projectile ? stats.attackRange : keep + 0.3)) {
          rig.attack()
          m.cooldown = 1.2 + m.rng() * 0.8
          this.onAttack?.(m.id, m.spec)
        }
        break
      case 'flee':
        // Recuando e já longe: para e se recupera (de olho no jogador)
        if (retreating && dist > stats.sight * 1.2) break
        // Foge para longe do jogador (o caminho contorna paredes; se o lugar
        // for parede, vai até onde der)
        moveTo = v.set(pos.x - (toPlayerX / (dist || 1)) * 7, pos.y, pos.z - (toPlayerZ / (dist || 1)) * 7)
        pace = 1
        break
      case 'return':
        moveTo = m.home
        pace = 0.6
        break
      case 'wander':
        if (Math.hypot(m.target.x - pos.x, m.target.z - pos.z) < 0.3) {
          m.mode = 'idle'
          m.wait = 1.5 + m.rng() * 3
        } else {
          moveTo = m.target
          pace = 0.4
        }
        break
      case 'idle':
        m.wait -= dt
        if (m.wait <= 0) {
          const r = (2 + m.spec.size * 1.5) * Math.sqrt(m.rng())
          const a = m.rng() * Math.PI * 2
          m.target.set(m.home.x + Math.sin(a) * r, m.home.y, m.home.z + Math.cos(a) * r)
          m.mode = 'wander'
        }
        break
      case 'watch':
        break
    }

    // Vira o corpo: para onde anda, ou devagar para o jogador quando só vigia
    let speed = 0
    // Perseguir, voltar e fugir seguem um caminho pela grade (contorna parede, passa por porta)
    const pathing = moveTo !== null && (m.mode === 'chase' || m.mode === 'return' || m.mode === 'flee')
    if (moveTo && pathing) moveTo = this.navigate(m, moveTo, dt, ground)
    if (moveTo) {
      let wx = moveTo.x - pos.x
      let wz = moveTo.z - pos.z
      const wl = Math.hypot(wx, wz) || 1
      wx /= wl
      wz /= wl
      // Multidão: desvia dos outros monstros por perto (não se empilham no corredor)
      this.avoid(m, wx, wz)
      const want = Math.atan2(wx + this.ax, wz + this.az)
      const diff = angleDiff(want, m.yaw)
      m.yaw += Math.sign(diff) * Math.min(Math.abs(diff), dt * 4)
      // Só anda quando já está mais ou menos de frente
      speed = stats.speed * pace * Math.max(0, Math.cos(diff))
      const stepLen = speed * dt
      if (stepLen > 0) {
        const sx = Math.sin(m.yaw)
        const sz = Math.cos(m.yaw)
        const ahead = this.standAt(m, pos.x + sx * (stepLen + rig.radius), pos.z + sz * (stepLen + rig.radius), ground)
        let next = ahead === null ? null : this.standAt(m, pos.x + sx * stepLen, pos.z + sz * stepLen, ground)
        let mx = sx * stepLen
        let mz = sz * stepLen
        // Bateu de quina: escorrega ao longo da parede (só no eixo que dá)
        if (next === null && pathing) {
          const r = rig.radius
          const ex = Math.sign(sx) * (Math.abs(mx) + r)
          const ez = Math.sign(sz) * (Math.abs(mz) + r)
          const gx = Math.abs(sx) > 0.2 && this.standAt(m, pos.x + ex, pos.z, ground) !== null ? this.standAt(m, pos.x + mx, pos.z, ground) : null
          if (gx !== null) {
            next = gx
            mz = 0
          } else {
            const gz = Math.abs(sz) > 0.2 && this.standAt(m, pos.x, pos.z + ez, ground) !== null ? this.standAt(m, pos.x, pos.z + mz, ground) : null
            if (gz !== null) {
              next = gz
              mx = 0
            }
          }
        }
        if (next === null) {
          // Parede, degrau alto ou buraco: desiste deste rumo
          speed = 0
          if (pathing) {
            m.pathTimer = Math.min(m.pathTimer, 0.15)
            // Casa inalcançável (bloco construído no caminho): a casa passa a ser aqui
            if (m.mode === 'return' && (m.wait -= dt) < -3) {
              m.home.copy(pos)
              m.wait = 0
            }
          } else if (m.mode === 'wander') {
            m.mode = 'idle'
            m.wait = 0.5 + m.rng()
          }
        } else {
          pos.x += mx
          pos.z += mz
          m.ground = next
        }
      }
    } else if (sees && (m.mode === 'watch' || m.mode === 'chase')) {
      const diff = angleDiff(yawToPlayer, m.yaw)
      if (Math.abs(diff) > 0.6) m.yaw += Math.sign(diff) * Math.min(Math.abs(diff), dt * 2)
    }
    m.speed = speed
    m.yaw = angleDiff(m.yaw, 0)

    // Assenta no chão (cai/sobe suave)
    pos.y += (m.ground - pos.y) * Math.min(1, dt * 12)

    rig.walk += ((speed > 0.05 ? 1 : 0) - rig.walk) * (1 - Math.exp(-dt * 8))
    rig.moveSpeed = speed
    rig.lookYaw = sees && m.mode !== 'flee' ? angleDiff(yawToPlayer, m.yaw) : null
  }

  /** Altura do chão onde o monstro pode pisar em (x, z), ou null se não pode. */
  private standAt(m: Monster, x: number, z: number, ground: GroundHeight): number | null {
    const base = m.ground ?? m.rig.root.position.y
    const flies = m.spec.stats.flies
    // Sonda à altura do corpo: pega parede (o "chão" sob a sonda fica alto demais)
    const { bodyH } = this.reach(m)
    const top = ground(x, base + bodyH, z)
    const climb = flies ? STEP_UP * 2 : STEP_UP
    if (top === null || top > base + climb) return null
    if (!flies && top < base - DROP_MAX) return null
    return top
  }

  /** Altura de sonda do corpo (pega parede) e quanto sobe/desce. */
  private reach(m: Monster) {
    const flies = m.spec.stats.flies
    // Objeto reaproveitado (lido na hora por quem chama)
    reachOut.bodyH = Math.min(1.5, Math.max(0.7, (m.rig.height - m.rig.hover) * 0.8))
    // Degrau máximo do caminho: o do passo (nunca mais de 1 bloco)
    reachOut.climb = Math.min(1, flies ? STEP_UP * 2 : STEP_UP)
    reachOut.drop = flies ? 50 : DROP_MAX
    return reachOut
  }

  /**
   * Próximo ponto rumo a `goal`: em linha reta se o chão deixa, senão pelo
   * caminho do A* (recalculado de tempos em tempos, ou se o alvo andou; poucas
   * buscas por quadro no total).
   */
  private navigate(m: Monster, goal: THREE.Vector3, dt: number, ground: GroundHeight): THREE.Vector3 {
    const pos = m.rig.root.position
    m.pathTimer -= dt
    const moved = Math.hypot(goal.x - m.pathGoal.x, goal.z - m.pathGoal.z) > 1.5
    if ((m.pathTimer <= 0 || moved || m.pathIdx >= m.path.length) && this.searchesLeft > 0) {
      this.searchesLeft--
      m.pathTimer = 0.7 + m.rng() * 0.5
      m.pathGoal.copy(goal)
      m.pathIdx = 0
      if (this.straight(m, goal, ground)) m.path = [goal.x, goal.z]
      else {
        const { bodyH, climb, drop } = this.reach(m)
        m.path = findPath(pos.x, pos.z, m.ground ?? pos.y, goal.x, goal.z, ground, bodyH, climb, drop)
        // Caminho até a célula do alvo: o último ponto é o próprio alvo
        if (m.path.length >= 2 && Math.floor(m.path[m.path.length - 2]) === Math.floor(goal.x) && Math.floor(m.path[m.path.length - 1]) === Math.floor(goal.z)) {
          m.path[m.path.length - 2] = goal.x
          m.path[m.path.length - 1] = goal.z
        }
      }
    }
    // Avança os pontos já alcançados
    while (m.pathIdx < m.path.length && Math.hypot(m.path[m.pathIdx] - pos.x, m.path[m.pathIdx + 1] - pos.z) < 0.35) m.pathIdx += 2
    if (m.pathIdx >= m.path.length) return goal
    return m.waypoint.set(m.path[m.pathIdx], pos.y, m.path[m.pathIdx + 1])
  }

  /** Dá para ir em linha reta até `goal` (amostras a cada ~0,5 m, como o passo faria)? */
  private straight(m: Monster, goal: THREE.Vector3, ground: GroundHeight): boolean {
    const pos = m.rig.root.position
    const dx = goal.x - pos.x
    const dz = goal.z - pos.z
    const len = Math.hypot(dx, dz)
    if (len > PATH_RADIUS) return false
    const { bodyH, climb, drop } = this.reach(m)
    const n = Math.ceil(len / 0.5)
    let h = m.ground ?? pos.y
    // Laterais (raio do corpo) também: não raspa quina
    const r = Math.min(0.45, m.rig.radius)
    const px = (-dz / (len || 1)) * r
    const pz = (dx / (len || 1)) * r
    for (let i = 1; i <= n; i++) {
      const t = i / n
      const x = pos.x + dx * t
      const z = pos.z + dz * t
      for (let s = -1; s <= 1; s++) {
        const g = ground(x + px * s, h + bodyH, z + pz * s)
        if (g === null || g - h > climb || h - g > drop) return false
        if (s === 0) h = g
      }
    }
    return true
  }

  /** Desvio dos vizinhos (resultado em ax/az, somar à direção desejada). */
  private ax = 0
  private az = 0
  private avoid(m: Monster, wx: number, wz: number) {
    const p = m.rig.root.position
    let ax = 0
    let az = 0
    for (const o of this.monsters.values()) {
      if (o === m) continue
      const q = o.rig.root.position
      const dx = p.x - q.x
      const dz = p.z - q.z
      const R = (m.rig.radius + o.rig.radius) * 1.5 + 0.3
      const d2 = dx * dx + dz * dz
      if (d2 >= R * R || d2 < 1e-6 || Math.abs(q.y - p.y) > 2) continue
      const d = Math.sqrt(d2)
      // Só desvia de quem está na frente (o de trás que se vire)
      if (dx * wx + dz * wz > d * 0.3) continue
      const k = (1 - d / R) * 1.4
      ax += (dx / d) * k
      az += (dz / d) * k
    }
    this.ax = ax
    this.az = az
  }

  /** Monstros não se atravessam nem entram no jogador (sem empurrar para dentro da parede). */
  private separate(player: THREE.Vector3, ground: GroundHeight) {
    const list = [...this.monsters.values()]
    for (let i = 0; i < list.length; i++) {
      const ma = list[i]
      const a = ma.rig
      const pa = a.root.position
      for (let j = i + 1; j < list.length; j++) {
        const mb = list[j]
        const b = mb.rig
        const pb = b.root.position
        const dx = pb.x - pa.x
        const dz = pb.z - pa.z
        const d = Math.hypot(dx, dz)
        const min = (a.radius + b.radius) * 0.8
        if (d >= min || d < 1e-4 || Math.abs(pb.y - pa.y) > 2) continue
        const push = (min - d) / 2 / d
        this.shove(ma, -dx * push, -dz * push, ground)
        this.shove(mb, dx * push, dz * push, ground)
      }
      const dx = pa.x - player.x
      const dz = pa.z - player.z
      const d = Math.hypot(dx, dz)
      const min = a.radius * 0.8 + 0.3
      if (d < min && d > 1e-4 && Math.abs(player.y - pa.y) < 2) this.shove(ma, (dx / d) * (min - d), (dz / d) * (min - d), ground)
    }
  }

  /** Desloca o monstro só se o chão lá aceitar (empurrão não atravessa parede). */
  private shove(m: Monster, dx: number, dz: number, ground: GroundHeight) {
    const p = m.rig.root.position
    const g = this.standAt(m, p.x + dx, p.z + dz, ground)
    if (g === null) return
    p.x += dx
    p.z += dz
    m.ground = g
  }
}
