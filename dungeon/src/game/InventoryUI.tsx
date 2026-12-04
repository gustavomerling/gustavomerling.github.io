import { Backpack, Hand, X } from 'lucide-react'
import { useState, useSyncExternalStore } from 'react'
import { equipment, findEquipment } from '../assets/equipment'
import { findItem } from '../assets/items'
import { modelIcon, type IconView } from './icons'
import { BAG_SIZE, HOTBAR_SIZE, acceptsLeft, type Inventory, type SlotRef, type Stack } from './inventory'

/** Re-renderiza quando o inventário muda. */
export function useInventory(inv: Inventory) {
  useSyncExternalStore(
    (fn) => inv.subscribe(fn),
    () => inv.version,
  )
  return inv
}

/** Como cada equipamento aparece no ícone. */
const VIEWS: Record<string, IconView> = { sword: 'diagonal', staff: 'diagonal', torch: 'diagonal', bow: 'side-diagonal', shield: 'front' }

/** Ícone 2D (32 px, contorno) de uma coisa do inventário. */
export function stackThumb(s: Stack) {
  if (s.kind === 'equipment') {
    const def = findEquipment(s.id)
    if (!def) return ''
    return modelIcon(`equipment:${s.id}`, (m) => def.build(m).root, VIEWS[s.id] ?? 'diagonal')
  }
  const def = findItem(s.id)
  if (!def) return ''
  return modelIcon(`item:${s.id}`, (m) => def.build(m, 0.37).root, 'object')
}
export function stackName(s: Stack) {
  if (s.kind === 'equipment') return findEquipment(s.id)?.name ?? s.id
  return findItem(s.id)?.name ?? s.id
}

function stackInfo(s: Stack) {
  if (s.kind === 'equipment') return findEquipment(s.id)?.description ?? ''
  return 'Objeto do mundo. Selecione na hotbar e clique para colocar.'
}

/** Um espaço com a miniatura (ou vazio). */
function Slot({
  stack,
  active,
  label,
  big,
  dim,
  ...rest
}: { stack: Stack | null; active?: boolean; label?: string; big?: boolean; dim?: boolean } & React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className="inv-slot" data-active={active || undefined} data-big={big || undefined} data-dim={dim || undefined} {...rest}>
      {stack && <img src={stackThumb(stack)} className="pixelated" draggable={false} alt="" />}
      {label && <span className="inv-slot__key">{label}</span>}
      {stack?.kind === 'item' && stack.count > 1 && <span className="inv-slot__count">{stack.count}</span>}
    </div>
  )
}

/** Barra de baixo: mão esquerda + 5 espaços (1–5). */
export function Hotbar({ inventory, dim }: { inventory: Inventory; dim?: boolean }) {
  const inv = useInventory(inventory)
  const right = inv.right
  return (
    <div className="inv-hotbar" data-dim={dim || undefined}>
      <Slot stack={inv.left} label="E" title={inv.left ? `Mão esquerda: ${stackName(inv.left)} (E troca escudo/tocha)` : 'Mão esquerda'} />
      <div className="inv-hotbar__gap" />
      {inv.hotbar.map((s, i) => (
        <Slot key={i} stack={s} active={i === inv.selected} label={String(i + 1)} title={s ? stackName(s) : undefined} />
      ))}
      {!dim && <div className="inv-hotbar__name">{right ? stackName(right) : 'mãos vazias'}</div>}
    </div>
  )
}

/** Tela do inventário (I): arrastar entre mochila, hotbar e mão esquerda. */
export function InventoryScreen({ inventory, onClose }: { inventory: Inventory; onClose: () => void }) {
  const inv = useInventory(inventory)
  const [drag, setDrag] = useState<SlotRef | null>(null)
  const [hover, setHover] = useState<Stack | null>(null)
  const dragged = drag ? inv.get(drag) : null

  const slot = (ref: SlotRef, extra?: { label?: string; big?: boolean }) => {
    const s = inv.get(ref)
    const refused = ref.area === 'left' && dragged && !acceptsLeft(dragged)
    return (
      <Slot
        key={`${ref.area}${ref.index}`}
        stack={s}
        active={ref.area === 'hotbar' && ref.index === inv.selected}
        dim={!!refused}
        draggable={!!s}
        onDragStart={(e) => {
          setDrag(ref)
          e.dataTransfer.effectAllowed = 'move'
        }}
        onDragEnd={() => setDrag(null)}
        onDragOver={(e) => {
          if (!refused) e.preventDefault()
        }}
        onDrop={(e) => {
          e.preventDefault()
          if (drag) inv.move(drag, ref)
          setDrag(null)
        }}
        onMouseEnter={() => setHover(s)}
        onMouseLeave={() => setHover(null)}
        onClick={() => ref.area === 'hotbar' && inv.select(ref.index)}
        {...extra}
      />
    )
  }

  const info = hover ?? inv.right
  return (
    <div className="inv-overlay" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="inv-panel">
        <header className="inv-panel__head">
          <Backpack size={16} />
          <strong>Inventário</strong>
          <span className="ui-card__meta">arraste para trocar · I ou Esc fecha</span>
          <button className="ui-btn ui-btn--ghost ui-btn--icon" style={{ marginLeft: 'auto' }} onClick={onClose} title="Fechar">
            <X size={16} />
          </button>
        </header>

        <div className="inv-panel__row">
          <section>
            <div className="inv-panel__label">
              <Hand size={13} /> Mão esquerda
            </div>
            {slot({ area: 'left', index: 0 }, { big: true })}
            <div className="ui-card__meta" style={{ maxWidth: 90, marginTop: 4, fontSize: 11 }}>
              só escudo ou tocha
            </div>
          </section>
          <section style={{ flex: 1 }}>
            <div className="inv-panel__label">Hotbar (1–5) · mão direita</div>
            <div className="inv-grid" style={{ gridTemplateColumns: `repeat(${HOTBAR_SIZE}, 56px)` }}>
              {Array.from({ length: HOTBAR_SIZE }, (_, i) => slot({ area: 'hotbar', index: i }, { label: String(i + 1) }))}
            </div>
            <div className="inv-panel__label" style={{ marginTop: 12 }}>
              Mochila
            </div>
            <div className="inv-grid" style={{ gridTemplateColumns: `repeat(${HOTBAR_SIZE}, 56px)` }}>
              {Array.from({ length: BAG_SIZE }, (_, i) => slot({ area: 'bag', index: i }))}
            </div>
          </section>
        </div>

        <footer className="inv-panel__info">
          {info ? (
            <>
              <strong>{stackName(info)}</strong>
              {info.kind === 'item' && info.count > 1 && <span className="ui-card__meta"> ×{info.count}</span>}
              <div className="ui-card__meta">{stackInfo(info)}</div>
            </>
          ) : (
            <span className="ui-card__meta">Passe o mouse num espaço para ver o que é. E pega objetos do mundo.</span>
          )}
        </footer>
      </div>
    </div>
  )
}

/** Lista de equipamentos (biblioteca de assets). */
export const allEquipment = equipment
