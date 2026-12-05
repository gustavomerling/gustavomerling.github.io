import { useThree } from '@react-three/fiber'
import { useAfterPhysicsStep } from '@react-three/rapier'
import { useEffect, useMemo, useRef } from 'react'
import { Vector3 } from 'three'
import { resetCombat, stepCombat } from '../game/combat'
import { isOnPortal, isPortalOpen } from '../game/floors'
import { activeBarriers, resetEncounters, stepEncounters } from '../game/encounters'
import { resetExploration, stepExploration } from '../game/exploration'
import { isNearShop } from '../game/shop'
import { combat, encounters, exploration } from '../game/runtime'
import { useGame } from '../game/store'
import type { Level } from '../world/level'
import { BossMesh } from './BossMesh'
import { CasterMesh } from './CasterMesh'
import { PickupMeshes } from './PickupMeshes'
import { ProjectileMeshes } from './ProjectileMeshes'
import { ShopMesh } from './ShopMesh'

/** A bola de fogo sai um pouco à frente do olho, para não nascer dentro da cápsula do jogador (m). */
const CAST_OFFSET = 0.5

/** Solta os dois botões de uma vez: morte, pausa ou mouse destravado. */
function releaseButtons() {
  combat.input.cast = false
  combat.input.guard = false
}

/** Esquerdo segurado = conjurar, direito segurado = escudo. Só vale com o mouse travado no jogo. */
function useCombatButtons() {
  useEffect(() => {
    const set = (e: MouseEvent, pressed: boolean) => {
      if (e.button === 0) combat.input.cast = pressed
      if (e.button === 2) combat.input.guard = pressed
    }
    const down = (e: MouseEvent) => {
      if (document.pointerLockElement) set(e, true)
    }
    const up = (e: MouseEvent) => set(e, false)
    const release = () => {
      if (!document.pointerLockElement) releaseButtons()
    }
    // No jogo, o botão direito é o escudo: não pode abrir o menu do navegador. Fora dele, o menu volta.
    const menu = (e: MouseEvent) => {
      if (document.pointerLockElement) e.preventDefault()
    }
    document.addEventListener('mousedown', down)
    document.addEventListener('mouseup', up)
    document.addEventListener('contextmenu', menu)
    document.addEventListener('pointerlockchange', release)
    return () => {
      document.removeEventListener('mousedown', down)
      document.removeEventListener('mouseup', up)
      document.removeEventListener('contextmenu', menu)
      document.removeEventListener('pointerlockchange', release)
    }
  }, [])
}

/** Ouro e cura coletados vão ao store antes do dano: o que se pegou no frame da morte entra no resumo. */
function flushLoot(game: ReturnType<typeof useGame.getState>) {
  const ev = combat.events
  if (ev.gold > 0) game.addGold(ev.gold)
  if (ev.healed > 0) game.heal(ev.healed)
  ev.gold = 0
  ev.healed = 0
}

/**
 * Passa ao store o que a UI precisa ver (vida, abates, ouro) e zera o acumulado.
 * Abates antes do dano: um abate no mesmo frame da morte entra no resumo.
 * Se a vida zerou, solta o mouse: o jogo pausa e o Hud mostra o resumo.
 */
function flushEvents() {
  const ev = combat.events
  // Bloqueios ainda não vão para a UI: o impacto no escudo já aparece no mundo.
  ev.blocked = 0
  if (ev.damageTaken === 0 && ev.kills === 0 && ev.gold === 0 && ev.healed === 0) return
  const game = useGame.getState()
  if (ev.kills > 0) game.addKills(ev.kills)
  flushLoot(game)
  if (ev.damageTaken > 0) game.takeDamage(ev.damageTaken, combat.lastHitBy, combat.elapsed)
  ev.damageTaken = 0
  ev.kills = 0
  if (!game.death && useGame.getState().death) endRun()
}

/** Morte ou vitória: o jogo pausa (física parada) e o Hud mostra o resumo. Solta o mouse. */
function endRun() {
  releaseButtons()
  document.exitPointerLock()
}

/**
 * Store → combate (vida cheia, upgrades comprados) e combate → store (perto do altar da loja).
 * O store só é escrito quando o "perto" muda, não a cada passo.
 */
function syncStore(level: Level) {
  const game = useGame.getState()
  combat.canHeal = game.hp < game.maxHp
  combat.upgrades = game.upgrades
  const near = isNearShop(level.shop, combat.player)
  if (near !== game.nearShop) game.setNearShop(near)
}

/**
 * Pisou no portal aberto da saída: pede o próximo andar (ou a vitória, no último) uma vez só.
 * A troca de seed remonta este componente (key = seed), então `left` volta a false no andar novo.
 */
function checkPortal(level: Level, left: { current: boolean }) {
  if (left.current || !isPortalOpen(encounters, level) || !isOnPortal(level.portal, combat.player)) return
  left.current = true
  const game = useGame.getState()
  if (!level.final) return game.nextFloor(combat.elapsed)
  game.winRun(combat.elapsed)
  endRun()
}

/**
 * Liga o combate puro (`game/combat`) ao frame: input do mouse e mira da câmera entram,
 * `stepCombat` roda logo depois do passo de física (pausa junto com ele) e eventos vão ao store.
 */
export function CombatSystem({ level, seed }: { level: Level; seed: number }) {
  const camera = useThree((s) => s.camera)
  const dir = useRef(new Vector3())
  const leftFloor = useRef(false)
  // Reinicia antes do primeiro desenho: os meshes dos inimigos leem a lista nova já neste render.
  // O memo devolve só os pontos de spawn (dados do nível), nunca objetos do combate: no StrictMode
  // o React roda o memo duas vezes e guarda o primeiro retorno, enquanto `combat.enemies` fica com
  // a lista da segunda chamada. Cada mesh lê o inimigo pelo índice em `combat.enemies` a cada frame.
  const spawns = useMemo(() => {
    resetCombat(combat, level, seed)
    resetEncounters(encounters, level, combat.enemies)
    resetExploration(exploration, level)
    return level.enemies
  }, [level, seed])
  useCombatButtons()

  useAfterPhysicsStep((world) => {
    const d = camera.getWorldDirection(dir.current)
    const { eye, origin, dir: aim } = combat.input
    eye.x = camera.position.x
    eye.y = camera.position.y
    eye.z = camera.position.z
    origin.x = camera.position.x + d.x * CAST_OFFSET
    origin.y = camera.position.y + d.y * CAST_OFFSET
    origin.z = camera.position.z + d.z * CAST_OFFSET
    aim.x = d.x
    aim.y = d.y
    aim.z = d.z
    stepEncounters(encounters, combat.player, combat.enemies)
    combat.barriers = activeBarriers(encounters)
    stepExploration(exploration, combat.player)
    syncStore(level)
    stepCombat(combat, world.timestep)
    flushEvents()
    checkPortal(level, leftFloor)
  })

  return (
    <>
      {spawns.map((spawn, i) =>
        spawn.kind === 'boss' ? (
          <BossMesh key={i} index={i} x={spawn.x} y={spawn.y ?? 0} z={spawn.z} />
        ) : (
          <CasterMesh key={i} index={i} x={spawn.x} y={spawn.y ?? 0} z={spawn.z} />
        ),
      )}
      <ProjectileMeshes pool={combat.pool} />
      <PickupMeshes pool={combat.loot} />
      {level.shop && <ShopMesh shop={level.shop} />}
    </>
  )
}
