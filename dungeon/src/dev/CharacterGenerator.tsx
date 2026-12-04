import { Dices, Footprints, Pause, PersonStanding, RotateCw, Undo2, Wind } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Humanoid } from '../assets/characters/humanoid'
import { faceRect, PARTS, SKIN_SIZE, type BodyPart } from '../assets/characters/skinLayout'
import { getTexture, renderMaps, variantSeed } from '../assets/textures'
import { createFurniturePreview } from './furniturePreview'
import { Button, Checkbox, Segmented } from './ui'

const SKIN = 'villager-skin'
/** Variante usada no corpo do jogador (world/PlayerBody via SandboxPage). */
const PLAYER_VARIANT = 2

type Pose = 'idle' | 'walk' | 'run'
const POSES: Record<Pose, { walk: number; stepRate: number }> = {
  idle: { walk: 0, stepRate: 1.7 },
  walk: { walk: 1, stepRate: 3.2 },
  run: { walk: 1, stepRate: 5.7 },
}

const PART_LABELS: Record<BodyPart, string> = {
  head: 'cabeça',
  body: 'tronco',
  armR: 'braço D',
  armL: 'braço E',
  legR: 'perna D',
  legL: 'perna E',
  footR: 'pé D',
  footL: 'pé E',
}

/**
 * Gerador de rostos e roupas: a pele do aldeão é procedural, cada variante
 * sorteia pele, cabelo, barba, túnica, calça e botas. O jogo usa as variantes
 * 0–7; o dado mostra outras combinações da mesma receita.
 */
export default function CharacterGenerator() {
  const def = getTexture(SKIN)
  const inGame = def.variants ?? 1
  const [variant, setVariant] = useState(PLAYER_VARIANT)
  const [pose, setPose] = useState<Pose>('idle')
  const [spin, setSpin] = useState(true)
  const [showParts, setShowParts] = useState(true)
  const skinId = `${SKIN}:${variant}`

  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, padding: 16, alignItems: 'flex-start' }}>
      <section className="ui-card" style={{ width: 340 }}>
        <Preview skinId={skinId} pose={pose} spin={spin} />
        <div className="ui-card__actions" style={{ marginTop: 8 }}>
          <Segmented
            value={pose}
            onChange={setPose}
            options={[
              { value: 'idle', label: 'Parado', icon: PersonStanding },
              { value: 'walk', label: 'Andando', icon: Footprints },
              { value: 'run', label: 'Correndo', icon: Wind },
            ]}
          />
          <Button icon={spin ? Pause : RotateCw} onClick={() => setSpin(!spin)} title={spin ? 'Parar giro' : 'Girar'} />
        </div>
      </section>

      <section className="ui-card" style={{ flex: '1 1 320px', maxWidth: 560 }}>
        <strong>Variante {variant}</strong>
        <span className="ui-card__meta">
          {' '}
          · {skinId} · seed {variantSeed(def, variant)}
          {variant === PLAYER_VARIANT && ' · corpo do jogador'}
          {variant >= inGame && ' · fora do jogo'}
        </span>
        <div className="ui-card__actions">
          <Button icon={Dices} onClick={() => setVariant(inGame + Math.floor(Math.random() * 9000))}>
            Sortear
          </Button>
          <Button icon={Undo2} onClick={() => setVariant(PLAYER_VARIANT)} disabled={variant === PLAYER_VARIANT}>
            Jogador
          </Button>
        </div>

        <div style={{ marginTop: 12 }} className="ui-card__meta">
          Variantes no jogo
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 4 }}>
          {Array.from({ length: inGame }, (_, i) => (
            <FaceThumb key={i} variant={i} active={variant === i} onPick={setVariant} />
          ))}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 14 }}>
          <span className="ui-card__meta">Atlas da pele (64×64)</span>
          <Checkbox checked={showParts} onChange={setShowParts}>
            mostrar partes
          </Checkbox>
        </div>
        <Atlas variant={variant} showParts={showParts} />
      </section>
    </div>
  )
}

/** Boneco girando com o esqueleto animado. */
function Preview({ skinId, pose, spin }: { skinId: string; pose: Pose; spin: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const state = useRef({ pose, spin })
  state.current = { pose, spin }

  useEffect(() => {
    const ctx = ref.current!.getContext('2d')!
    let rig: Humanoid | null = null
    const p = createFurniturePreview({
      id: `character:${skinId}`,
      size: [0.6, 1.8, 0.6],
      build: (material) => {
        rig = new Humanoid(material, skinId)
        return { root: rig.root }
      },
    })
    let angle = 0.5
    let last = performance.now()
    let raf = 0
    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      const { walk, stepRate } = POSES[state.current.pose]
      if (rig) {
        // Mistura suave entre parado e andando, como no jogo
        rig.walk += (walk - rig.walk) * (1 - Math.exp(-dt * 8))
        rig.stepRate = stepRate
        rig.update(dt)
      }
      if (state.current.spin) angle += dt * 0.6
      p.frame(angle, now / 1000)
      p.draw(ctx)
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(raf)
      p.dispose()
    }
  }, [skinId])

  return <canvas ref={ref} width={128} height={128} className="pixelated" />
}

/** Rosto (frente da cabeça) de uma variante; clicar escolhe. */
function FaceThumb({ variant, active, onPick }: { variant: number; active: boolean; onPick: (v: number) => void }) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const def = getTexture(SKIN)
    const atlas = renderMaps(def, variantSeed(def, variant)).color
    const r = faceRect(PARTS.head, 'front')
    const ctx = ref.current!.getContext('2d')!
    ctx.clearRect(0, 0, 8, 8)
    ctx.drawImage(atlas, r.x, r.y, r.w, r.h, 0, 0, 8, 8)
  }, [variant])
  return (
    <canvas
      ref={ref}
      width={8}
      height={8}
      title={`variante ${variant}`}
      onClick={() => onPick(variant)}
      className="pixelated"
      style={{
        width: 44,
        height: 44,
        cursor: 'pointer',
        borderRadius: 3,
        outline: active ? '2px solid var(--ui-accent)' : '1px solid var(--ui-line)',
        outlineOffset: 1,
      }}
    />
  )
}

/** O atlas inteiro ampliado, com o contorno e o nome de cada parte. */
function Atlas({ variant, showParts }: { variant: number; showParts: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const S = 4
  useEffect(() => {
    const def = getTexture(SKIN)
    const atlas = renderMaps(def, variantSeed(def, variant)).color
    const ctx = ref.current!.getContext('2d')!
    const N = SKIN_SIZE * S
    ctx.imageSmoothingEnabled = false
    ctx.fillStyle = '#050403'
    ctx.fillRect(0, 0, N, N)
    ctx.drawImage(atlas, 0, 0, N, N)
    if (!showParts) return
    ctx.font = '10px "Courier New", monospace'
    for (const part of Object.keys(PARTS) as BodyPart[]) {
      const p = PARTS[part]
      const w = 2 * (p.w + p.d) * S
      ctx.strokeStyle = 'rgba(224,168,74,0.85)'
      ctx.lineWidth = 1
      for (const face of ['top', 'bottom', 'right', 'front', 'left', 'back'] as const) {
        const r = faceRect(p, face)
        ctx.strokeRect(r.x * S + 0.5, r.y * S + 0.5, r.w * S - 1, r.h * S - 1)
      }
      ctx.fillStyle = 'rgba(0,0,0,0.65)'
      const label = PART_LABELS[part]
      const tw = ctx.measureText(label).width + 6
      const lx = p.ox * S + 1
      const ly = p.oy * S + 1
      if (w > tw) {
        ctx.fillRect(lx, ly, tw, 13)
        ctx.fillStyle = '#f4dca8'
        ctx.fillText(label, lx + 3, ly + 10)
      }
    }
  }, [variant, showParts])
  return <canvas ref={ref} width={SKIN_SIZE * S} height={SKIN_SIZE * S} style={{ width: 256, height: 256, display: 'block', marginTop: 6, borderRadius: 3 }} />
}
