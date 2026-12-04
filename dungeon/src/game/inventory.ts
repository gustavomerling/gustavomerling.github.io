/**
 * Inventário do jogador: hotbar (teclas 1–5), mochila e a mão esquerda.
 * Só dados — quem desenha (HUD, tela do inventário, modelos na mão) escuta
 * `subscribe` e lê o estado.
 */

export type EquipmentId = 'sword' | 'shield' | 'bow' | 'staff' | 'torch'

/** Uma coisa que ocupa um espaço: equipamento ou objeto do mundo (id de ItemDef). */
export type Stack = { kind: 'equipment'; id: EquipmentId } | { kind: 'item'; id: string; count: number }

export type Area = 'hotbar' | 'bag' | 'left'
export interface SlotRef {
  area: Area
  index: number
}

export const HOTBAR_SIZE = 5
export const BAG_SIZE = 20

/** Só escudo e tocha vão na mão esquerda. */
export const LEFT_HAND: EquipmentId[] = ['shield', 'torch']

export function acceptsLeft(s: Stack | null) {
  return !s || (s.kind === 'equipment' && LEFT_HAND.includes(s.id))
}

/** Objetos do mundo empilham até este tanto num espaço. */
const MAX_STACK = 16

export class Inventory {
  hotbar: (Stack | null)[] = Array(HOTBAR_SIZE).fill(null)
  bag: (Stack | null)[] = Array(BAG_SIZE).fill(null)
  left: Stack | null = null
  /** Espaço da hotbar na mão direita (0..4). */
  selected = 0

  private listeners = new Set<() => void>()
  /** Muda a cada alteração: componentes React comparam para re-renderizar. */
  version = 0

  /** Carga inicial: espada, arco e cajado na hotbar; escudo na esquerda; tocha na mochila. */
  static starter() {
    const inv = new Inventory()
    inv.hotbar[0] = { kind: 'equipment', id: 'sword' }
    inv.hotbar[1] = { kind: 'equipment', id: 'bow' }
    inv.hotbar[2] = { kind: 'equipment', id: 'staff' }
    inv.left = { kind: 'equipment', id: 'shield' }
    inv.bag[0] = { kind: 'equipment', id: 'torch' }
    return inv
  }

  subscribe(fn: () => void) {
    this.listeners.add(fn)
    return () => {
      this.listeners.delete(fn)
    }
  }

  private changed() {
    this.version++
    this.listeners.forEach((l) => l())
  }

  get(ref: SlotRef): Stack | null {
    if (ref.area === 'left') return this.left
    return (ref.area === 'hotbar' ? this.hotbar : this.bag)[ref.index] ?? null
  }

  private put(ref: SlotRef, s: Stack | null) {
    if (ref.area === 'left') this.left = s
    else (ref.area === 'hotbar' ? this.hotbar : this.bag)[ref.index] = s
  }

  /** O que está na mão direita (espaço selecionado da hotbar). */
  get right(): Stack | null {
    return this.hotbar[this.selected]
  }

  select(i: number) {
    if (i === this.selected || i < 0 || i >= HOTBAR_SIZE) return
    this.selected = i
    this.changed()
  }

  /**
   * Arrastar de um espaço para outro: troca os dois (ou junta pilhas iguais).
   * Recusa se a mão esquerda fosse receber algo que não é escudo/tocha.
   */
  move(from: SlotRef, to: SlotRef): boolean {
    if (from.area === to.area && from.index === to.index) return false
    const a = this.get(from)
    const b = this.get(to)
    if (!a) return false
    if ((to.area === 'left' && !acceptsLeft(a)) || (from.area === 'left' && !acceptsLeft(b))) return false
    if (a.kind === 'item' && b?.kind === 'item' && a.id === b.id && b.count < MAX_STACK) {
      const n = Math.min(a.count, MAX_STACK - b.count)
      b.count += n
      a.count -= n
      this.put(from, a.count > 0 ? a : null)
    } else {
      this.put(to, a)
      this.put(from, b)
    }
    this.changed()
    return true
  }

  /**
   * Troca o que está na mão esquerda pelo próximo escudo/tocha guardado
   * (hotbar ou mochila). Retorna o que ficou na mão, ou null se não havia troca.
   */
  swapLeft(): Stack | null {
    const refs: SlotRef[] = [
      ...this.bag.map((_, index) => ({ area: 'bag' as const, index })),
      ...this.hotbar.map((_, index) => ({ area: 'hotbar' as const, index })),
    ]
    const cur = this.left
    const other = refs.find((r) => {
      const s = this.get(r)
      return s?.kind === 'equipment' && LEFT_HAND.includes(s.id) && !(cur?.kind === 'equipment' && cur.id === s.id)
    })
    if (!other || !this.move(other, { area: 'left', index: 0 })) return null
    return this.left
  }

  /** Guarda um objeto pego do mundo: junta numa pilha igual, senão no primeiro espaço livre (hotbar antes). */
  addItem(id: string): boolean {
    for (const s of [...this.hotbar, ...this.bag])
      if (s?.kind === 'item' && s.id === id && s.count < MAX_STACK) {
        s.count++
        this.changed()
        return true
      }
    const free = this.firstFree()
    if (!free) return false
    this.put(free, { kind: 'item', id, count: 1 })
    this.changed()
    return true
  }

  /** Tira uma unidade do objeto na mão direita (colocou no mundo). */
  consumeRight(): string | null {
    const s = this.right
    if (s?.kind !== 'item') return null
    s.count--
    if (s.count <= 0) this.hotbar[this.selected] = null
    this.changed()
    return s.id
  }

  private firstFree(): SlotRef | null {
    const h = this.hotbar.indexOf(null)
    if (h >= 0) return { area: 'hotbar', index: h }
    const b = this.bag.indexOf(null)
    return b >= 0 ? { area: 'bag', index: b } : null
  }
}
