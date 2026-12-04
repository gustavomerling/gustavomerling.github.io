import {
  Armchair,
  Box,
  Bug,
  Dices,
  DoorOpen,
  Eye,
  Flame,
  Grid3x3,
  Image,
  Lamp,
  Mountain,
  Package,
  Palette,
  Pause,
  RotateCcw,
  RotateCw,
  Sun,
  Users,
} from 'lucide-react'
import { useEffect, useRef, useState, type CSSProperties, type RefObject } from 'react'
import {
  CATEGORY_LABELS,
  DEFAULT_RELIEF,
  renderMaps,
  textures,
  variantSeed,
  type TextureCategory,
  type TextureDef,
} from '../assets/textures'
import { renderSpriteSheet, sprites, type SpriteDef } from '../assets/sprites'
import { MOUNT_LABELS, props, type PropDef } from '../assets/props'
import {
  BLOCKING_LABELS,
  FURNITURE_CATEGORY_LABELS,
  furniture,
  type FurnitureCategory,
  type FurnitureDef,
} from '../assets/furniture'
import { ITEM_CATEGORY_LABELS, items, type ItemCategory, type ItemDef } from '../assets/items'
import CharacterGenerator from './CharacterGenerator'
import MonsterLab from './MonsterLab'
import { createFurniturePreview, createItemPreview } from './furniturePreview'
import { spriteThumb } from './thumbs'
import { Button, Checkbox, Chips, Segmented, Tabs, type TabDef } from './ui'

type ViewMode = 'color' | 'height' | 'normal' | 'lit'

type Tab = 'textures' | 'furniture' | 'items' | 'characters' | 'monsters' | 'sprites' | 'props'
const TABS: TabDef<Tab>[] = [
  { value: 'textures', label: 'Texturas', icon: Image, count: textures.length },
  { value: 'furniture', label: 'Móveis', icon: Armchair, count: furniture.length },
  { value: 'items', label: 'Objetos', icon: Package, count: items.length },
  { value: 'characters', label: 'Personagens', icon: Users },
  { value: 'monsters', label: 'Monstros', icon: Bug },
  { value: 'sprites', label: 'Sprites', icon: Flame, count: sprites.length },
  { value: 'props', label: 'Props', icon: Lamp, count: props.length },
]

/** A aba fica no endereço (#moveis...): recarregar ou mandar o link abre no mesmo lugar. */
function useHashTab(): [Tab, (t: Tab) => void] {
  const read = () => {
    const h = location.hash.slice(1) as Tab
    return TABS.some((t) => t.value === h) ? h : 'textures'
  }
  const [tab, setTab] = useState<Tab>(read)
  useEffect(() => {
    const on = () => setTab(read())
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  const change = (t: Tab) => {
    history.replaceState(null, '', `#${t}`)
    setTab(t)
  }
  return [tab, change]
}

/** Lista as categorias de uma coleção com contagem, para os filtros. */
function categoryOptions<C extends string, D extends { category: C }>(labels: Record<C, string>, list: D[]) {
  return (Object.keys(labels) as C[]).map((c) => ({ value: c, label: labels[c], count: list.filter((d) => d.category === c).length }))
}

const fill: CSSProperties = { position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column' }
const scroll: CSSProperties = { flex: 1, minHeight: 0, overflow: 'auto' }

/** Biblioteca de assets do jogo, em abas: uma coleção por vez, filtrada por categoria. */
export default function DevPage() {
  const [tab, setTab] = useHashTab()
  return (
    <div style={fill}>
      <Tabs value={tab} tabs={TABS} onChange={setTab} />
      {tab === 'textures' && <TexturesTab />}
      {tab === 'furniture' && <FurnitureTab />}
      {tab === 'items' && <ItemsTab />}
      {tab === 'characters' && (
        <div style={scroll}>
          <CharacterGenerator />
        </div>
      )}
      {tab === 'monsters' && (
        <div style={scroll}>
          <MonsterLab />
        </div>
      )}
      {tab === 'sprites' && (
        <div style={scroll}>
          <div className="ui-grid" style={{ '--card-w': '150px' } as CSSProperties}>
            {sprites.map((s) => (
              <SpriteCard key={s.id} def={s} />
            ))}
          </div>
        </div>
      )}
      {tab === 'props' && (
        <div style={scroll}>
          <div className="ui-grid" style={{ '--card-w': '280px' } as CSSProperties}>
            {props.map((p) => (
              <PropCard key={p.id} def={p} />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

function TexturesTab() {
  const [tiled, setTiled] = useState(false)
  const [view, setView] = useState<ViewMode>('color')
  const [cat, setCat] = useState<TextureCategory | 'all'>('all')
  const list = textures.filter((t) => cat === 'all' || t.category === cat)
  return (
    <>
      <div className="ui-toolbar">
        <Chips value={cat} onChange={setCat} options={categoryOptions(CATEGORY_LABELS, textures)} />
        <div style={{ flex: 1 }} />
        <Segmented
          value={view}
          onChange={setView}
          options={[
            { value: 'color', label: 'Cor', icon: Palette },
            { value: 'height', label: 'Altura', icon: Mountain },
            { value: 'normal', label: 'Normal', icon: Box },
            { value: 'lit', label: 'Luz', icon: Sun },
          ]}
        />
        <Checkbox checked={tiled} onChange={setTiled}>
          <Grid3x3 size={14} aria-hidden /> repetir 3×3
        </Checkbox>
      </div>
      <div style={scroll}>
        <div className="ui-grid" style={{ '--card-w': '170px' } as CSSProperties}>
          {list.map((t) => (
            <TextureCard key={t.id} def={t} tiled={tiled} view={view} />
          ))}
        </div>
      </div>
    </>
  )
}

function FurnitureTab() {
  const [cat, setCat] = useState<FurnitureCategory | 'all'>('all')
  const list = furniture.filter((f) => cat === 'all' || f.category === cat)
  return (
    <>
      <div className="ui-toolbar">
        <Chips value={cat} onChange={setCat} options={categoryOptions(FURNITURE_CATEGORY_LABELS, furniture)} />
      </div>
      <div style={scroll}>
        <div className="ui-grid" style={{ '--card-w': '200px' } as CSSProperties}>
          {list.map((f) => (
            <FurnitureCard key={f.id} def={f} />
          ))}
        </div>
      </div>
    </>
  )
}

function ItemsTab() {
  const [cat, setCat] = useState<ItemCategory | 'all'>('all')
  const list = items.filter((i) => cat === 'all' || i.category === cat)
  return (
    <>
      <div className="ui-toolbar">
        <Chips value={cat} onChange={setCat} options={categoryOptions(ITEM_CATEGORY_LABELS, items)} />
      </div>
      <div style={scroll}>
        <div className="ui-grid" style={{ '--card-w': '160px' } as CSSProperties}>
          {list.map((i) => (
            <ItemCard key={i.id} def={i} />
          ))}
        </div>
      </div>
    </>
  )
}

/** Sprite animado em loop, sobre fundo escuro. */
function SpriteCard({ def }: { def: SpriteDef }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const sheet = renderSpriteSheet(def)
    const ctx = ref.current!.getContext('2d')!
    let frame = 0
    const draw = () => {
      ctx.clearRect(0, 0, def.width, def.height)
      ctx.drawImage(sheet, frame * def.width, 0, def.width, def.height, 0, 0, def.width, def.height)
      frame = (frame + 1) % def.frames
    }
    draw()
    const id = setInterval(draw, 1000 / def.fps)
    return () => clearInterval(id)
  }, [def])

  return (
    <figure className="ui-card">
      <canvas ref={ref} width={def.width} height={def.height} className="pixelated" style={{ aspectRatio: `${def.width} / ${def.height}` }} />
      <figcaption style={{ marginTop: 6 }}>
        <strong>{def.name}</strong>
        <div className="ui-card__meta">
          {def.id} · {def.width}×{def.height} · {def.frames} quadros @ {def.fps}fps
        </div>
      </figcaption>
    </figure>
  )
}

/** Laço de prévia 3D que só redesenha o card visível (todos dividem um renderer). */
function usePreviewLoop(
  ref: RefObject<HTMLCanvasElement | null>,
  make: () => ReturnType<typeof createFurniturePreview>,
  tick: (p: ReturnType<typeof createFurniturePreview>, dt: number, now: number) => void,
  deps: unknown[],
) {
  useEffect(() => {
    const canvas = ref.current!
    const ctx = canvas.getContext('2d')!
    const p = make()
    let last = performance.now()
    let raf = 0
    let visible = false
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting))
    io.observe(canvas)
    let drawn = false
    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      raf = requestAnimationFrame(loop)
      if (!visible && drawn) return
      tick(p, dt, now)
      p.draw(ctx)
      drawn = true
    }
    raf = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      p.dispose()
    }
  }, deps)
}

/** Prévia 3D girando, em baixa resolução (como no jogo), com abrir/fechar. */
function FurnitureCard({ def }: { def: FurnitureDef }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const [open, setOpen] = useState(false)
  const [spin, setSpin] = useState(true)
  const state = useRef({ open, spin, angle: 0.6, t: 0 })
  state.current.open = open
  state.current.spin = spin

  usePreviewLoop(
    ref,
    () => createFurniturePreview(def),
    (p, dt, now) => {
      const s = state.current
      if (s.spin) s.angle += dt * 0.5
      const target = s.open ? 1 : 0
      const step = dt / (def.openTime ?? 0.4)
      s.t = target > s.t ? Math.min(1, s.t + step) : Math.max(0, s.t - step)
      p.model.setOpen?.(s.t, 1)
      p.frame(s.angle, now / 1000)
    },
    [def],
  )

  return (
    <figure className="ui-card">
      <canvas ref={ref} width={128} height={128} className="pixelated" />
      <figcaption style={{ marginTop: 6 }}>
        <strong>{def.name}</strong>
        <div className="ui-card__meta">
          {def.id} · {def.size.join('×')} células · {BLOCKING_LABELS[def.blocks]}
        </div>
        <div className="ui-card__meta">texturas: {def.textures.join(', ')}</div>
        <div className="ui-card__actions">
          {def.openable && (
            <Button icon={DoorOpen} active={open} onClick={() => setOpen(!open)}>
              {open ? (def.openVerbs?.[1] ?? 'fechar') : (def.openVerbs?.[0] ?? 'abrir')}
            </Button>
          )}
          {def.seat && (
            <span className="ui-card__meta" style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
              <Armchair size={12} aria-hidden /> assento (E)
            </span>
          )}
          <div style={{ flex: 1 }} />
          <Button variant="ghost" icon={spin ? Pause : RotateCw} title={spin ? 'Parar giro' : 'Girar'} onClick={() => setSpin(!spin)} />
        </div>
      </figcaption>
    </figure>
  )
}

/** Prévia girando de um objeto de superfície (câmera bem perto). */
function ItemCard({ def }: { def: ItemDef }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const angle = useRef(0.6)
  usePreviewLoop(
    ref,
    () => createItemPreview(def),
    (p, dt, now) => {
      angle.current += dt * 0.5
      p.frame(angle.current, now / 1000)
    },
    [def],
  )

  return (
    <figure className="ui-card">
      <canvas ref={ref} width={96} height={96} className="pixelated" />
      <figcaption style={{ marginTop: 6 }}>
        <strong>{def.name}</strong>
        <div className="ui-card__meta">
          {def.id} · {Math.round(def.radius * 200)}×{Math.round(def.height * 100)} cm
        </div>
        <div className="ui-card__meta">texturas: {def.textures.join(', ')}</div>
      </figcaption>
    </figure>
  )
}

function PropCard({ def }: { def: PropDef }) {
  const color = def.light ? `#${def.light.color.toString(16).padStart(6, '0')}` : undefined
  return (
    <figure className="ui-card" style={{ display: 'flex', gap: 12 }}>
      <img src={spriteThumb(def.sprite)} className="pixelated" style={{ width: 48, height: 96, aspectRatio: 'auto', flex: 'none' }} />
      <figcaption>
        <strong>{def.name}</strong>
        <div className="ui-card__meta">{def.id}</div>
        <div className="ui-card__meta">
          fixa em: {MOUNT_LABELS[def.mount]} · {def.size[0]}×{def.size[1]} m
        </div>
        {def.model && <div className="ui-card__meta">modelo 3D (o sprite é só a miniatura)</div>}
        <div className="ui-card__meta">
          {def.light ? (
            <>
              luz <span style={{ display: 'inline-block', width: 10, height: 10, background: color, verticalAlign: 'middle' }} /> {color} · força{' '}
              {def.light.intensity} · alcance {def.light.distance} m · tremor {def.light.flicker}
            </>
          ) : (
            'sem luz'
          )}
        </div>
      </figcaption>
    </figure>
  )
}

function TextureCard({ def, tiled, view }: { def: TextureDef; tiled: boolean; view: ViewMode }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const [seed, setSeed] = useState(def.seed)
  const reps = tiled ? 3 : 1
  const N = def.size * reps

  useEffect(() => {
    const canvas = ref.current!
    const ctx = canvas.getContext('2d')!
    const maps = renderMaps(def, seed)
    const S = def.size

    // Lê cor e normal como bytes; a altura já vem em Float32
    const read = (c: HTMLCanvasElement) => c.getContext('2d')!.getImageData(0, 0, S, S).data
    const color = read(maps.color)
    const normal = read(maps.normal)
    const out = ctx.createImageData(N, N)
    const src = (x: number, y: number) => (y % S) * S + (x % S)

    const fillPx = (fn: (i: number, o: number, x: number, y: number) => void) => {
      for (let y = 0; y < N; y++)
        for (let x = 0; x < N; x++) {
          const o = (y * N + x) * 4
          fn(src(x, y), o, x, y)
          out.data[o + 3] = 255
        }
      ctx.putImageData(out, 0, 0)
    }

    if (view === 'color' || view === 'normal') {
      const data = view === 'color' ? color : normal
      fillPx((i, o) => {
        out.data[o] = data[i * 4]
        out.data[o + 1] = data[i * 4 + 1]
        out.data[o + 2] = data[i * 4 + 2]
      })
      return
    }
    if (view === 'height') {
      fillPx((i, o) => {
        out.data[o] = out.data[o + 1] = out.data[o + 2] = maps.height[i] * 255
      })
      return
    }

    // 'lit': luz pontual seguindo o mouse (ou orbitando quando o mouse está fora)
    let mouse: [number, number] | null = null
    const lightZ = N * 0.35
    const shade = (lx: number, ly: number) =>
      fillPx((i, o, x, y) => {
        const nx = normal[i * 4] / 127.5 - 1
        const ny = normal[i * 4 + 1] / 127.5 - 1
        const nz = normal[i * 4 + 2] / 127.5 - 1
        // Na normal, +y aponta para CIMA da imagem; no canvas, y cresce para baixo
        const dx = lx - x
        const dy = y - ly
        const len = Math.hypot(dx, dy, lightZ)
        const diff = Math.max(0, (nx * dx + ny * dy + nz * lightZ) / len)
        const att = 1 / (1 + (len / N) ** 2 * 2)
        const k = 0.18 + diff * att * 1.5
        out.data[o] = Math.min(255, color[i * 4] * k * 1.0)
        out.data[o + 1] = Math.min(255, color[i * 4 + 1] * k * 0.9)
        out.data[o + 2] = Math.min(255, color[i * 4 + 2] * k * 0.75)
      })

    const toLocal = (e: MouseEvent): [number, number] => {
      const r = canvas.getBoundingClientRect()
      return [((e.clientX - r.left) / r.width) * N, ((e.clientY - r.top) / r.height) * N]
    }
    const onMove = (e: MouseEvent) => {
      mouse = toLocal(e)
      shade(...mouse)
    }
    const onLeave = () => (mouse = null)
    canvas.addEventListener('mousemove', onMove)
    canvas.addEventListener('mouseleave', onLeave)

    let raf = 0
    const t0 = performance.now() + seed
    const orbit = (now: number) => {
      if (!mouse) {
        const a = (now - t0) / 1400
        shade(N / 2 + Math.cos(a) * N * 0.45, N / 2 + Math.sin(a) * N * 0.45)
      }
      raf = requestAnimationFrame(orbit)
    }
    raf = requestAnimationFrame(orbit)
    return () => {
      cancelAnimationFrame(raf)
      canvas.removeEventListener('mousemove', onMove)
      canvas.removeEventListener('mouseleave', onLeave)
    }
  }, [def, seed, N, view])

  return (
    <figure className="ui-card">
      <canvas ref={ref} width={N} height={N} className="pixelated" style={{ cursor: view === 'lit' ? 'none' : undefined }} />
      <figcaption style={{ marginTop: 6 }}>
        <strong>{def.name}</strong>
        <div className="ui-card__meta">
          {def.id} · {def.size}px · relevo {def.relief ?? DEFAULT_RELIEF}
        </div>
        <div className="ui-card__actions">
          <span className="ui-card__meta">seed {seed}</span>
          <div style={{ flex: 1 }} />
          <Button variant="ghost" icon={Dices} title="Seed aleatória" onClick={() => setSeed(Math.floor(Math.random() * 1e6))} />
          <Button variant="ghost" icon={RotateCcw} title="Voltar à seed original" disabled={seed === def.seed} onClick={() => setSeed(def.seed)} />
        </div>
        {(def.variants ?? 1) > 1 && (
          <div style={{ marginTop: 4 }}>
            <span className="ui-card__meta" style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
              <Eye size={12} aria-hidden /> variantes no jogo
            </span>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 3, marginTop: 3 }}>
              {Array.from({ length: def.variants! }, (_, i) => (
                <VariantThumb key={i} def={def} seed={variantSeed(def, i)} active={seed === variantSeed(def, i)} onPick={setSeed} />
              ))}
            </div>
          </div>
        )}
      </figcaption>
    </figure>
  )
}

/** Miniatura (só cor) de uma variante; clicar mostra ela no cartão. */
function VariantThumb({ def, seed, active, onPick }: { def: TextureDef; seed: number; active: boolean; onPick: (s: number) => void }) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const ctx = ref.current!.getContext('2d')!
    ctx.clearRect(0, 0, def.size, def.size)
    ctx.drawImage(renderMaps(def, seed).color, 0, 0)
  }, [def, seed])
  return (
    <canvas
      ref={ref}
      width={def.size}
      height={def.size}
      className="pixelated"
      title={`variante seed ${seed}`}
      onClick={() => onPick(seed)}
      style={{
        width: 30,
        height: 30,
        aspectRatio: 'auto',
        cursor: 'pointer',
        borderRadius: 2,
        outline: active ? '2px solid var(--ui-accent)' : '1px solid var(--ui-line)',
        background: '#2a2420',
      }}
    />
  )
}
