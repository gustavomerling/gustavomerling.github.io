import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { findFurniture, furniture as furnitureDefs } from '../../assets/furniture'
import { findItem, items as itemDefs } from '../../assets/items'
import { findProp, mountAccepts, props as propDefs } from '../../assets/props'
import { textures } from '../../assets/textures'
import { createFog } from '../../engine/atmosphere'
import { createRetroRenderer } from '../../engine/createRenderer'
import { Sky } from '../../engine/Sky'
import { createInput, type CaptureMode } from '../../engine/input'
import { flicker, LightPool } from '../../engine/LightPool'
import { createMaterialLibrary } from '../../engine/materials'
import { PlayerController } from '../../engine/PlayerController'
import { VoxelShadowField } from '../../engine/VoxelShadows'
import { Water } from '../../engine/Water'
import { Simulation } from '../../engine/Simulation'
import { WaterCaustics } from '../../engine/WaterCaustics'
import { SurfaceWeather } from '../../engine/SurfaceWeather'
import { BlockWorld, type Cell, type SerializedWorld } from '../../world/BlockWorld'
import {
  footprint as furnitureCells,
  furnitureCenter,
  FurnitureLayer,
  rotationFacing,
  type SerializedFurniture,
} from '../../world/FurnitureLayer'
import { ItemLayer, type SerializedItem } from '../../world/ItemLayer'
import { MonsterLayer } from '../../world/MonsterLayer'
import { PlayerBody } from '../../world/PlayerBody'
import { TreeLayer, type SerializedTree } from '../../world/TreeLayer'
import { treeSpec } from '../../assets/trees'
import { placement, PropLayer, type SerializedProp } from '../../world/PropLayer'
import { Effects, surfaceOf } from '../../game/combat/Effects'
import { PlayerCombat } from '../../game/combat/PlayerCombat'
import { Projectiles, type CastFn, type WorldHit } from '../../game/combat/Projectiles'
import { HOTBAR_SIZE, Inventory } from '../../game/inventory'
import { Hotbar, InventoryScreen } from '../../game/InventoryUI'
import { GameSystems } from '../../game/GameSystems'
import GameHud from '../../game/GameHud'
import { furnitureThumb, itemThumb } from '../furniturePreview'
import { spriteThumb, textureThumb } from '../thumbs'
import { buildDefaultFurniture, buildDefaultItems, buildDefaultMap, buildDefaultProps, buildDefaultTrees, buildFlatMap, RIVER, SPAWN, WATER_AREA, WATER_LEVEL } from './defaultMap'
import { buildDungeonMap, decorateDungeon } from './dungeonMap'
import SpawnMenu from './SpawnMenu'
import { CHUNK, InfiniteWorld } from '../../world/infinite'
import { TOOLS, type ToolId } from './tools'

const STORAGE_KEY = 'dungeon:sandbox:v1'
const PROPS_KEY = 'dungeon:sandbox:props:v1'
const FURNITURE_KEY = 'dungeon:sandbox:furniture:v1'
const ITEMS_KEY = 'dungeon:sandbox:items:v1'
const TREES_KEY = 'dungeon:sandbox:trees:v1'
/** Alcance (m) para usar coisas com E */
const USE_REACH = 2.6
/** rad/s ao girar com setas ou bordas da tela */
const TURN_SPEED = 2.4
/** a partir de quanto (0..1 do centro à borda) o cursor começa a girar a câmera */
const EDGE = 0.7

interface Hud {
  fps: number
  /** Hora do dia (HH:MM). */
  clock: string
  pos: string
  blocks: number
  props: number
  furniture: number
  items: number
  noclip: boolean
  fullbright: boolean
  handTorch: boolean
  arrows: number
  monsters: number
  target: string
  /** Dica de uso ("E abrir") quando mirando algo usável */
  use: string
}

/** Jogo (armas, hotbar) ou ferramentas de construção (Q alterna). */
type Mode = 'play' | 'tools'

interface SandboxApi {
  lock(): void
  closeMenu(relock: boolean): void
  closeInventory(): void
  defaultMap(): void
  flatMap(): void
  dungeonMap(): void
  infiniteMap(): void
  spawnMonster(): void
  clearMonsters(): void
}

type UndoEntry =
  | { kind: 'block'; x: number; y: number; z: number; prev: string | null }
  | { kind: 'prop'; cell: Cell; normal: Cell; prev: string | null }
  | { kind: 'furniture-add'; key: string }
  | { kind: 'furniture-remove'; origin: Cell; rot: number; id: string; open: boolean }
  | { kind: 'item-add'; key: number }
  | { kind: 'item-remove'; pos: THREE.Vector3; yaw: number; id: string; key: number }
  | { kind: 'tree-add'; key: string }
  | { kind: 'tree-remove'; cell: Cell; seed: number }

const GHOST_OK = 0x80ff80
const GHOST_BAD = 0xff4040
const GHOST_PAINT = 0x60d0ff
const GHOST_REMOVE = 0xff9040

export default function SandboxPage() {
  const mountRef = useRef<HTMLDivElement>(null)
  const [tool, setTool] = useState<ToolId>('build')
  const [texId, setTexId] = useState('stone-wall')
  const [propId, setPropId] = useState('wall-torch')
  const [furnitureId, setFurnitureId] = useState('wooden-door')
  const [itemId, setItemId] = useState('goblet')
  const [menuOpen, setMenuOpen] = useState(false)
  const [mode, setMode] = useState<Mode>('play')
  const [invOpen, setInvOpen] = useState(false)
  const [inventory] = useState(() => Inventory.starter())
  const [capture, setCapture] = useState<CaptureMode>('none')
  const [game, setGame] = useState<GameSystems | null>(null)
  const [hud, setHud] = useState<Hud>({ fps: 0, clock: '', pos: '', blocks: 0, props: 0, furniture: 0, items: 0, noclip: false, fullbright: false, handTorch: false, arrows: 0, monsters: 0, target: '', use: '' })

  // Espelho do estado React para o loop do jogo ler sem re-render.
  const live = useRef({ tool, texId, propId, furnitureId, itemId, menuOpen, mode, invOpen })
  useEffect(() => {
    live.current = { tool, texId, propId, furnitureId, itemId, menuOpen, mode, invOpen }
  }, [tool, texId, propId, furnitureId, itemId, menuOpen, mode, invOpen])
  const api = useRef<SandboxApi | null>(null)

  useEffect(() => {
    const container = mountRef.current!

    // --- Cena ---
    const scene = new THREE.Scene()
    // Névoa longa e fraca (nunca cobre tudo): os morros ao longe continuam visíveis
    scene.fog = createFog(0x0b0908)
    const camera = new THREE.PerspectiveCamera(70, 1, 0.05, 100)
    scene.add(camera)

    // Céu com ciclo dia/noite: domo procedural, sol, lua e luz ambiente
    const sky = new Sky(scene)
    // Tocha na mão esquerda: a luz segue a ponta da tocha. Fica sempre na cena
    // e só muda a intensidade, para não recompilar shaders.
    const handLight = new THREE.PointLight(0xffb060, 0, 14, 1.5)
    scene.add(handLight)

    // Sombras por voxel: toda PointLight é bloqueada por blocos sólidos
    const voxelShadows = new VoxelShadowField(camera)
    // Cáusticas no fundo da água: encadeadas DEPOIS da sombra de voxel
    const caustics = new WaterCaustics(WATER_AREA, WATER_LEVEL)
    const surfaceWeather = new SurfaceWeather()
    const materials = createMaterialLibrary({
      patch: (m) => {
        voxelShadows.patch(m)
        caustics.patch(m)
        // Sombra das nuvens, molhado/poças e neve acumulada: DEPOIS das cáusticas
        surfaceWeather.patch(m)
      },
    })
    const world = new BlockWorld(materials)
    world.occupancy = voxelShadows
    scene.add(world.group)
    /** Algo embaixo dos objetos pode ter sumido: assentar de novo depois de remontar os chunks. */
    let needsSettle = true
    /** Blocos mudaram: refazer o mapa de profundidade da água (com folga: é a área toda). */
    let depthDirty = false
    let depthTimer = 0
    /** Mundo infinito ativo: sem saves no localStorage (nada de serializar o mundo a cada mudança). */
    let infinite: InfiniteWorld | null = null
    let infiniteSpawn = { x: 0, y: 0, z: 0, yaw: 0 }
    world.onChange = () => {
      if (infinite) return
      depthDirty = true
      localStorage.setItem(STORAGE_KEY, JSON.stringify(world.serialize()))
      needsSettle = true
    }

    const lightPool = new LightPool(scene, 8)
    // Props com modelo 3D (espelho) usam os materiais do mundo (sombras de voxel)
    const props = new PropLayer((id, variant) => materials.get(id, variant))
    scene.add(props.group)
    props.onChange = () => {
      if (!infinite) localStorage.setItem(PROPS_KEY, JSON.stringify(props.serialize()))
      lightPool.invalidate()
    }

    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved) world.load(JSON.parse(saved) as SerializedWorld)
      else buildDefaultMap(world)
    } catch {
      buildDefaultMap(world)
    }
    try {
      const saved = localStorage.getItem(PROPS_KEY)
      if (saved) props.load(JSON.parse(saved) as SerializedProp[])
      else buildDefaultProps(props)
    } catch {
      buildDefaultProps(props)
    }

    // Móveis: materiais próprios, com o raio de sombra saindo da célula do
    // móvel (porta fechada marca a própria célula como sólida)
    const furnitureMaterials = createMaterialLibrary({ patch: (m) => voxelShadows.patch(m, 0.55) })
    const furniture = new FurnitureLayer((id, variant) => furnitureMaterials.get(id, variant))
    furniture.occupancy = voxelShadows
    scene.add(furniture.group)
    furniture.onChange = () => {
      if (!infinite) localStorage.setItem(FURNITURE_KEY, JSON.stringify(furniture.serialize()))
      lightPool.invalidate()
      needsSettle = true
    }
    try {
      const saved = localStorage.getItem(FURNITURE_KEY)
      if (saved) furniture.load(JSON.parse(saved) as SerializedFurniture[])
      else buildDefaultFurniture(furniture)
    } catch {
      buildDefaultFurniture(furniture)
    }

    // Objetos de superfície: materiais dos blocos (o raio de sombra sai rente à superfície)
    const items = new ItemLayer((id, variant) => materials.get(id, variant))
    scene.add(items.group)
    items.onChange = () => {
      if (!infinite) localStorage.setItem(ITEMS_KEY, JSON.stringify(items.serialize()))
      lightPool.invalidate()
    }
    try {
      const saved = localStorage.getItem(ITEMS_KEY)
      if (saved) items.load(JSON.parse(saved) as SerializedItem[])
      else buildDefaultItems(items)
    } catch {
      buildDefaultItems(items)
    }

    // Árvores: raiz e tronco são blocos do mundo (já carregados com ele); galhos e copa à parte
    // Folhas: material próprio SEM sombra de voxel — são muitas camadas recortadas
    // uma atrás da outra, e a sombra custa por pixel em cada camada
    const leafMaterials = createMaterialLibrary()
    const trees = new TreeLayer(world, (id, variant) => materials.get(id, variant), (id, variant) => leafMaterials.get(id, variant))
    scene.add(trees.group)
    // Tochas presas em tronco encostam na casca (não na face do bloco)
    props.faceOf = (cell, normal) => trees.trunkFace(cell, normal)
    trees.onChange = () => {
      if (!infinite) localStorage.setItem(TREES_KEY, JSON.stringify(trees.serialize()))
      lightPool.invalidate()
      needsSettle = true
    }
    try {
      const saved = localStorage.getItem(TREES_KEY)
      if (saved) trees.load(JSON.parse(saved) as SerializedTree[])
      else buildDefaultTrees(world, trees, props)
    } catch {
      buildDefaultTrees(world, trees, props)
    }
    // Props carregados antes das árvores: recoloca (as tochas de tronco vão para a casca)
    props.load(props.serialize())

    /**
     * "Gravidade" dos objetos: cada um desce até a primeira superfície abaixo
     * (bloco, móvel ou outro objeto). Os de baixo assentam primeiro.
     */
    const down = new THREE.Raycaster(new THREE.Vector3(), new THREE.Vector3(0, -1, 0), 0, 30)
    const settleItems = () => {
      let moved = false
      for (const { key, pos } of items.list()) {
        down.ray.origin.set(pos.x, pos.y + 0.03, pos.z)
        const hit = down
          .intersectObjects([world.group, furniture.group, items.group], true)
          .find((h) => h.object.userData.item !== key && !h.object.userData.flame)
        if (hit && Math.abs(hit.point.y - pos.y) > 0.002) {
          items.setHeight(key, hit.point.y)
          moved = true
        }
      }
      if (moved) items.onChange?.()
    }

    const solid = (x: number, y: number, z: number) => world.isSolid(x, y, z) || furniture.isSolid(x, y, z)
    // Terreno: célula de bloco com topo inclinado (móvel na mesma célula = cubo cheio)
    const top = (x: number, y: number, z: number, x0: number, x1: number, z0: number, z1: number) =>
      furniture.isSolid(x, y, z) ? null : world.cellTop(x, y, z, x0, x1, z0, z1)
    // Água do lago (oeste) e do rio (norte): um plano só cobrindo as duas áreas;
    // o terreno acima do nível da água a esconde
    // (a profundidade vem do relevo do mapa padrão: cor do raso e espuma na margem)
    /**
     * Profundidade da água lida dos BLOCOS (topo da coluna, com rampas), não da
     * fórmula do mapa: vale para mapa salvo, editado ou dungeon.
     */
    const waterDepthFromWorld = (x: number, z: number) => {
      const cx = Math.floor(x)
      const cz = Math.floor(z)
      // Começa logo acima do nível (teto de dungeon/telhado não conta; morro já dá "seco")
      for (let cy = 1; cy >= -8; cy--)
        if (world.isSolid(cx, cy, cz)) return WATER_LEVEL - (world.cellTop(cx, cy, cz, x, x, z, z) ?? cy + 1)
      return 3
    }
    const water = new Water(WATER_AREA, WATER_LEVEL, RIVER, waterDepthFromWorld)

    scene.add(water.mesh)
    /** Ondas por monstro dentro d'água: [cronômetro, x, z] do último quadro. */
    const monsterWade = new Map<number, [number, number, number]>()
    const inArea = (a: { x0: number; x1: number; z0: number; z1: number }, x: number, z: number) => x >= a.x0 && x < a.x1 && z >= a.z0 && z < a.z1
    let rippleTimer = 0
    let wasWet = false
    /** Velocidade suavizada dentro da água (agitação contínua da superfície). */
    let bodySpeed = 0
    /** Alterna o pé do rastro (±1). */
    let stepSide = 1
    const lastFeet = new THREE.Vector3()

    const player = new PlayerController(camera, solid, top)
    player.colliders = () => trees.colliders
    // Água funda: nada/boia; rio: correnteza empurra rio abaixo
    player.water = water
    // Corpo de blocos do jogador (pés, braços e sombra; a cabeça só faz sombra)
    const body = new PlayerBody((id, variant) => materials.get(id, variant), 'villager-skin:2', player)
    scene.add(body.root)
    // No espelho a cabeça aparece (em primeira pessoa ela fica escondida: a câmera está dentro)
    const heads: THREE.Object3D[] = []
    body.root.traverse((o) => o.userData.bodyPart === 'head' && heads.push(o))
    props.beforeMirror = () => heads.forEach((h) => (h.visible = true))
    props.afterMirror = () => heads.forEach((h) => (h.visible = false))
    const respawn = () => {
      const sp = infinite ? infiniteSpawn : SPAWN
      player.position.set(sp.x, sp.y, sp.z)
      player.yaw = sp.yaw
      player.pitch = 0
      player.vy = 0
    }
    respawn()

    // --- Monstros procedurais ---
    const monsters = new MonsterLayer({ patchMaterial: (m) => voxelShadows.patch(m) })
    scene.add(monsters.group)
    /** Altura do chão sob (x, y, z): primeiro bloco sólido descendo (dentro de parede = topo dela). */
    const groundHeight = (x: number, y: number, z: number): number | null => {
      const cx = Math.floor(x)
      const cz = Math.floor(z)
      for (let cy = Math.floor(y + 0.6); cy >= Math.floor(y) - 12; cy--)
        if (solid(cx, cy, cz)) return top(cx, cy, cz, x, x, z, z) ?? cy + 1
      return null
    }
    const spawnMonster = () => {
      // 4 m à frente do jogador, no chão (se for parede, mais perto)
      const fwd = new THREE.Vector3(-Math.sin(player.yaw), 0, -Math.cos(player.yaw))
      for (const d of [4, 3, 2]) {
        const p = player.position.clone().addScaledVector(fwd, d)
        const g = groundHeight(p.x, player.position.y + 0.5, p.z)
        if (g !== null && g - player.position.y < 0.7) return monsters.spawn(p.setY(g))
      }
      return monsters.spawn(player.position.clone().addScaledVector(fwd, 1.5))
    }

    // --- Combate: raio contra o mundo, efeitos, projéteis e as mãos do jogador ---
    const castRay = new THREE.Raycaster()
    const castWorld: CastFn = (origin, dir, far, opts) => {
      castRay.set(origin, dir)
      castRay.far = far
      let best: WorldHit | null = null
      // Blocos: a textura vem do material da face (a célula erra em quinas exatas)
      const b = castRay.intersectObjects(world.group.children, false)[0]
      if (b?.face) {
        const mat = (b.object as THREE.Mesh).material
        const m = Array.isArray(mat) ? mat[b.face.materialIndex] : mat
        best = {
          distance: b.distance,
          point: b.point,
          normal: b.face.normal.clone().transformDirection(b.object.matrixWorld),
          surface: surfaceOf(m?.userData.textureId),
        }
      }
      const f = castRay
        .intersectObjects(furniture.group.children, true)
        .find((h) => h.object instanceof THREE.Mesh && !h.object.userData.flame && !h.object.userData.decal)
      if (f && (!best || f.distance < best.distance)) {
        const mesh = f.object as THREE.Mesh
        const mat = Array.isArray(mesh.material) ? mesh.material[f.face?.materialIndex ?? 0] : mesh.material
        best = {
          distance: f.distance,
          point: f.point,
          normal: f.face ? f.face.normal.clone().transformDirection(mesh.matrixWorld) : dir.clone().negate(),
          surface: surfaceOf(mat?.userData.textureId),
          attach: mesh,
        }
      }
      // Troncos e galhos: madeira (flecha crava)
      const tr = castRay.intersectObjects(trees.group.children, true).find((h) => !h.object.userData.leaves)
      if (tr && (!best || tr.distance < best.distance)) {
        const mesh = tr.object as THREE.Mesh
        best = {
          distance: tr.distance,
          point: tr.point,
          normal: tr.face ? tr.face.normal.clone().transformDirection(mesh.matrixWorld) : dir.clone().negate(),
          surface: surfaceOf((mesh.material as THREE.Material).userData.textureId),
          attach: mesh,
        }
      }
      const mh = monsters.raycast(castRay)
      if (mh && (!best || mh.distance < best.distance))
        best = { distance: mh.distance, point: mh.point, normal: dir.clone().negate(), surface: 'flesh', monsterId: mh.id }
      const it = items.raycast(castRay)
      if (it && (!best || it.distance < best.distance)) {
        const plant = it.def.category === 'ground'
        if (!plant || opts?.plants)
          best = {
            distance: it.distance,
            point: it.point,
            normal: it.normal,
            surface: plant ? 'plant' : it.def.category === 'character' ? 'flesh' : 'other',
            itemKey: it.key,
            attach: plant ? undefined : it.object,
          }
      }
      return best
    }
    const effects = new Effects({
      solid: (x, y, z) => world.isSolid(x, y, z),
      hideItem: (k, hidden) => items.hide(k, hidden),
      blocked: (at) => Math.hypot(at.x - player.position.x, at.z - player.position.z) < 1,
      lightsChanged: () => lightPool.invalidate(),
    })
    scene.add(effects.group)
    // Ambiente: vento, clima (chuva/relâmpago), vaga-lumes, poeira, fumaça das chamas, passos e quedas
    const sim = new Simulation({
      solid,
      top: (x, y, z) => top(x, y, z, x + 0.5, x + 0.5, z + 0.5, z + 0.5),
      texture: (x, y, z) => world.get(x, y, z),
      particles: effects,
      flames: () => [props.lightSources, furniture.lightSources, items.lightSources],
      waterLevel: WATER_LEVEL,
      inWater: (p) => p.y < WATER_LEVEL - 0.02 && inArea(water.area, p.x, p.z),
    })
    scene.add(sim.group)
    // Vento só mexe nas chamas e arbustos ao ar livre
    lightPool.exposure = sim.exposure
    items.exposure = sim.exposure
    const projectiles = new Projectiles((id, v) => materials.get(id, v), castWorld, effects, () => lightPool.invalidate())
    scene.add(projectiles.group)
    // Flechas que caem na água boiam e derivam; bolas de fogo apagam em vapor
    projectiles.water = water
    const combat = new PlayerCombat(body, inventory, (id, v) => materials.get(id, v), castWorld, effects, projectiles)
    scene.add(combat.group)
    /** Golpe num monstro: sangue (ou pó) e, se morreu, uma nuvem de partes. */
    const hurtMonster = (id: number, amount: number, push: THREE.Vector3) => {
      const r = monsters.damage(id, amount, push)
      if (!r?.killed) return
      effects.burst(r.position, new THREE.Vector3(0, 1, 0), { count: 30, color: [0x8a1010, 0x5a0808, 0x3a2a20], speed: [1.5, 4], life: [0.5, 1.1], size: [0.04, 0.09], gravity: 9, spread: 1.2, shrink: false })
      effects.burst(r.position, new THREE.Vector3(0, 1, 0), { count: 10, color: [0x2a2420, 0x3a332c], speed: [0.4, 1], life: [0.8, 1.4], size: [0.12, 0.2], gravity: -1, drag: 1.5, spread: 1, shrink: false })
    }
    combat.onDamage = hurtMonster
    // Sistemas de jogo: áudio procedural, vida/vigor do jogador, coisas quebráveis, escadas
    const game = new GameSystems({
      camera, player, world, furniture, items, monsters, combat, projectiles, effects, sim, water, groundHeight, respawn,
      flames: () => [props.lightSources, furniture.lightSources, items.lightSources, effects.lightSources],
    })
    queueMicrotask(() => setGame(game))
    projectiles.onDamage = hurtMonster
    projectiles.onAreaDamage = (center, radius, damage) => {
      for (const m of monsters.list()) {
        const d = m.position.distanceTo(center)
        if (d < radius) hurtMonster(m.id, damage * (1 - d / radius), m.position.clone().sub(center).setY(0.3).normalize().multiplyScalar(5))
      }
    }

    // Contorno do alvo (caixa unitária, escalada para props)
    const ghost = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.BoxGeometry(1.02, 1.02, 1.02)),
      new THREE.LineBasicMaterial({ color: 0xffd060, fog: false }),
    )
    ghost.visible = false
    scene.add(ghost)
    /** size: [largura, altura] (props) ou [x, y, z] (móveis) */
    const showGhost = (pos: THREE.Vector3, color: number, size?: readonly number[]) => {
      ghost.position.copy(pos)
      ghost.scale.set(size?.[0] ?? 1, size?.[1] ?? 1, size?.[2] ?? size?.[0] ?? 1)
      ;(ghost.material as THREE.LineBasicMaterial).color.set(color)
      ghost.visible = true
    }

    const input = createInput(container)
    const offLock = input.onLockChange(setCapture)

    // --- Ações (com desfazer) ---
    const undo: UndoEntry[] = []
    const pushUndo = (e: UndoEntry) => {
      undo.push(e)
      if (undo.length > 1000) undo.shift()
    }
    const setBlock = (x: number, y: number, z: number, tex: string | null) => {
      const prev = world.set(x, y, z, tex)
      if (prev !== tex) pushUndo({ kind: 'block', x, y, z, prev })
    }
    const setProp = (cell: Cell, normal: Cell, id: string | null) => {
      const prev = props.set(cell, normal, id)
      if (prev !== id) pushUndo({ kind: 'prop', cell, normal, prev })
    }
    const placeFurniture = (origin: Cell, rot: number, id: string) => {
      const def = findFurniture(id)
      if (!def) return
      furniture.set(origin, rot, id)
      pushUndo({ kind: 'furniture-add', key: FurnitureLayer.keyFor(def, origin) })
    }
    const removeFurniture = (key: string) => {
      const removed = furniture.removeKey(key)
      if (removed) pushUndo({ kind: 'furniture-remove', ...removed })
    }
    const placeItem = (pos: THREE.Vector3, yaw: number, id: string) => {
      const key = items.add(pos, yaw, id)
      if (key !== null) pushUndo({ kind: 'item-add', key })
    }
    const removeItem = (key: number) => {
      const removed = items.remove(key)
      if (removed) pushUndo({ kind: 'item-remove', ...removed })
    }
    const plantTree = (cell: Cell, seed: number) => {
      pushUndo({ kind: 'tree-add', key: trees.plant(cell, seed) })
    }
    const removeTree = (key: string) => {
      // Tochas presas no tronco caem junto
      for (const c of trees.trunkOf(key))
        for (const n of [[1, 0, 0], [-1, 0, 0], [0, 0, 1], [0, 0, -1]] as Cell[]) if (props.get(c, n)) props.set(c, n, null)
      const removed = trees.remove(key)
      if (removed) pushUndo({ kind: 'tree-remove', ...removed })
    }
    /** Próxima árvore da ferramenta: já sorteada, para o contorno mostrar a altura do tronco. */
    let nextTreeSeed = Math.random()
    const undoLast = () => {
      const u = undo.pop()
      if (!u) return
      if (u.kind === 'block') world.set(u.x, u.y, u.z, u.prev)
      else if (u.kind === 'prop') props.set(u.cell, u.normal, u.prev)
      else if (u.kind === 'furniture-add') furniture.removeKey(u.key)
      else if (u.kind === 'furniture-remove') furniture.set(u.origin, u.rot, u.id, false, u.open)
      else if (u.kind === 'item-add') items.remove(u.key)
      else if (u.kind === 'tree-add') trees.remove(u.key)
      else if (u.kind === 'tree-remove') trees.plant(u.cell, u.seed)
      else items.add(u.pos, u.yaw, u.id, false, u.key)
    }

    const openMenu = () => {
      live.current.menuOpen = true
      setMenuOpen(true)
      input.exitLock()
    }
    const closeMenu = (relock: boolean) => {
      live.current.menuOpen = false
      setMenuOpen(false)
      if (relock) input.requestLock()
    }
    const openInventory = () => {
      live.current.invOpen = true
      setInvOpen(true)
      input.exitLock()
    }
    const closeInventory = () => {
      live.current.invOpen = false
      setInvOpen(false)
      input.requestLock()
    }
    const toggleMode = () => {
      const next: Mode = live.current.mode === 'play' ? 'tools' : 'play'
      live.current.mode = next
      setMode(next)
    }
    /** Mapa trocado: efeitos e flechas presas no mapa antigo somem. */
    const resetCombat = () => {
      game.reset()
      effects.reset()
      projectiles.clear()
      sim.invalidate()
    }
    /** Tira móveis, objetos e árvores do mapa antigo. */
    const clearLayers = () => {
      props.clear()
      props.onChange?.()
      furniture.clear()
      furniture.onChange?.()
      items.clear()
      items.onChange?.()
      trees.clear()
      trees.onChange?.()
    }

    /** Sai do mundo infinito: água e sombras voltam ao lugar do mapa fixo (antes de montar o mapa novo). */
    const exitInfinite = () => {
      if (!infinite) return
      infinite.dispose()
      infinite = null
      voxelShadows.moveTo([-64, -16, -64])
      water.setRiver(RIVER)
      water.setArea(WATER_AREA, waterDepthFromWorld)
    }

    api.current = {
      lock: () => input.requestLock(),
      closeMenu,
      closeInventory,
      spawnMonster: () => void spawnMonster(),
      clearMonsters: () => monsters.clear(),
      // O mundo limpa o campo de sombras; os móveis vêm depois e remarcam suas células
      defaultMap: () => {
        exitInfinite()
        resetCombat()
        monsters.clear()
        buildDefaultMap(world)
        buildDefaultProps(props)
        buildDefaultFurniture(furniture)
        buildDefaultItems(items)
        buildDefaultTrees(world, trees, props)
        water.bakeDepth(waterDepthFromWorld)
        sky.mist = true
        undo.length = 0
        respawn()
      },
      flatMap: () => {
        exitInfinite()
        resetCombat()
        monsters.clear()
        buildFlatMap(world)
        clearLayers()
        water.bakeDepth(waterDepthFromWorld)
        sky.mist = true
        undo.length = 0
        respawn()
      },
      dungeonMap: () => {
        exitInfinite()
        resetCombat()
        monsters.clear()
        const layout = buildDungeonMap(world, { spawn: SPAWN })
        clearLayers()
        // Depois de limpar as camadas: portas, tochas, móveis e objetos da dungeon
        decorateDungeon(layout, props, furniture, items)
        // Água só nas salas alagadas (no resto o plano do lago fica sob o piso);
        // sem névoa de manhã dentro da dungeon
        water.bakeDepth(waterDepthFromWorld)
        sky.mist = false
        undo.length = 0
        respawn()
      },
      // Mundo infinito: seed nova, chunks gerados em volta do jogador (sem rio do mapa padrão)
      infiniteMap: () => {
        exitInfinite()
        resetCombat()
        monsters.clear()
        // Cria antes de limpar: com o modo ativo os onChange não sobrescrevem o save do mapa fixo
        infinite = new InfiniteWorld({ world, trees, items, furniture, shadows: voxelShadows, water, changed: () => lightPool.invalidate() }, (Math.random() * 2 ** 32) >>> 0)
        world.clear()
        clearLayers()
        undo.length = 0
        sky.mist = true
        water.setRiver({ base: 1e7, amp: 0, freq: 0 })
        infiniteSpawn = infinite.spawn()
        respawn()
        infinite.update(player.position)
      },
    }

    /** Atualiza a seleção no espelho (vale já neste frame) e no React (HUD). */
    const select = (sel: { tool?: ToolId; texId?: string; propId?: string; furnitureId?: string; itemId?: string }) => {
      Object.assign(live.current, sel)
      if (sel.tool) setTool(sel.tool)
      if (sel.texId) setTexId(sel.texId)
      if (sel.propId) setPropId(sel.propId)
      if (sel.furnitureId) setFurnitureId(sel.furnitureId)
      if (sel.itemId) setItemId(sel.itemId)
    }

    const cycle = <T extends { id: string }>(list: T[], current: string, step: number) => {
      const i = list.findIndex((t) => t.id === current)
      const n = list.length
      return list[(((i + step) % n) + n) % n].id
    }

    // --- Loop ---
    const raycaster = new THREE.Raycaster()
    raycaster.far = 10
    const aim = new THREE.Vector2(0, 0)
    let fullbright = false
    /** chave do móvel em que o jogador está sentado */
    let seatedOn: string | null = null
    let time = 0
    let frames = 0
    let fpsTimer = 0
    let fps = 0
    let hudTimer = 0

    const engine = createRetroRenderer(container, scene, camera, (dt) => {
      const s = live.current
      time += dt

      // Q: jogo ⇄ ferramentas (fecha o catálogo se estiver aberto)
      if (input.wasPressed('KeyQ') && !s.invOpen) {
        if (s.menuOpen) closeMenu(true)
        toggleMode()
      }
      // Tab: catálogo (só no modo ferramentas)
      if (input.wasPressed('Tab') && !s.invOpen) {
        if (s.menuOpen) closeMenu(true)
        else if (s.mode === 'tools') openMenu()
      }
      if (s.menuOpen && input.wasPressed('Escape')) closeMenu(false)
      // I: inventário (no modo jogo)
      if (input.wasPressed('KeyI') && !s.menuOpen) {
        if (s.invOpen) closeInventory()
        else if (input.captured && s.mode === 'play') openInventory()
      }
      if (s.invOpen && input.wasPressed('Escape')) closeInventory()

      const active = input.captured && !s.menuOpen && !s.invOpen
      const play = s.mode === 'play'
      if (active) {
        if (play) {
          for (let i = 0; i < HOTBAR_SIZE; i++) if (input.wasPressed(`Digit${i + 1}`)) inventory.select(i)
        } else {
          if (input.wasPressed('Digit1')) select({ tool: 'build' })
          if (input.wasPressed('Digit2')) select({ tool: 'paint' })
          if (input.wasPressed('Digit3')) select({ tool: 'prop' })
          if (input.wasPressed('Digit4')) select({ tool: 'furniture' })
          if (input.wasPressed('Digit5')) select({ tool: 'item' })
          if (input.wasPressed('Digit6')) select({ tool: 'tree' })
          if (input.wasPressed('KeyZ')) undoLast()
        }
        if (input.wasPressed('KeyM')) spawnMonster()
        if (input.wasPressed('KeyV')) player.noclip = !player.noclip
        if (input.wasPressed('KeyF')) fullbright = !fullbright
        if (input.wasPressed('KeyR')) respawn()
        // Pular 2 horas com [ e ]
        if (input.wasPressed('BracketLeft')) sky.time = (sky.time - 2 / 24 + 1) % 1
        if (input.wasPressed('BracketRight')) sky.time = (sky.time + 2 / 24) % 1
        // N: próximo clima (limpo → nublado → chuva → tempestade → neve)
        if (input.wasPressed('KeyN')) sim.weather.cycle()

        const { dx, dy } = input.mouseDelta
        player.look(dx, dy)

        // Setas giram a câmera (sempre)
        const arrows = (c: string) => (input.isDown(c) ? 1 : 0)
        player.turn(
          (arrows('ArrowLeft') - arrows('ArrowRight')) * TURN_SPEED * dt,
          (arrows('ArrowUp') - arrows('ArrowDown')) * TURN_SPEED * 0.6 * dt,
        )

        // Modo livre: câmera gira com o cursor perto das bordas (estilo Daggerfall)
        if (input.mode === 'free' && input.pointer.inside) {
          const edge = (v: number) => Math.sign(v) * Math.max(0, (Math.abs(v) - EDGE) / (1 - EDGE))
          player.turn(-edge(input.pointer.x) * TURN_SPEED * dt, edge(input.pointer.y) * TURN_SPEED * 0.6 * dt)
        }

        if (input.wheel && play) inventory.select((((inventory.selected + input.wheel) % HOTBAR_SIZE) + HOTBAR_SIZE) % HOTBAR_SIZE)
        else if (input.wheel) {
          const step = input.wheel
          if (s.tool === 'prop') select({ propId: cycle(propDefs, s.propId, step) })
          else if (s.tool === 'furniture') select({ furnitureId: cycle(furnitureDefs, s.furnitureId, step) })
          else if (s.tool === 'item') select({ itemId: cycle(itemDefs, s.itemId, step) })
          else select({ texId: cycle(textures, s.texId, step) })
        }
      }

      // Sentado: E ou qualquer tecla de movimento levanta; cadeira removida também
      let usedE = false
      if (seatedOn) {
        const moved = ['KeyW', 'KeyA', 'KeyS', 'KeyD', 'Space'].some((c) => input.wasPressed(c))
        const pressedE = active && input.wasPressed('KeyE')
        if (!furniture.seatOf(seatedOn) || (active && moved) || pressedE) {
          player.stand()
          seatedOn = null
          usedE = pressedE
        }
      }

      const key = (c: string) => (active && !game.dead && input.isDown(c) ? 1 : 0)
      player.update(dt, {
        forward: key('KeyW') - key('KeyS'),
        right: key('KeyD') - key('KeyA'),
        up: key('Space') - key('KeyC'),
        run: key('ShiftLeft') === 1 && game.canRun,
        jump: key('Space') === 1,
      })
      // Poeira dos passos, pouso forte (anel de poeira + tremor da câmera)
      sim.afterPlayer(dt, player, camera)
      // Passos, ambiente, vida/vigor, golpes de monstro, quebráveis
      game.update(dt, input, active, key('ShiftLeft') === 1 && key('KeyW') + key('KeyA') + key('KeyS') + key('KeyD') > 0)
      // Armas: botões do mouse só no modo jogo, com o mouse capturado
      const fight = active && play
      combat.update(
        dt,
        time,
        camera,
        {
          primary: fight && input.mouseDown(0),
          primaryPressed: fight && input.clicked(0) && game.canAttack,
          primaryReleased: input.released(0),
          secondary: fight && input.mouseDown(2),
        },
        play && !s.invOpen,
      )
      // Na água rasa o passo fica mais pesado (vadeando)
      const wading = !player.noclip && player.position.y < WATER_LEVEL - 0.02 && inArea(water.area, player.position.x, player.position.z)
      // (nadando a velocidade já é a do nado, sem o peso extra)
      player.speedScale = combat.speedScale * (wading && !player.swimming ? 0.65 : 1)
      // Corpo do jogador: segue os pés, anda conforme a velocidade; braços na pose das armas
      body.update(dt, player, camera)
      combat.afterPose(camera)
      projectiles.update(dt)
      monsters.update(dt, time, player.position, groundHeight)
      effects.update(dt, time, camera)
      // Vento, clima, vaga-lumes, poeira e fumaça (antes do céu: ele lê nuvens/chuva/relâmpago)
      sim.update(dt, time, camera, sky)
      // Clima → água: ondas a favor do vento médio (sem rajadas: muda devagar) e anéis da chuva
      water.setWind(Math.cos(sim.wind.angle), Math.sin(sim.wind.angle), sim.wind.strength / 2.4)
      water.setRain(sim.weather.rain)

      // Céu e luzes do dia/noite
      sky.update(dt, camera)
      if (fullbright) sky.ambient.intensity = 2.6
      const handTorch = combat.torchLit && !player.seated
      if (handTorch) handLight.position.copy(combat.torchTip).y += 0.08
      handLight.intensity = handTorch ? 22 * flicker(time, 0.37, 0.18) : 0
      lightPool.update(dt, time, camera.position, [
        ...props.lightSources,
        ...furniture.lightSources,
        ...items.lightSources,
        ...effects.lightSources,
        ...projectiles.lightSources,
      ])
      props.update(time, camera)
      items.update(time, camera)
      // Arbustos: vento, o jogador passando por dentro e as ondas das explosões
      items.updateFlex(dt, time, [player, ...effects.flexBodies])
      // Personagens: esqueleto + sombra acompanhando
      items.animate(dt, time)
      trees.update(time)
      // Água: pés abaixo do nível dentro do lago/rio deixam ondas (mais quando anda)
      water.update(time)
      depthTimer -= dt
      if (depthDirty && depthTimer <= 0) {
        depthDirty = false
        depthTimer = 0.5
        water.bakeDepth(waterDepthFromWorld)
      }
      caustics.update(time)
      surfaceWeather.update(sim.weather, sky)
      // Câmera mergulhada: tinta, névoa d'água e ondulação na pós (rampa curta na superfície)
      {
        const eye = camera.position
        const under = water.contains(eye.x, eye.z) ? (water.surfaceAt(eye.x, eye.z) - eye.y) / 0.06 + 0.5 : 0
        engine.effects.setUnderwater(under)
      }
      // Monstros vadeando: anéis de tempos em tempos (mais seguidos andando), só perto da câmera
      {
        const seen = new Set<number>()
        for (const m of monsters.list()) {
          const p = m.position
          if (!water.contains(p.x, p.z) || p.y > WATER_LEVEL - 0.02 || p.distanceToSquared(camera.position) > 30 * 30) continue
          seen.add(m.id)
          const st = monsterWade.get(m.id) ?? [Math.random() * 0.5, p.x, p.z]
          const moved = Math.hypot(p.x - st[1], p.z - st[2]) > dt * 0.4
          st[0] -= dt
          if (st[0] <= 0) {
            water.ripple(p.x, p.z, time, moved ? 1.3 : 0.4)
            st[0] = moved ? 0.35 + Math.random() * 0.15 : 1.6 + Math.random()
          }
          st[1] = p.x
          st[2] = p.z
          monsterWade.set(m.id, st)
        }
        for (const id of monsterWade.keys()) if (!seen.has(id)) monsterWade.delete(id)
      }
      {
        const f = player.position
        const wet = !player.noclip && f.y < WATER_LEVEL - 0.02 && inArea(water.area, f.x, f.z)
        const dx = f.x - lastFeet.x
        const dz = f.z - lastFeet.z
        const dist = Math.hypot(dx, dz)
        const moving = dist > dt * 0.8
        const speed = moving ? Math.min(4, dist / dt) : 0
        lastFeet.copy(f)
        rippleTimer -= dt
        // A água se agita em volta do corpo enquanto anda (some ao sair)
        bodySpeed += ((wet ? speed : 0) - bodySpeed) * (1 - Math.exp(-dt * 10))
        water.setBody(f.x, f.z, bodySpeed)
        // Entrou/saiu da água: respingo (maior ao entrar)
        if (wet !== wasWet) {
          effects.burst(f.clone().setY(WATER_LEVEL + 0.03), new THREE.Vector3(0, 1, 0), {
            count: wet ? 22 : 10,
            color: [0xa8c4d4, 0xd8ecf4, 0x7a98a8],
            speed: [0.5, 1.8],
            life: [0.25, 0.7],
            size: [0.015, 0.04],
            gravity: 7,
            spread: 1.3,
          })
          wasWet = wet
        }
        // Andando na água: anéis alternando os pés + respingos no ritmo do passo
        if (wet && rippleTimer <= 0) {
          stepSide = -stepSide
          const len = dist || 1
          water.ripple(f.x + (-dz / len) * 0.16 * stepSide, f.z + (dx / len) * 0.16 * stepSide, time, moving ? 0.55 : 0.25)
          if (moving)
            effects.burst(f.clone().setY(WATER_LEVEL + 0.02), new THREE.Vector3(0, 1, 0), {
              count: 4,
              color: [0xb8d0dc, 0xe8f4f8],
              speed: [0.3, 1],
              life: [0.2, 0.45],
              size: [0.01, 0.025],
              gravity: 8,
              spread: 1,
            })
          rippleTimer = moving ? 0.32 : 1.6
        }
      }

      furniture.update(dt, time, camera)
      // Caixas de sombra: só as perto da câmera (LOD). Quando o sol ou a lua
      // estão no céu, projetam sombra em todo o alcance (não precisa de tocha
      // por perto), então as árvores isoladas também fazem sombra do sol/lua.
      const activeLights = [...lightPool.lights, handLight]
        .filter((l) => l.intensity > 0)
        .map((l) => ({ position: l.getWorldPosition(new THREE.Vector3()), distance: l.distance }))
      const directional = sky.sun.intensity > 0 || sky.moon.intensity > 0
      voxelShadows.setBoxes(
        [...body.shadowBoxes(), ...monsters.shadowBoxes(), ...furniture.shadowBoxes(), ...items.shadowBoxes(), ...trees.shadowBoxes()],
        camera.position,
        activeLights,
        directional,
      )

      // Mira
      ghost.visible = false
      let target = ''
      let use = ''
      if (active) {
        // No modo livre a mira é o cursor; com pointer lock, o centro da tela
        if (input.mode === 'free') aim.set(input.pointer.x, input.pointer.y)
        else aim.set(0, 0)
        raycaster.setFromCamera(aim, camera)
        const blockHit = world.raycast(raycaster)
        const furnHit = furniture.raycast(raycaster)
        // Móvel na frente do bloco "tampa" o bloco (tapete não: dá para mirar o chão através dele)
        const aimedFurniture = furnHit && (!blockHit || furnHit.distance < blockHit.distance) ? furnHit : null
        const hit = aimedFurniture && !aimedFurniture.def.floorCover ? null : blockHit
        const cell = hit?.cell ?? null
        const normal = hit?.normal ?? null
        if (cell) target = `${world.get(...cell)} @ ${cell.join(',')}`

        // E: usar (abrir/fechar porta, sentar) — vale com qualquer ferramenta
        const pressE = input.wasPressed('KeyE') && !usedE
        if (seatedOn) use = 'E levantar'
        else if (aimedFurniture) {
          target = `${aimedFurniture.def.name} @ ${aimedFurniture.origin.join(',')}`
          const near = aimedFurniture.distance <= USE_REACH
          if (aimedFurniture.def.openable && near) {
            const [openVerb, closeVerb] = aimedFurniture.def.openVerbs ?? ['abrir', 'fechar']
            use = `E ${aimedFurniture.open ? closeVerb : openVerb}`
            if (pressE) {
              const ok = furniture.toggle(aimedFurniture.key, player.position, (c) => player.overlapsCell(...c))
              if (!ok) use = 'saia da passagem para fechar'
            }
          } else if (aimedFurniture.def.seat && near && !player.noclip) {
            use = aimedFurniture.def.seat.pose === 'lie' ? 'E deitar' : 'E sentar'
            const seat = furniture.seatOf(aimedFurniture.key)
            if (pressE && seat) {
              player.sit(seat.eye, seat.yaw, seat.pitch)
              seatedOn = aimedFurniture.key
            }
          }
        }

        if (play) {
          // --- Modo jogo: E pega flechas e objetos; objeto na mão é colocado com LMB ---
          // Monstro na mira: nome, vida e perigo
          const aimedMonster = monsters.raycast(raycaster)
          if (aimedMonster) {
            const hp = monsters.health(aimedMonster.id)
            target = `${aimedMonster.spec.name} · ${hp ? `${Math.ceil(hp[0])}/${Math.round(hp[1])} vida` : ''} · ${aimedMonster.spec.stats.dangerLabel}`
          }
          const arrow = projectiles.pickable(raycaster.ray, USE_REACH)
          const itemHit = items.raycast(raycaster)
          const nearest = Math.min(blockHit?.distance ?? Infinity, furnHit?.distance ?? Infinity)
          const takeable =
            itemHit && itemHit.distance <= USE_REACH && itemHit.distance <= nearest && itemHit.def.category !== 'ground' && itemHit.def.category !== 'character'
              ? itemHit
              : null
          if (!use && arrow !== null) {
            use = 'E recolher flecha'
            if (pressE) projectiles.removeArrow(arrow)
          } else if (!use && takeable) {
            target = takeable.def.name
            use = `E pegar ${takeable.def.name.toLowerCase()}`
            if (pressE) {
              if (inventory.addItem(takeable.def.id)) items.remove(takeable.key)
              else use = 'inventário cheio'
            }
          } else if (!use && pressE && !seatedOn) {
            // E sem nada para usar: troca escudo ⇄ tocha na mão esquerda
            inventory.swapLeft()
          }
          const held = inventory.right
          if (held?.kind === 'item') {
            const def = findItem(held.id)
            const surfaces = [
              blockHit && { distance: blockHit.distance, point: raycaster.ray.at(blockHit.distance, new THREE.Vector3()), normal: new THREE.Vector3(...blockHit.normal) },
              furnHit,
              itemHit,
            ].filter((h): h is NonNullable<typeof h> => !!h && h.distance <= USE_REACH + 1)
            const near = surfaces.sort((a, b) => a.distance - b.distance)[0]
            if (def && near && near.normal.y > 0.7) {
              showGhost(near.point.clone().setY(near.point.y + def.height / 2), GHOST_OK, [def.radius * 2, def.height, def.radius * 2])
              if (input.clicked(0)) {
                const yaw = Math.round(player.yaw / (Math.PI / 8)) * (Math.PI / 8)
                if (items.add(near.point.clone(), yaw, def.id) !== null) inventory.consumeRight()
              }
            }
          }
        } else if (s.tool === 'build' && cell && normal) {
          const [px, py, pz] = [cell[0] + normal[0], cell[1] + normal[1], cell[2] + normal[2]]
          const blocked = player.overlapsCell(px, py, pz) || furniture.occupies(px, py, pz) || trees.treeAt(px, py, pz) !== null
          showGhost(new THREE.Vector3(px + 0.5, py + 0.5, pz + 0.5), blocked ? GHOST_BAD : GHOST_OK)
          if (input.clicked(0) && !blocked) setBlock(px, py, pz, s.texId)
          // Bloco de árvore: tira a árvore inteira (tronco solto no ar não faz sentido)
          const treeKey = trees.treeAt(...cell)
          if (input.clicked(2)) {
            if (treeKey) removeTree(treeKey)
            else setBlock(...cell, null)
          }
        } else if (s.tool === 'paint' && cell) {
          showGhost(new THREE.Vector3(cell[0] + 0.5, cell[1] + 0.5, cell[2] + 0.5), GHOST_PAINT)
          if (input.clicked(0)) setBlock(...cell, s.texId)
          const hitTex = world.get(...cell)
          if (input.clicked(2) && hitTex) select({ texId: hitTex })
        } else if (s.tool === 'prop') {
          const propHit = raycaster.intersectObjects(props.group.children, false)[0]
          const aimedProp = propHit && (!hit || propHit.distance < hit.distance) ? props.identify(propHit.object) : null
          const def = findProp(s.propId)

          if (aimedProp) {
            // Mirando um prop existente: RMB remove
            target = `${aimedProp.def.name} @ ${aimedProp.cell.join(',')}`
            showGhost(propHit!.object.position, GHOST_REMOVE, aimedProp.def.size)
            if (input.clicked(2)) setProp(aimedProp.cell, aimedProp.normal, null)
          } else if (def) {
            // Tronco na frente do bloco: a tocha vai na casca
            const trunkAim = trees.raycastTrunk(raycaster)
            const onTrunk = trunkAim && (!hit || trunkAim.distance < hit.distance) ? trunkAim : null
            const pc = onTrunk?.cell ?? cell
            const pn = onTrunk?.normal ?? normal
            if (pc && pn) {
              const ok = mountAccepts(def.mount, pn)
              showGhost(placement(def, pc, pn, props.faceOf?.(pc, pn)).center, ok ? GHOST_OK : GHOST_BAD, def.size)
              if (input.clicked(0) && ok) setProp(pc, pn, def.id)
            }
          }
        } else if (s.tool === 'furniture') {
          const def = findFurniture(s.furnitureId)
          // RMB remove o móvel mirado (inclusive tapete e caixote)
          if (aimedFurniture && input.clicked(2)) removeFurniture(aimedFurniture.key)
          if (aimedFurniture) target = `${aimedFurniture.def.name} @ ${aimedFurniture.origin.join(',')}`
          // Mirando o topo de um móvel empilhável (caixote): o próximo vai em cima dele
          const stackOn =
            aimedFurniture?.def.stackable && aimedFurniture.normal.y > 0.7
              ? (aimedFurniture.point.clone().addScaledVector(aimedFurniture.normal, -0.05).floor().toArray() as unknown as Cell)
              : null
          if (aimedFurniture && !aimedFurniture.def.floorCover && !stackOn) {
            const [w, h, d] = aimedFurniture.def.size
            const size = aimedFurniture.rot % 2 ? [d, h, w] : [w, h, d]
            const c = furnitureCenter(aimedFurniture.def, aimedFurniture.origin, aimedFurniture.rot)
            showGhost(c.setY(c.y + h / 2), GHOST_REMOVE, size)
          } else if (def && ((cell && normal && normal[1] === 1) || stackOn)) {
            // Em cima de blocos (apoiado no chão) ou de um caixote, de frente para o jogador
            const base = stackOn ?? cell!
            const origin: Cell = [base[0], base[1] + 1, base[2]]
            const rot = rotationFacing(player.yaw)
            const [w, h, d] = def.size
            const size = rot % 2 ? [d, h, w] : [w, h, d]
            const ok =
              furniture.canPlace(def, origin, rot, world.isSolid) &&
              (def.blocks === 'never' || !furnitureCells(def, origin, rot).some((c) => player.overlapsCell(...c)))
            const c = furnitureCenter(def, origin, rot)
            showGhost(c.setY(c.y + h / 2), ok ? GHOST_OK : GHOST_BAD, size)
            if (input.clicked(0) && ok) placeFurniture(origin, rot, def.id)
          }
        } else if (s.tool === 'tree') {
          // Mirando uma árvore (copa, galho ou tronco): RMB remove; mirando um chão: LMB planta
          const treeHit = trees.raycast(raycaster)
          const aimedTree = treeHit && (!blockHit || treeHit.distance < blockHit.distance) ? treeHit.key : cell ? trees.treeAt(...cell) : null
          if (aimedTree) {
            target = `Árvore @ ${aimedTree}`
            const [x, y, z] = aimedTree.split(',').map(Number)
            showGhost(new THREE.Vector3(x + 0.5, y + 0.5, z + 0.5), GHOST_REMOVE)
            if (input.clicked(2)) removeTree(aimedTree)
          } else if (cell && normal && normal[1] === 1) {
            // O contorno vai da raiz (o bloco mirado) ao topo do tronco já sorteado
            const h = treeSpec(nextTreeSeed).height
            const ok = trees.canPlant(cell, nextTreeSeed, (c) => player.overlapsCell(...c) || furniture.occupies(...c))
            showGhost(new THREE.Vector3(cell[0] + 0.5, cell[1] + (h + 1) / 2, cell[2] + 0.5), ok ? GHOST_OK : GHOST_BAD, [1, h + 1, 1])
            target = `árvore de ${h} blocos`
            if (input.clicked(0) && ok) {
              plantTree(cell, nextTreeSeed)
              nextTreeSeed = Math.random()
            }
          }
        } else if (s.tool === 'item') {
          const def = findItem(s.itemId)
          const itemHit = items.raycast(raycaster)
          // Superfície mais próxima na mira: bloco, móvel (inclusive tapete) ou outro objeto
          const surfaces = [
            blockHit && {
              distance: blockHit.distance,
              point: raycaster.ray.at(blockHit.distance, new THREE.Vector3()),
              normal: new THREE.Vector3(...blockHit.normal),
            },
            furnHit,
            itemHit,
          ].filter((h): h is NonNullable<typeof h> => !!h)
          const near = surfaces.sort((a, b) => a.distance - b.distance)[0]
          const aimedItem = itemHit && near === itemHit ? itemHit : null
          if (aimedItem) {
            target = aimedItem.def.name
            if (input.clicked(2)) removeItem(aimedItem.key)
          }
          if (def && near && near.normal.y > 0.7) {
            // Em cima de qualquer superfície virada para cima, de frente para o jogador
            const pos = near.point.clone()
            const yaw = Math.round(player.yaw / (Math.PI / 8)) * (Math.PI / 8)
            showGhost(pos.clone().setY(pos.y + def.height / 2), GHOST_OK, [def.radius * 2, def.height, def.radius * 2])
            if (input.clicked(0)) placeItem(pos, yaw, def.id)
          } else if (aimedItem) {
            const box = new THREE.Box3().setFromObject(aimedItem.object)
            showGhost(box.getCenter(new THREE.Vector3()), GHOST_REMOVE, box.getSize(new THREE.Vector3()).toArray())
          }
        }
      }

      // Reconstrói as malhas dos chunks alterados; objetos caem se o apoio sumiu
      infinite?.update(player.position)
      world.update(infinite ? 5 : Infinity)
      if (needsSettle) {
        needsSettle = false
        settleItems()
      }

      // HUD (throttled)
      frames++
      fpsTimer += dt
      if (fpsTimer >= 1) {
        fps = Math.round(frames / fpsTimer)
        frames = 0
        fpsTimer = 0
      }
      hudTimer += dt
      if (hudTimer > 0.2) {
        hudTimer = 0
        const p = player.position
        setHud({
          fps,
          clock: `${sky.clock()} · ${sim.weatherLabel}`,
          pos: `${p.x.toFixed(1)}, ${p.y.toFixed(1)}, ${p.z.toFixed(1)}${infinite ? ` · chunk ${Math.floor(p.x / CHUNK)},${Math.floor(p.z / CHUNK)} · ${infinite.gen.biomeAt(p.x, p.z)}` : ""}`,
          blocks: world.count,
          props: props.count,
          furniture: furniture.count,
          items: items.count,
          noclip: player.noclip,
          fullbright,
          handTorch,
          arrows: projectiles.arrowCount,
          monsters: monsters.count,
          target,
          use,
        })
      }

      // Espelhos: reflexo (segunda câmera) dos que estão à vista, antes do render principal
      props.updateMirrors(engine.renderer, scene, camera)

      input.endFrame()
    })

    // Acesso pelo console do navegador para depuração: window.sandbox
    ;(window as unknown as { sandbox: unknown }).sandbox = {
      renderer: engine.renderer,
      depthBlur: engine.depthBlur,
      postFX: engine.effects,
      camera,
      scene,
      sky,
      world,
      body,
      voxelShadows,
      props,
      furniture,
      items,
      trees,
      lightPool,
      player,
      monsters,
      inventory,
      combat,
      effects,
      projectiles,
      castWorld,
    }

    return () => {
      offLock()
      input.dispose()
      engine.dispose()
      world.dispose()
      props.dispose()
      furniture.dispose()
      items.dispose()
      trees.clear()
      leafMaterials.dispose()
      water.dispose()
      combat.dispose()
      monsters.dispose()
      projectiles.dispose()
      effects.dispose()
      sim.dispose()
      body.dispose()
      furnitureMaterials.dispose()
      lightPool.dispose()
      materials.dispose()
      voxelShadows.dispose()
      sky.dispose()
      ghost.geometry.dispose()
      ;(ghost.material as THREE.Material).dispose()
      game.dispose()
      api.current = null
    }
  }, [])

  const toolInfo = TOOLS.find((t) => t.id === tool)!
  const tex = textures.find((t) => t.id === texId)
  const prop = findProp(propId)
  const furn = findFurniture(furnitureId)
  const item = findItem(itemId)
  const usingProp = tool === 'prop'
  const usingFurniture = tool === 'furniture'
  const usingItem = tool === 'item'
  const usingTree = tool === 'tree'

  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', userSelect: 'none' }}>
      <div ref={mountRef} style={{ position: 'absolute', inset: 0 }} />

      {/* Mira */}
      {capture === 'locked' && (
        <div style={{ position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%,-50%)', pointerEvents: 'none', fontSize: 18, color: '#fff', mixBlendMode: 'difference' }}>
          +
        </div>
      )}

      {/* Dica de uso (E) */}
      {hud.use && capture !== 'none' && !menuOpen && (
        <div style={{ position: 'absolute', left: '50%', top: '58%', transform: 'translateX(-50%)', pointerEvents: 'none', fontSize: 13, background: 'rgba(0,0,0,0.6)', padding: '3px 8px', border: '1px solid #6a5238' }}>
          {hud.use}
        </div>
      )}

      {/* Ferramenta e seleção atual (modo ferramentas) */}
      {mode === 'tools' && (
      <div style={{ position: 'absolute', top: 12, left: 12, display: 'flex', gap: 10, alignItems: 'center', background: 'rgba(0,0,0,0.55)', padding: 8, pointerEvents: 'none' }}>
        {usingItem ? (
          <img src={item ? itemThumb(item) : ''} className="pixelated" width={48} height={48} />
        ) : usingFurniture ? (
          <img src={furn ? furnitureThumb(furn) : ''} className="pixelated" width={48} height={48} />
        ) : usingProp ? (
          <img src={prop ? spriteThumb(prop.sprite) : ''} className="pixelated" width={24} height={48} />
        ) : (
          <img src={textureThumb(usingTree ? 'leaves' : texId)} className="pixelated" width={48} height={48} />
        )}
        <div style={{ fontSize: 13 }}>
          <div><strong>{toolInfo.name}</strong></div>
          <div>{usingItem ? (item?.name ?? itemId) : usingFurniture ? (furn?.name ?? furnitureId) : usingProp ? (prop?.name ?? propId) : usingTree ? 'Aleatória (2–5 blocos)' : (tex?.name ?? texId)}</div>
          <div style={{ fontSize: 11, opacity: 0.7 }}>LMB {toolInfo.primary} · RMB {toolInfo.secondary}</div>
        </div>
      </div>
      )}

      {/* Modo atual */}
      <div style={{ position: 'absolute', top: 12, left: '50%', transform: 'translateX(-50%)', fontSize: 12, background: 'rgba(0,0,0,0.55)', padding: '4px 10px', pointerEvents: 'none', letterSpacing: 1 }}>
        {mode === 'play' ? 'JOGO' : 'FERRAMENTAS'} <span style={{ opacity: 0.6 }}>· Q alterna</span>
      </div>

      {/* Hotbar (1–5) e mão esquerda */}
      {!menuOpen && !invOpen && <Hotbar inventory={inventory} dim={mode === 'tools'} />}
      {game && <GameHud game={game} showBars={mode === 'play' && !menuOpen && !invOpen} />}

      {/* Debug */}
      <div style={{ position: 'absolute', top: 12, right: 12, textAlign: 'right', fontSize: 12, background: 'rgba(0,0,0,0.55)', padding: 8, pointerEvents: 'none', lineHeight: 1.5 }}>
        <div>{hud.fps} fps · {hud.clock} · {hud.blocks} blocos · {hud.props} props · {hud.furniture} móveis · {hud.items} objetos</div>
        <div>pos {hud.pos}</div>
        <div>
          {hud.noclip ? 'NOCLIP' : 'andando'}
          {hud.handTorch ? ' · TOCHA' : ''}
          {hud.arrows ? ` · ${hud.arrows} flechas` : ''}
          {hud.monsters ? ` · ${hud.monsters} monstros` : ''}
          {hud.fullbright ? ' · FULLBRIGHT' : ''}
        </div>
        {hud.target && <div style={{ opacity: 0.7 }}>{hud.target}</div>}
      </div>

      {/* Ajuda */}
      <div style={{ position: 'absolute', bottom: 84, left: 12, fontSize: 11, opacity: 0.75, background: 'rgba(0,0,0,0.55)', padding: 8, pointerEvents: 'none', lineHeight: 1.5 }}>
        WASD andar · Shift correr · Espaço pular/subir · C descer<br />
        {mode === 'play' ? (
          <>
            LMB atacar (segure: arco puxa, cajado carrega 3 bolas) · RMB escudo (+LMB empurra)<br />
            1–5/roda hotbar · I inventário · E usar/pegar (no vazio: escudo⇄tocha) · M monstro aleatório · Q ferramentas<br />
          </>
        ) : (
          <>
            1–6 ferramenta · Tab catálogo · roda troca seleção · Z desfazer · Q volta ao jogo<br />
          </>
        )}
        F fullbright · V noclip · R respawn · [ ] pular 2h · N clima · O som (− = volume) · Esc solta o mouse
      </div>

      {capture === 'free' && !menuOpen && (
        <div style={{ position: 'absolute', bottom: 12, right: 12, fontSize: 11, background: 'rgba(60,30,0,0.7)', padding: 8, pointerEvents: 'none', maxWidth: 260, textAlign: 'right' }}>
          Modo cursor livre (navegador não permitiu capturar o mouse): leve o cursor às bordas ou use as setas para girar.
        </div>
      )}

      {capture === 'none' && !menuOpen && !invOpen && (
        <div
          onClick={() => api.current?.lock()}
          style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', background: 'rgba(0,0,0,0.5)', cursor: 'pointer' }}
        >
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 28, letterSpacing: 3 }}>SANDBOX</div>
            <div style={{ marginTop: 8 }}>clique para entrar · Q alterna jogo/ferramentas · I inventário</div>
          </div>
        </div>
      )}

      {invOpen && <InventoryScreen inventory={inventory} onClose={() => api.current?.closeInventory()} />}

      {menuOpen && (
        <SpawnMenu
          tool={tool}
          texId={texId}
          propId={propId}
          furnitureId={furnitureId}
          itemId={itemId}
          onTool={setTool}
          onTexture={(id) => {
            setTexId(id)
            if (tool === 'prop' || tool === 'furniture' || tool === 'item') setTool('build')
            api.current?.closeMenu(true)
          }}
          onItem={(id) => {
            setItemId(id)
            setTool('item')
            api.current?.closeMenu(true)
          }}
          onFurniture={(id) => {
            setFurnitureId(id)
            setTool('furniture')
            api.current?.closeMenu(true)
          }}
          onProp={(id) => {
            setPropId(id)
            setTool('prop')
            api.current?.closeMenu(true)
          }}
          onDefaultMap={() => {
            api.current?.defaultMap()
            api.current?.closeMenu(true)
          }}
          onDungeonMap={() => {
            api.current?.dungeonMap()
            api.current?.closeMenu(true)
          }}
          monsters={hud.monsters}
          onSpawnMonster={() => api.current?.spawnMonster()}
          onClearMonsters={() => api.current?.clearMonsters()}
          onFlatMap={() => {
            api.current?.flatMap()
            api.current?.closeMenu(true)
          }}
          onInfiniteMap={() => {
            api.current?.infiniteMap()
            api.current?.closeMenu(true)
          }}
          onClose={() => api.current?.closeMenu(true)}
        />
      )}
    </div>
  )
}
