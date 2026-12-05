import { Armchair, ArrowLeft, Bug, Castle, Globe, Image, Lamp, Map as MapIcon, Package, Square, Trash2 } from 'lucide-react'
import { useState, type CSSProperties, type ReactNode } from 'react'
import { CATEGORY_LABELS, textures, type TextureCategory } from '../../assets/textures'
import { FURNITURE_CATEGORY_LABELS, furniture as furnitureDefs, type FurnitureCategory } from '../../assets/furniture'
import { MOUNT_LABELS, props as propDefs } from '../../assets/props'
import { ITEM_CATEGORY_LABELS, items as itemDefs, type ItemCategory } from '../../assets/items'
import { furnitureThumb, itemThumb } from '../furniturePreview'
import { spriteThumb, textureThumb } from '../thumbs'
import { Button, Chips, Tabs, type TabDef } from '../ui'
import { TOOLS, type ToolId } from './tools'

interface Props {
  tool: ToolId
  texId: string
  propId: string
  furnitureId: string
  itemId: string
  onTool: (t: ToolId) => void
  onItem: (id: string) => void
  onTexture: (id: string) => void
  onProp: (id: string) => void
  onFurniture: (id: string) => void
  onDefaultMap: () => void
  onFlatMap: () => void
  onDungeonMap: () => void
  /** Mundo infinito (chunks procedurais). */
  onInfiniteMap?: () => void
  onSpawnMonster: () => void
  onClearMonsters: () => void
  monsters: number
  onClose: () => void
}

type Tab = 'furniture' | 'items' | 'props' | 'textures'
const TABS: TabDef<Tab>[] = [
  { value: 'furniture', label: 'Móveis', icon: Armchair, count: furnitureDefs.length },
  { value: 'items', label: 'Objetos', icon: Package, count: itemDefs.length },
  { value: 'props', label: 'Props', icon: Lamp, count: propDefs.length },
  { value: 'textures', label: 'Texturas', icon: Image, count: textures.length },
]
/** Abre na aba da ferramenta em uso. */
const TAB_OF: Record<ToolId, Tab> = { build: 'textures', paint: 'textures', prop: 'props', furniture: 'furniture', item: 'items', tree: 'textures' }

const panel: CSSProperties = {
  background: 'rgba(20, 16, 12, 0.96)',
  border: '1px solid var(--ui-line-strong)',
  borderRadius: 6,
}

function count<C extends string>(labels: Record<C, string>, list: { category: C }[]) {
  return (Object.keys(labels) as C[]).map((c) => ({ value: c, label: labels[c], count: list.filter((d) => d.category === c).length }))
}

/** Catálogo (Tab, modo ferramentas): ferramenta à esquerda, catálogo em abas à direita. */
export default function SpawnMenu(p: Props) {
  const [tab, setTab] = useState<Tab>(TAB_OF[p.tool])
  const [texCat, setTexCat] = useState<TextureCategory | 'all'>('all')
  const [furCat, setFurCat] = useState<FurnitureCategory | 'all'>('all')
  const [itemCat, setItemCat] = useState<ItemCategory | 'all'>('all')

  return (
    <div
      onMouseDown={(e) => e.target === e.currentTarget && p.onClose()}
      style={{ position: 'absolute', inset: 0, display: 'flex', gap: 12, padding: 32, background: 'rgba(0,0,0,0.45)' }}
    >
      <div style={{ ...panel, width: 210, padding: 12, display: 'flex', flexDirection: 'column', gap: 4 }}>
        <div className="ui-card__meta" style={{ margin: '0 0 4px' }}>Ferramentas</div>
        {TOOLS.map((t) => (
          <Button key={t.id} block icon={t.icon} kbd={t.key} active={p.tool === t.id} onClick={() => p.onTool(t.id)}>
            {t.name}
          </Button>
        ))}
        <div className="ui-card__meta" style={{ margin: '14px 0 4px' }}>Mapa</div>
        <Button block icon={MapIcon} onClick={p.onDefaultMap}>
          Mapa padrão
        </Button>
        <Button block icon={Castle} onClick={p.onDungeonMap}>
          Mapa dungeon
        </Button>
        <Button block icon={Square} onClick={p.onFlatMap}>
          Terreno vazio
        </Button>
        {p.onInfiniteMap && (
          <Button block icon={Globe} onClick={p.onInfiniteMap}>
            Mundo infinito
          </Button>
        )}
        <div className="ui-card__meta" style={{ margin: '14px 0 4px' }}>Monstros · {p.monsters}</div>
        <Button block icon={Bug} kbd="M" onClick={p.onSpawnMonster}>
          Spawnar monstro aleatório
        </Button>
        <Button block icon={Trash2} onClick={p.onClearMonsters} disabled={!p.monsters}>
          Remover monstros
        </Button>
        <div style={{ flex: 1 }} />
        <Button block icon={ArrowLeft} kbd="Tab" onClick={p.onClose}>
          Voltar
        </Button>
      </div>

      <div style={{ ...panel, flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <Tabs value={tab} tabs={TABS} onChange={setTab} />
        {tab === 'furniture' && (
          <Catalog filter={<Chips value={furCat} onChange={setFurCat} options={count(FURNITURE_CATEGORY_LABELS, furnitureDefs)} />}>
            {furnitureDefs
              .filter((d) => furCat === 'all' || d.category === furCat)
              .map((d) => (
                <Pick
                  key={d.id}
                  title={d.id}
                  img={furnitureThumb(d)}
                  name={d.name}
                  meta={`${d.size.join('×')}${d.openable ? ' · abre (E)' : ''}`}
                  active={p.tool === 'furniture' && p.furnitureId === d.id}
                  onClick={() => p.onFurniture(d.id)}
                />
              ))}
          </Catalog>
        )}
        {tab === 'items' && (
          <Catalog filter={<Chips value={itemCat} onChange={setItemCat} options={count(ITEM_CATEGORY_LABELS, itemDefs)} />}>
            {itemDefs
              .filter((d) => itemCat === 'all' || d.category === itemCat)
              .map((d) => (
                <Pick
                  key={d.id}
                  title={d.id}
                  img={itemThumb(d)}
                  name={d.name}
                  meta={ITEM_CATEGORY_LABELS[d.category]}
                  active={p.tool === 'item' && p.itemId === d.id}
                  onClick={() => p.onItem(d.id)}
                />
              ))}
          </Catalog>
        )}
        {tab === 'props' && (
          <Catalog>
            {propDefs.map((d) => (
              <Pick
                key={d.id}
                title={d.id}
                img={spriteThumb(d.sprite)}
                tall
                name={d.name}
                meta={`${MOUNT_LABELS[d.mount]}${d.light ? ' · luz' : ''}`}
                active={p.tool === 'prop' && p.propId === d.id}
                onClick={() => p.onProp(d.id)}
              />
            ))}
          </Catalog>
        )}
        {tab === 'textures' && (
          <Catalog filter={<Chips value={texCat} onChange={setTexCat} options={count(CATEGORY_LABELS, textures)} />}>
            {textures
              .filter((t) => texCat === 'all' || t.category === texCat)
              .map((t) => (
                <Pick
                  key={t.id}
                  title={t.id}
                  img={textureThumb(t.id)}
                  name={t.name}
                  active={(p.tool === 'build' || p.tool === 'paint') && p.texId === t.id}
                  onClick={() => p.onTexture(t.id)}
                />
              ))}
          </Catalog>
        )}
      </div>
    </div>
  )
}

function Catalog({ filter, children }: { filter?: ReactNode; children: ReactNode }) {
  return (
    <>
      {filter && <div className="ui-toolbar" style={{ padding: '8px 12px' }}>{filter}</div>}
      <div style={{ flex: 1, minHeight: 0, overflow: 'auto' }}>
        <div className="ui-grid" style={{ '--card-w': '96px', gap: 8, padding: 12 } as CSSProperties}>
          {children}
        </div>
      </div>
    </>
  )
}

function Pick(p: { title: string; img: string; name: string; meta?: string; active: boolean; tall?: boolean; onClick: () => void }) {
  return (
    <button type="button" className="ui-pick" data-active={p.active} title={p.title} onClick={p.onClick}>
      <img src={p.img} className="pixelated" style={p.tall ? { objectFit: 'contain' } : undefined} />
      <span>{p.name}</span>
      {p.meta && <span className="ui-card__meta">{p.meta}</span>}
    </button>
  )
}
