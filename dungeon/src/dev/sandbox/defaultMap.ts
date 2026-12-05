import * as THREE from 'three'
import { shapeHeight, type BlockWorld, type Cell } from '../../world/BlockWorld'
import type { FurnitureLayer } from '../../world/FurnitureLayer'
import type { ItemLayer } from '../../world/ItemLayer'
import type { PropLayer } from '../../world/PropLayer'
import type { TreeLayer } from '../../world/TreeLayer'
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

  // Terreno do mapa inteiro (o quadrado WORLD) PRIMEIRO: lago a oeste, rio
  // cortando o norte de leste a oeste, colinas ao sul e bosque a leste, tudo
  // numa função de altura só. Assim as áreas casam sem costura, os 4 cantos
  // ficam cheios e o que for construído depois (casa, ponte...) não é apagado.
  buildTerrain(world, {
    x0: WORLD.x0,
    x1: WORLD.x1,
    z0: WORLD.z0,
    z1: WORLD.z1,
    base: -3,
    height: worldHeight,
    // Beira d'água é AREIA (parte rasa do leito + a faixa logo acima da
    // linha d'água); barranco além dela e leito fundo são TERRA; encostas
    // altas também; o resto do campo é grama: grama → terra → areia → água.
    surface: (x, z) => {
      const cx = x + 0.5
      const cz = z + 0.5
      // Distância (m) além da borda da bacia do lago/rio (< 0 = dentro dela)
      const rim = Math.min(Math.hypot((cx + 23) * 0.9, cz * 1.1) - 6.5, Math.abs(cz - riverZ(cx)) - 2)
      const h = worldHeight(cx, cz)
      if (rim < 0.8 && h >= WATER_LEVEL - 0.45 && h < WATER_LEVEL + 0.4) return 'sand'
      return rim < 1.8 || h > 0.7 ? 'dirt' : 'meadow'
    },
    under: 'dirt',
  })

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

  // Ponte de tábuas sobre o rio (x 0..1) e píer entrando no lago, rentes ao chão
  for (let z = BRIDGE.z0; z <= BRIDGE.z1; z++)
    for (const x of [0, 1]) {
      set(x, -1, z, 'wood-planks')
      set(x, 0, z, null as unknown as string)
    }
  for (let x = DOCK.x1; x >= DOCK.x0; x--) for (const z of [0, 1]) set(x, -1, z, 'wood-planks')
  // Postes de pedra nas cabeceiras da ponte e na entrada do píer (levam tochas)
  for (const [x, z] of POSTS) for (let y = 0; y < 2; y++) set(x, y, z, 'old-stone')
  world.onChange?.()
}

/** Ponte: tábuas de z0 a z1 (inclusive) em x 0..1. */
const BRIDGE = { z0: -28, z1: -22 }
/** Píer: tábuas de x0 a x1 (inclusive) em z 0..1, entrando no lago pelo leste. */
const DOCK = { x0: -20, x1: -14 }
/** Postes: [x, z, normal da tocha]. */
const POST_TORCHES: [number, number, Cell][] = [
  [-1, BRIDGE.z1 + 1, [0, 0, 1]],
  [2, BRIDGE.z1 + 1, [0, 0, 1]],
  [-1, BRIDGE.z0 - 1, [0, 0, -1]],
  [2, BRIDGE.z0 - 1, [0, 0, -1]],
  [DOCK.x1 + 1, 2, [1, 0, 0]],
]
const POSTS = POST_TORCHES.map(([x, z]) => [x, z] as const)

/** Extensão do mapa: um quadrado em volta da casa. */
export const WORLD = { x0: -34, x1: 34, z0: -36, z1: 36 }
/** A água cobre o mapa todo; o terreno acima do nível a esconde. */
export const WATER_AREA = WORLD
/** Lago a oeste da casa (células x em [x0, x1), z em [z0, z1)). */
export const LAKE_AREA = { x0: -34, x1: -12, z0: -12, z1: 12 }
/** Rio ao norte, correndo de oeste para leste. */
export const RIVER_AREA = { x0: -12, x1: 12, z0: -36, z1: -12 }
/** Nível da água (mundo). O chão em volta fica em 0. */
export const WATER_LEVEL = -0.15
/** Curva do rio: centro z = base + amp·sin(x·freq) (o shader da água usa a mesma). */
export const RIVER = { base: -25, amp: 2, freq: 0.3 }
const riverZ = (x: number) => RIVER.base + RIVER.amp * Math.sin(x * RIVER.freq)

/**
 * Bacia do lago: margem suave até ~95 cm e um poço no meio (~1,9 m) onde já
 * não dá pé — lá o jogador nada.
 */
function lakeHeight(x: number, z: number) {
  const d = Math.hypot((x + 23) * 0.9, z * 1.1)
  const shelf = -0.95 * (1 - Math.min(1, Math.max(0, (d - 3.5) / 3)))
  const hole = -0.95 * (1 - Math.min(1, Math.max(0, (d - 1.5) / 2.2)))
  return shelf + hole
}

/** Calha do rio: ~75 cm de fundo, ~3 m de largura. */
function riverHeight(x: number, z: number) {
  const d = Math.abs(z - riverZ(x))
  return -0.75 * (1 - Math.min(1, Math.max(0, (d - 0.8) / 1.2)))
}

/**
 * Altura (mundo) do terreno num ponto: depressões do lago e do rio (sempre ≤ 0)
 * mais o relevo das colinas e do bosque (≥ 0). Uma função só para o mapa
 * inteiro, então as áreas casam sem emenda.
 */
export function worldHeight(x: number, z: number) {
  // Ondulação de fundo no sul (longe do lago e do rio): enche os cantos novos
  const south = Math.min(1, Math.max(0, (z - 14) / 10))
  const rolling = south * Math.max(0.15, 1.1 + 0.8 * Math.sin(x * 0.42 + 0.7) * Math.cos(z * 0.33 + 1.1) + 0.45 * Math.sin(x * 0.9 + z * 0.6))
  return Math.min(0, lakeHeight(x, z), riverHeight(x, z)) + hillsHeight(x, z) + forestHeight(x, z) + rolling
}

/** Área do bosque (células x em [x0, x1), z em [z0, z1)). */
const FOREST = { x0: 12, x1: 34, z0: -12, z1: 12 }

/** Relevo do bosque: começa plano junto do quintal e ondula para leste. */
function forestHeight(x: number, z: number) {
  const ramp = Math.min(1, Math.max(0, (x - 12) / 4))
  const fade = ramp * ramp * (3 - 2 * ramp)
  const bump = (cx: number, cz: number, r: number, h: number) => h * Math.exp(-((x - cx) ** 2 + (z - cz) ** 2) / (r * r))
  const hills = bump(22, -4, 5, 2.2) + bump(29, 6, 4, 1.6) + bump(27, -9, 3.5, 1.2) + 0.5 + 0.45 * Math.sin(x * 0.6 + 1) * Math.sin(z * 0.5)
  return Math.max(0, fade * hills)
}

/** Hash 0..1 de uma posição inteira (o lugar das árvores é fixo; a árvore é sorteada). */
function hash2(x: number, z: number, k = 0) {
  const s = Math.sin(x * 127.1 + z * 311.7 + k * 74.7) * 43758.5453
  return s - Math.floor(s)
}

/** Colunas das árvores do bosque: grade com sorteio de posição e algumas clareiras. */
function forestTreeColumns(): [number, number][] {
  const out: [number, number][] = []
  for (let gx = FOREST.x0 + 2; gx < FOREST.x1 - 1; gx += 4)
    for (let gz = FOREST.z0 + 1; gz < FOREST.z1 - 1; gz += 4) {
      if (hash2(gx, gz, 1) < 0.2) continue
      out.push([gx + Math.floor(hash2(gx, gz, 2) * 3), gz + Math.floor(hash2(gx, gz, 3) * 3)])
    }
  return out
}

/** Bloco mais alto da coluna (onde vai a raiz), procurando de cima para baixo. */
function topBlock(world: BlockWorld, x: number, z: number): number | null {
  for (let y = 20; y >= -6; y--) if (world.isSolid(x, y, z)) return y
  return null
}

/**
 * Árvores do bosque: lugar fixo, árvore aleatória (a cada "mapa padrão" o
 * bosque muda). Duas ganham tocha no tronco.
 */
export function buildDefaultTrees(world: BlockWorld, trees: TreeLayer, props?: PropLayer) {
  trees.clear()
  let torches = 0
  for (const [x, z] of [...forestTreeColumns(), ...shoreTreeColumns(), ...wildTreeColumns()]) {
    const y = topBlock(world, x, z)
    if (y === null) continue
    // Nada de árvore dentro d'água (o topo real pode estar abaixo do nível)
    const shape = world.shapeOf(x, y, z)
    const top = y + (shape ? shapeHeight(shape, 0.5, 0.5) : 1)
    if (top < WATER_LEVEL + 0.05) continue
    const seed = Math.random()
    if (!trees.canPlant([x, y, z], seed)) continue
    trees.plant([x, y, z], seed, true)
    // Árvores do lago: tocha no tronco virada para a água (o reflexo agradece)
    if (props && x >= LAKE_AREA.x0 && x < LAKE_AREA.x1 && z >= LAKE_AREA.z0 && z < LAKE_AREA.z1) {
      const dx = -23 - x
      const dz = -z
      const n: Cell = Math.abs(dx) > Math.abs(dz) ? [Math.sign(dx), 0, 0] : [0, 0, Math.sign(dz) || 1]
      props.set([x, y + 1, z], n, 'wall-torch', true)
    }
    // Tocha no primeiro bloco do tronco, virada para o oeste (para quem vem da casa)
    if (props && torches < 2 && (x === 14 || x === 15 || x === 16) && z > -8) {
      props.set([x, y + 1, z], [-1, 0, 0], 'wall-torch', true)
      torches++
    }
  }
  props?.onChange?.()
  trees.onChange?.()
}

/** Árvores contornando o lago e acompanhando as margens do rio (longe da ponte). */
function shoreTreeColumns(): [number, number][] {
  const out: [number, number][] = []
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * Math.PI * 2 + hash2(i, 0, 21) * 0.3
    // Deixa o lado do píer (leste) livre
    if (Math.cos(a) > 0.8) continue
    const r = 8.5 + hash2(i, 0, 22) * 2
    out.push([Math.floor(-23 + Math.cos(a) * r), Math.floor(Math.sin(a) * r * 0.95)])
  }
  // O rio atravessa o mapa inteiro: árvores nas duas margens, de fora a fora
  for (let x = WORLD.x0 + 2; x < WORLD.x1 - 2; x += 3) {
    if (x >= -3 && x <= 4) continue
    const side = hash2(x, 0, 23) < 0.5 ? -1 : 1
    out.push([x, Math.floor(riverZ(x) + side * (3.5 + hash2(x, 0, 24) * 2))])
  }
  return out
}

/** Árvores espalhadas pelos 4 cantos novos (fora do quintal, do bosque, do lago e do rio). */
function wildTreeColumns(): [number, number][] {
  const out: [number, number][] = []
  for (let gx = WORLD.x0 + 2; gx < WORLD.x1 - 1; gx += 4)
    for (let gz = WORLD.z0 + 2; gz < WORLD.z1 - 1; gz += 4) {
      const corner = (gx < -12 || gx >= 12) && (gz < -12 || gz >= 12)
      if (!corner || hash2(gx, gz, 61) > 0.12) continue
      out.push([gx + Math.floor(hash2(gx, gz, 62) * 3), gz + Math.floor(hash2(gx, gz, 63) * 3)])
    }
  return out
}

/** Capim e arbustos na beira d'água (alguns já dentro, como juncos). */
function shoreGrass(): [number, number, number, number, string][] {
  const out: [number, number, number, number, string][] = []
  const shore = (h: number) => h < -0.05 && h > -0.45
  for (const a of [LAKE_AREA, RIVER_AREA])
    for (let x = a.x0; x < a.x1; x++)
      for (let z = a.z0; z < a.z1; z++) {
        const h = a === LAKE_AREA ? lakeHeight(x + 0.5, z + 0.5) : riverHeight(x + 0.5, z + 0.5)
        const bridge = a === RIVER_AREA && x >= -1 && x <= 2
        if (bridge || !shore(h) || hash2(x, z, 31) > 0.45) continue
        const id = hash2(x, z, 32) < 0.15 ? 'flowering-bush' : hash2(x, z, 32) < 0.3 ? 'bush' : 'tall-grass'
        out.push([x + 0.2 + hash2(x, z, 33) * 0.6, 3, z + 0.2 + hash2(x, z, 34) * 0.6, hash2(x, z, 35) * Math.PI, id])
      }
  return out
}

/** Capim espalhado pelo bosque, fora das colunas das árvores. */
function forestGrass(): [number, number, number, number, string][] {
  const taken = new Set(forestTreeColumns().map(([x, z]) => `${x},${z}`))
  const out: [number, number, number, number, string][] = []
  for (let x = FOREST.x0 + 1; x < FOREST.x1 - 1; x++)
    for (let z = FOREST.z0 + 1; z < FOREST.z1 - 1; z++) {
      if (taken.has(`${x},${z}`) || hash2(x, z, 7) > 0.22) continue
      const id = hash2(x, z, 8) < 0.12 ? 'flowering-bush' : hash2(x, z, 8) < 0.25 ? 'bush' : 'tall-grass'
      out.push([x + 0.2 + hash2(x, z, 9) * 0.6, 8, z + 0.2 + hash2(x, z, 10) * 0.6, hash2(x, z, 11) * Math.PI, id])
    }
  return out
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
  for (const [x, z, n] of POST_TORCHES) props.set([x, 1, z], n, torch, true)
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
    // Bosque a leste
    ...forestGrass(),
    // Margens do lago e do rio
    ...shoreGrass(),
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
