import * as THREE from 'three'
import type { BlockWorld, Cell } from '../../world/BlockWorld'
import type { FurnitureLayer } from '../../world/FurnitureLayer'
import type { ItemLayer } from '../../world/ItemLayer'
import type { PropLayer } from '../../world/PropLayer'
import { buildTerrain } from '../../world/terrain'

/** Janelas da casa: [célula, rotação, id]. Os blocos dessas células viram vãos. */
const WINDOWS: [Cell, number, string][] = [
  // Frente (sul): postigos dos dois lados da porta
  [[-4, 1, -1], 0, 'shuttered-window'],
  [[3, 1, -1], 0, 'shuttered-window'],
  // Laterais: vitrais
  [[5, 1, -4], 1, 'leaded-window'],
  [[-6, 1, -7], 1, 'leaded-window'],
]
const WINDOW_CELLS = new Set(WINDOWS.map(([c]) => c.join(',')))

/** O "gm_construct" do projeto: chão, uma salinha com teto e alguns pilares. */
export function buildDefaultMap(world: BlockWorld) {
  world.clear()
  const set = (x: number, y: number, z: number, t: string) => world.set(x, y, z, t, true)

  // Chão
  for (let x = -12; x < 12; x++)
    for (let z = -12; z < 12; z++) {
      const patch = Math.hypot(x - 7, z + 7) < 3.5
      set(x, -1, z, patch ? 'dirt' : 'cobblestone')
    }

  // Sala: x -6..5, z -10..-1, paredes com 3 de altura, vão da porta em x=0 (z=-1)
  for (let x = -6; x <= 5; x++)
    for (let z = -10; z <= -1; z++) {
      const wall = x === -6 || x === 5 || z === -10 || z === -1
      if (!wall) {
        set(x, -1, z, 'wood-planks')
        set(x, 3, z, 'cave-rock')
        continue
      }
      for (let y = 0; y < 3; y++) {
        const door = z === -1 && x === 0 && y < 2
        if (door || WINDOW_CELLS.has(`${x},${y},${z}`)) continue
        set(x, y, z, y === 0 && (x + z) % 3 === 0 ? 'old-stone' : 'stone-wall')
      }
      set(x, 3, z, 'stone-wall')
    }

  // Muro a oeste, alinhado à frente da casa, com vão para a grade em x=-9
  for (let x = -12; x <= -7; x++)
    for (let y = 0; y < 3; y++) {
      if (x === -9 && y < 2) continue
      set(x, y, -1, 'stone-wall')
    }

  // Pilares lá fora
  for (const [x, z] of [[-9, 4], [8, 4], [-9, 9], [8, 9]])
    for (let y = 0; y < 3; y++) set(x, y, z, 'old-stone')

  // Vitrine de materiais
  const showcase = ['plaster-wall', 'iron-plate', 'wooden-door', 'wood-planks', 'cave-rock']
  showcase.forEach((t, i) => set(-4 + i * 2, 0, 8, t))

  // Colinas ao sul do santuário (blocos de cantos; ver world/terrain)
  buildTerrain(world, {
    x0: -12,
    x1: 12,
    z0: 12,
    z1: 36,
    base: -1,
    height: hillsHeight,
    surface: 'dirt',
    under: 'cave-rock',
  })
  world.onChange?.()
}

/** Relevo de teste: sobe a partir da borda do chão plano, dois morros, uma crista e ondulação. */
export function hillsHeight(x: number, z: number) {
  const ramp = Math.min(1, Math.max(0, (z - 12) / 5))
  const fade = ramp * ramp * (3 - 2 * ramp)
  const bump = (cx: number, cz: number, r: number, h: number) => h * Math.exp(-((x - cx) ** 2 + (z - cz) ** 2) / (r * r))
  const hills =
    bump(-5, 25, 6, 5) + // morro grande a oeste
    bump(6, 29, 5, 3.5) + // morro menor a leste
    bump(0, 34, 9, 2.5) + // crista ao fundo
    0.4 * Math.sin(x * 0.7) * Math.sin(z * 0.55) // ondulação
  return Math.max(0, fade * hills)
}

/**
 * Luzes do mapa padrão. Dentro da casa só um lampião sobre a mesa: o resto
 * vem da lareira e do candelabro (móveis com luz própria), bem mais fraco.
 */
export function buildDefaultProps(props: PropLayer) {
  props.clear()
  const torch = 'wall-torch'
  const lantern = 'hanging-lantern'
  const list: [Cell, Cell, string][] = [
    // dentro da casa
    [[2, 3, -5], [0, -1, 0], lantern],
    // espelho na parede leste, entre a janela e o quarto, na altura do olho
    [[5, 1, -6], [-1, 0, 0], 'mirror'],
    // ladeando a porta, do lado de fora
    [[-3, 1, -1], [0, 0, 1], torch],
    [[2, 1, -1], [0, 0, 1], torch],
    // pilares
    [[-9, 1, 4], [1, 0, 0], torch],
    [[8, 1, 4], [-1, 0, 0], torch],
  ]
  for (const [cell, normal, id] of list) props.set(cell, normal, id, true)
  props.onChange?.()
}

/**
 * Móveis do mapa padrão. Rotação: 0 = frente para +Z (sul, onde nasce o
 * jogador), 1 = +X, 2 = -Z, 3 = -X. Origem = canto mínimo da área ocupada.
 */
export function buildDefaultFurniture(furniture: FurnitureLayer) {
  furniture.clear()
  const list: [Cell, number, string][] = [
    // --- Casa (interior x -5..4, z -9..-2; porta em x=0) ---
    [[0, 0, -1], 0, 'wooden-door'],
    // Canto da lareira: tapete, cadeira e banquinho virados para o fogo
    [[-1, 0, -9], 0, 'fireplace'],
    [[-1, 0, -7], 0, 'rug'],
    [[-1, 0, -6], 2, 'wooden-chair'],
    [[0, 0, -6], 2, 'stool'],
    // Mesa comprida com bancos e lampião em cima
    [[2, 0, -5], 0, 'long-table'],
    [[2, 0, -6], 0, 'wooden-bench'],
    [[2, 0, -4], 2, 'wooden-bench'],
    [[4, 0, -5], 0, 'candelabra'],
    // Quarto: cama, baú no pé, guarda-roupa
    [[4, 0, -9], 0, 'bed'],
    [[4, 0, -7], 3, 'chest'],
    [[2, 0, -9], 0, 'wardrobe'],
    // Canto de estudo: estantes na parede oeste, mesinha com cadeira
    [[-5, 0, -4], 1, 'bookshelf'],
    [[-5, 0, -3], 1, 'bookshelf'],
    [[-4, 0, -8], 0, 'wooden-table'],
    [[-4, 0, -7], 2, 'wooden-chair'],
    [[-5, 0, -9], 0, 'barrel'],

    // --- Frente da casa ---
    [[3, 0, 0], 0, 'barrel'],
    [[4, 0, 0], 0, 'barrel'],
    [[-4, 0, 0], 0, 'crate'],
    [[-5, 0, 0], 1, 'crate'],
    [[-5, 1, 0], 0, 'crate'],

    // --- Quintal leste: poço e ferraria ---
    [[8, 0, -7], 0, 'well'],
    [[6, 0, -4], 1, 'anvil'],
    [[9, 0, -4], 0, 'cauldron'],

    // --- Muro oeste: grade levadiça ---
    [[-9, 0, -1], 0, 'iron-gate'],

    // --- Santuário ao sul: altar entre colunas, trono ---
    [[-1, 0, 10], 2, 'altar'],
    [[-3, 0, 10], 0, 'stone-column'],
    [[2, 0, 10], 0, 'stone-column'],
    [[6, 0, 10], 2, 'throne'],
  ]
  for (const [origin, rot, id] of [...list, ...WINDOWS]) furniture.set(origin, rot, id, true)
  furniture.onChange?.()
}

/**
 * Objetos do mapa padrão: [x, y, z, yaw, id]. O `y` é só um ponto ACIMA da
 * superfície desejada (e abaixo do que houver por cima): o sandbox deixa cada
 * objeto cair até a primeira superfície, então ninguém precisa saber a altura
 * exata do tampo de cada mesa.
 */
export function buildDefaultItems(items: ItemLayer) {
  items.clear()
  const list: [number, number, number, number, string][] = [
    // Mesa comprida (x 2..4, z -5..-4)
    [2.45, 1.2, -4.35, 0.4, 'jug'],
    [2.8, 1.2, -4.7, 0, 'goblet'],
    [3.55, 1.2, -4.3, 0, 'goblet'],
    [3.15, 1.2, -4.45, 0, 'plate'],
    [3.72, 1.2, -4.7, 0, 'bowl'],
    [2.3, 1.2, -4.72, 0, 'coins'],
    // Escrivaninha do canto de estudo
    [-3.5, 1.2, -7.55, 0, 'open-book'],
    [-3.18, 1.2, -7.22, 0, 'inkwell'],
    [-3.8, 1.2, -7.78, 0, 'candle'],
    [-3.28, 1.2, -7.84, 0.3, 'scroll'],
    // Em cima das estantes
    [-4.8, 2.5, -3.5, Math.PI / 2, 'book-stack'],
    [-4.8, 2.5, -2.5, 0, 'potted-plant'],
    // Consolo da lareira (fora da coifa)
    [0.87, 1.9, -8.45, 0, 'candle'],
    [-0.86, 1.9, -8.45, 0, 'flower-pot'],
    // Nichos dos vitrais, do lado de dentro
    [5.34, 1.4, -3.5, 0, 'flower-pot'],
    [-5.34, 1.4, -6.5, 0, 'flower-pot'],
    // Altar
    [0, 1.4, 10.45, 0, 'goblet'],
    [-0.35, 1.4, 10.4, 0, 'coins'],
    [0.35, 1.4, 10.5, Math.PI, 'book'],
    // Caixote da frente
    [-3.5, 1.5, 0.5, 0.8, 'jug'],
    // Aldeão parado na frente da casa, entre o caixote e a porta, olhando para o pátio
    [-2.3, 0.5, 1.5, 0.35, 'villager'],
    // --- Vegetação (verga quando o jogador passa) ---
    // Ladeando a porta
    [-1.5, 0.5, 0.1, 0, 'bush'],
    [1.9, 0.5, 0.1, 0, 'flowering-bush'],
    // Lateral leste da casa e quintal (canteiro de terra)
    [6.5, 0.5, -1.6, 0, 'bush'],
    [6.4, 0.5, -9.6, 0, 'tall-grass'],
    [10.2, 0.5, -6.2, 0, 'tall-grass'],
    [9.6, 0.5, -9.4, 0, 'flowering-bush'],
    // Pilares e campo aberto ao sul
    [-7.6, 0.5, 4.6, 0, 'bush'],
    [7.6, 0.5, 9.5, 0, 'flowering-bush'],
    [-6, 0.5, 6.2, 0, 'tall-grass'],
    [-5.2, 0.5, 6.9, 0, 'tall-grass'],
    [4.8, 0.5, 6.4, 0, 'tall-grass'],
    [-10.4, 0.5, 2.2, 0, 'bush'],
    // Nas colinas (caem até a encosta)
    [-3, 8, 20, 0, 'tall-grass'],
    [-7.5, 8, 22.5, 0, 'bush'],
    [4.5, 8, 25, 0, 'tall-grass'],
    [7.5, 8, 30.5, 0, 'flowering-bush'],
    [-1.5, 8, 28, 0, 'bush'],
  ]
  for (const [x, y, z, yaw, id] of list) items.add(new THREE.Vector3(x, y, z), yaw, id, true)
  items.onChange?.()
}

/** Só um chão liso, para começar do zero. */
export function buildFlatMap(world: BlockWorld) {
  world.clear()
  for (let x = -12; x < 12; x++)
    for (let z = -12; z < 12; z++) world.set(x, -1, z, 'cobblestone', true)
  world.onChange?.()
}

export const SPAWN ={ x: 0, y: 0, z: 4, yaw: 0 }
