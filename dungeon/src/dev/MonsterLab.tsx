import {
  Biohazard,
  Bone,
  Crosshair,
  Dices,
  Droplets,
  Dumbbell,
  Eye,
  Feather,
  Flame,
  Footprints,
  Gauge,
  Hand,
  Heart,
  Pause,
  PersonStanding,
  Radar,
  RotateCw,
  Ruler,
  Shield,
  Shuffle,
  Skull,
  Snowflake,
  Spline,
  Swords,
  Zap,
  type LucideIcon,
} from 'lucide-react'
import { useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import * as THREE from 'three'
import {
  ATTACK_LABELS,
  DANGER_COLORS,
  ELEMENT_LABELS,
  generateMonster,
  MonsterRig,
  PATTERN_LABELS,
  PLAN_LABELS,
  PROJECTILE_LABELS,
  randomMonsterSeed,
  SKIN_LABELS,
  TEMPERAMENT_LABELS,
  type Element,
  type MonsterSpec,
} from '../assets/monsters'
import type { RGB } from '../assets/textures/lib'
import { createFurniturePreview } from './furniturePreview'
import { Button, Segmented } from './ui'

type Pose = 'idle' | 'walk' | 'attack'

const GALLERY = 10

const ELEMENT_ICONS: Record<Element, LucideIcon> = { none: Bone, fire: Flame, ice: Snowflake, poison: Biohazard }

/** Monta o rig (sem patch: prévia) centralizado na origem e mede a caixa. */
function buildRig(seed: number) {
  const rig = new MonsterRig(generateMonster(seed))
  rig.root.updateMatrixWorld(true)
  const box = new THREE.Box3().setFromObject(rig.root)
  const c = box.getCenter(new THREE.Vector3())
  rig.root.position.set(-c.x, 0, -c.z)
  const s = box.getSize(new THREE.Vector3())
  const size = [Math.max(0.3, s.x), Math.max(0.3, box.max.y), Math.max(0.3, s.z)] as const
  return { rig, size }
}

const thumbs = new Map<number, string>()

/** Miniatura estática (data URL) de um monstro. */
function monsterThumb(seed: number, px = 96): string {
  const hit = thumbs.get(seed)
  if (hit) return hit
  const { rig, size } = buildRig(seed)
  rig.update(0.4)
  const c = document.createElement('canvas')
  c.width = c.height = px
  const p = createFurniturePreview({ id: `monster:${seed}`, size, build: () => ({ root: rig.root }) })
  p.frame(0.7, 0)
  p.draw(c.getContext('2d')!)
  const url = c.toDataURL()
  p.dispose()
  rig.dispose()
  thumbs.set(seed, url)
  return url
}

const rgb = (c: RGB) => `rgb(${c.map((v) => Math.round(v)).join(',')})`

/**
 * Laboratório de monstros: cada seed gera um bicho (corpo, textura, ficha e
 * nome). Dá para sortear, ver andando/atacando e comparar com outros.
 */
export default function MonsterLab() {
  const [seed, setSeed] = useState(randomMonsterSeed)
  const [pose, setPose] = useState<Pose>('idle')
  const [spin, setSpin] = useState(true)
  const [gallery, setGallery] = useState(() => Array.from({ length: GALLERY }, randomMonsterSeed))
  const spec = useMemo(() => generateMonster(seed), [seed])

  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, padding: 16, alignItems: 'flex-start' }}>
      <section className="ui-card" style={{ width: 360 }}>
        <Preview seed={seed} pose={pose} spin={spin} />
        <div className="ui-card__actions" style={{ marginTop: 8 }}>
          <Segmented
            value={pose}
            onChange={setPose}
            options={[
              { value: 'idle', label: 'Parado', icon: PersonStanding },
              { value: 'walk', label: 'Andando', icon: Footprints },
              { value: 'attack', label: 'Atacando', icon: Swords },
            ]}
          />
          <Button icon={spin ? Pause : RotateCw} onClick={() => setSpin(!spin)} title={spin ? 'Parar giro' : 'Girar'} />
        </div>
      </section>

      <section className="ui-card" style={{ flex: '1 1 340px', maxWidth: 600 }}>
        <Sheet spec={spec} />
        <div className="ui-card__actions" style={{ marginTop: 10 }}>
          <Button icon={Dices} onClick={() => setSeed(randomMonsterSeed())}>
            Sortear
          </Button>
          <label className="ui-card__meta" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            seed
            <input
              type="number"
              value={seed}
              min={0}
              onChange={(e) => {
                const n = Number(e.target.value)
                if (Number.isFinite(n) && n >= 0) setSeed(Math.floor(n))
              }}
              style={{
                width: 120,
                font: 'inherit',
                color: 'var(--ui-text)',
                background: 'var(--ui-bg)',
                border: '1px solid var(--ui-line-strong)',
                borderRadius: 3,
                padding: '2px 4px',
              }}
            />
          </label>
        </div>
      </section>

      <section className="ui-card" style={{ flex: '1 1 100%' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <strong>Outros monstros</strong>
          <span className="ui-card__meta">clique para ver a ficha</span>
          <div style={{ flex: 1 }} />
          <Button icon={Shuffle} onClick={() => setGallery(Array.from({ length: GALLERY }, randomMonsterSeed))}>
            Sortear outros
          </Button>
        </div>
        <div className="ui-grid" style={{ '--card-w': '130px', padding: '10px 0 0' } as CSSProperties}>
          {gallery.map((s) => (
            <Thumb key={s} seed={s} active={s === seed} onPick={setSeed} />
          ))}
        </div>
      </section>
    </div>
  )
}

/** Monstro girando com o esqueleto animado; só desenha quando está na tela. */
function Preview({ seed, pose, spin }: { seed: number; pose: Pose; spin: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const state = useRef({ pose, spin })
  state.current = { pose, spin }

  useEffect(() => {
    const canvas = ref.current!
    const ctx = canvas.getContext('2d')!
    const { rig, size } = buildRig(seed)
    const p = createFurniturePreview({ id: `monster:${seed}`, size, build: () => ({ root: rig.root }) })
    let angle = 0.7
    let last = performance.now()
    let raf = 0
    let visible = true
    let nextAttack = 0.3
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting))
    io.observe(canvas)
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop)
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      if (!visible) return
      const s = state.current
      rig.walk += ((s.pose === 'walk' ? 1 : 0) - rig.walk) * (1 - Math.exp(-dt * 8))
      rig.moveSpeed = rig.spec.stats.speed * 0.6
      if (s.pose === 'attack' && (nextAttack -= dt) <= 0) {
        rig.attack()
        nextAttack = 1.1
      }
      rig.update(dt)
      if (s.spin) angle += dt * 0.5
      p.frame(angle, now / 1000)
      p.draw(ctx)
    }
    raf = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      p.dispose()
      rig.dispose()
    }
  }, [seed])

  return <canvas ref={ref} width={160} height={160} className="pixelated" />
}

function DangerBadge({ spec }: { spec: MonsterSpec }) {
  const { danger, dangerLabel } = spec.stats
  const color = DANGER_COLORS[danger]
  return (
    <span
      title={`Perigo ${danger} de 5`}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 4,
        padding: '1px 8px',
        borderRadius: 10,
        border: `1px solid ${color}`,
        color,
        fontWeight: 'bold',
      }}
    >
      {Array.from({ length: 5 }, (_, i) => (
        <Skull key={i} size={12} aria-hidden style={{ opacity: i < danger ? 1 : 0.2 }} />
      ))}
      {dangerLabel}
    </span>
  )
}

function StatBar({ icon: Icon, label, value, max, unit = '', color }: { icon: LucideIcon; label: string; value: number; max: number; unit?: string; color: string }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '18px 92px 1fr 64px', alignItems: 'center', gap: 6 }}>
      <Icon size={13} aria-hidden />
      <span>{label}</span>
      <div style={{ height: 8, background: 'var(--ui-raised)', border: '1px solid var(--ui-line)', borderRadius: 2 }}>
        <div style={{ width: `${Math.min(100, (value / max) * 100)}%`, height: '100%', background: color }} />
      </div>
      <span style={{ textAlign: 'right' }}>
        {value}
        {unit}
      </span>
    </div>
  )
}

function Trait({ icon: Icon, label, children }: { icon: LucideIcon; label: string; children: ReactNode }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 6, minWidth: 0 }}>
      <Icon size={13} aria-hidden style={{ flex: 'none', color: 'var(--ui-muted)' }} />
      <span className="ui-card__meta">{label}</span>
      <span>{children}</span>
    </div>
  )
}

/** Ficha: nome, perigo, números e traços. */
function Sheet({ spec }: { spec: MonsterSpec }) {
  const s = spec.stats
  const color = DANGER_COLORS[s.danger]
  const ElementIcon = ELEMENT_ICONS[spec.element]
  const yes = (b: boolean) => (b ? 'sim' : 'não')
  return (
    <div>
      <div style={{ fontSize: 16, fontWeight: 'bold', color: 'var(--ui-accent)' }}>{spec.name}</div>
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8, marginTop: 4 }}>
        <DangerBadge spec={spec} />
        <span className="ui-card__meta">
          {PLAN_LABELS[spec.plan]} · {TEMPERAMENT_LABELS[s.temperament].toLowerCase()} · seed {spec.seed}
        </span>
      </div>

      <div style={{ display: 'grid', gap: 4, marginTop: 12 }}>
        <StatBar icon={Heart} label="Vida" value={s.health} max={250} color={color} />
        <StatBar icon={Dumbbell} label="Força" value={s.strength} max={20} color={color} />
        <StatBar icon={Swords} label="Dano" value={s.damage} max={20} color={color} />
        <StatBar icon={Shield} label="Defesa" value={s.defense} max={20} color={color} />
        <StatBar icon={Zap} label="Velocidade" value={s.speed} max={5} unit=" m/s" color={color} />
        <StatBar icon={Radar} label="Visão" value={s.sight} max={16} unit=" m" color={color} />
        <StatBar icon={Crosshair} label="Alcance" value={s.attackRange} max={12} unit=" m" color={color} />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(170px, 1fr))', gap: '4px 12px', marginTop: 12 }}>
        <Trait icon={Ruler} label="Tamanho">
          {spec.size.toFixed(2)} m{spec.bulk > 1.15 ? ', troncudo' : spec.bulk < 0.9 ? ', magro' : ''}
        </Trait>
        <Trait icon={Eye} label="Olhos">
          {spec.eyes}
        </Trait>
        <Trait icon={Footprints} label="Pernas">
          {spec.legs}
        </Trait>
        <Trait icon={Hand} label={spec.plan === 'arachnid' ? 'Pinças' : 'Braços'}>
          {spec.arms}
        </Trait>
        {spec.tentacles > 0 && (
          <Trait icon={Spline} label="Tentáculos">
            {spec.tentacles}
          </Trait>
        )}
        <Trait icon={Feather} label="Voa">
          {spec.wings ? 'sim (asas)' : spec.plan === 'floater' ? 'levita' : 'não'}
        </Trait>
        <Trait icon={Spline} label="Cauda">
          {yes(spec.tail)}
        </Trait>
        <Trait icon={Bone} label="Chifres">
          {spec.horns}
          {spec.spikes ? ' + espinhos' : ''}
        </Trait>
        <Trait icon={Shield} label="Pele">
          {SKIN_LABELS[spec.skin]}, {PATTERN_LABELS[spec.pattern]}
        </Trait>
        <Trait icon={ElementIcon} label="Elemento">
          {ELEMENT_LABELS[spec.element]}
        </Trait>
        <Trait icon={Swords} label="Ataque">
          {ATTACK_LABELS[s.attack]}
        </Trait>
        <Trait icon={s.projectile === 'venomSpit' ? Droplets : Crosshair} label="Projétil">
          {s.projectile ? PROJECTILE_LABELS[s.projectile] : 'não'}
        </Trait>
        <Trait icon={Gauge} label="Perigo">
          {s.danger}/5
        </Trait>
      </div>

      <div style={{ display: 'flex', gap: 4, alignItems: 'center', marginTop: 10 }}>
        <span className="ui-card__meta">paleta</span>
        {(['base', 'accent', 'light', 'bone', 'eye', 'sclera'] as const).map((k) => (
          <span
            key={k}
            title={k}
            style={{ width: 14, height: 14, borderRadius: 2, border: '1px solid var(--ui-line)', background: rgb(spec.palette[k]) }}
          />
        ))}
      </div>
    </div>
  )
}

function Thumb({ seed, active, onPick }: { seed: number; active: boolean; onPick: (s: number) => void }) {
  const spec = useMemo(() => generateMonster(seed), [seed])
  const url = useMemo(() => monsterThumb(seed), [seed])
  const color = DANGER_COLORS[spec.stats.danger]
  return (
    <figure
      className="ui-card"
      onClick={() => onPick(seed)}
      title={`seed ${seed}`}
      style={{ cursor: 'pointer', outline: active ? '2px solid var(--ui-accent)' : undefined, outlineOffset: 1 }}
    >
      <img src={url} className="pixelated" alt={spec.name} />
      <figcaption style={{ marginTop: 4 }}>
        <div style={{ fontWeight: 'bold', lineHeight: 1.25 }}>{spec.name}</div>
        <div style={{ color, display: 'flex', alignItems: 'center', gap: 4 }}>
          <Skull size={11} aria-hidden /> {spec.stats.danger} · {spec.stats.dangerLabel}
        </div>
      </figcaption>
    </figure>
  )
}
