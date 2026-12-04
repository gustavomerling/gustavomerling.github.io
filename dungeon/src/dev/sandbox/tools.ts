import { Armchair, Brush, Hammer, Lamp, Package, TreePine, type LucideIcon } from 'lucide-react'

/** Ferramentas do "tool gun". Cada uma tem ação primária (LMB) e secundária (RMB). */
export type ToolId = 'build' | 'paint' | 'prop' | 'furniture' | 'item' | 'tree'

export interface ToolInfo {
  id: ToolId
  key: string
  name: string
  icon: LucideIcon
  primary: string
  secondary: string
}

export const TOOLS: ToolInfo[] = [
  { id: 'build', key: '1', name: 'Construir', icon: Hammer, primary: 'colocar bloco', secondary: 'remover bloco' },
  { id: 'paint', key: '2', name: 'Pintar', icon: Brush, primary: 'aplicar textura', secondary: 'copiar textura (conta-gotas)' },
  { id: 'prop', key: '3', name: 'Props', icon: Lamp, primary: 'colocar prop', secondary: 'remover prop' },
  { id: 'furniture', key: '4', name: 'Móveis', icon: Armchair, primary: 'colocar móvel', secondary: 'remover móvel' },
  { id: 'item', key: '5', name: 'Objetos', icon: Package, primary: 'colocar em cima', secondary: 'remover objeto' },
  { id: 'tree', key: '6', name: 'Árvores', icon: TreePine, primary: 'plantar árvore aleatória', secondary: 'remover árvore' },
]
