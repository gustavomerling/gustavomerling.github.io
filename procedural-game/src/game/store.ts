import { create } from 'zustand'
import { hashSeed } from '../engine/rng'
import type { DamageSource } from './combat'
import { RUN_FLOORS } from '../world/difficulty'
import { nextFloorSeed } from './floors'
import { purchase, type UpgradeLevels } from './upgrades'
import { urlParam } from './url'

/** Fotografia da run no fim (morte ou vitória), para a tela de resumo. `time` = run inteira (s). */
export type RunSummary = { kills: number; gold: number; time: number; seed: number; floor: number }

export type DeathSummary = RunSummary & { cause: DamageSource | null }

/**
 * Estado que a UI precisa ver. Nada que mude a cada frame entra aqui:
 * posição, velocidade, projéteis etc. ficam em refs e em `game/runtime`.
 * Vida e abates mudam só em eventos (acerto, morte de inimigo).
 */
type GameState = {
  seed: number
  /** Andar da run, a partir de 1. */
  floor: number
  playing: boolean
  hp: number
  maxHp: number
  kills: number
  /** Ouro da run: cai dos inimigos, segue entre andares e zera ao morrer. */
  gold: number
  /** Segundos jogados nos andares anteriores (o combate conta só o andar atual). */
  timeBefore: number
  /** Quantos golpes o jogador levou: o flash vermelho do HUD remonta a cada um (curar não pisca). */
  hits: number
  /** Quantas curas: o flash verde do HUD remonta a cada uma. */
  heals: number
  /** Upgrades comprados na loja (nível por id). Seguem entre andares e zeram numa run nova. */
  upgrades: UpgradeLevels
  /** Jogador perto do altar da loja: o HUD mostra "E · Loja". Muda só ao entrar ou sair do alcance. */
  nearShop: boolean
  /** Tela da loja aberta: o jogo pausa (física parada, mouse solto). */
  shopOpen: boolean
  /** Preenchido quando a vida chega a 0; volta a null no restart. */
  death: DeathSummary | null
  /** Preenchido ao entrar no portal do último andar (chefe morto); volta a null no restart. */
  victory: RunSummary | null
  setPlaying: (playing: boolean) => void
  /** Nível novo: seed sorteada, vida cheia, abates zerados, sem morte. */
  newSeed: () => void
  /** Run do zero com uma seed dada (ao entrar na rota do jogo), a partir do andar `floor` (padrão 1) e com `gold` (padrão 0). */
  startRun: (seed: number, floor?: number, gold?: number) => void
  /** Aplica o dano; ao zerar a vida, registra a morte com a causa e o tempo da run. `time` = do andar. */
  takeDamage: (amount: number, cause: DamageSource | null, time: number) => void
  addKills: (count: number) => void
  addGold: (amount: number) => void
  /** Cura até a vida máxima. Morto não cura. */
  heal: (amount: number) => void
  /** Portal da saída: próximo andar com a seed derivada da atual. Vida, abates e ouro seguem. `time` = do andar. */
  nextFloor: (time: number) => void
  /** Portal do último andar: fim da run com vitória. `time` = do andar. */
  winRun: (time: number) => void
  setNearShop: (near: boolean) => void
  /** Abre a loja (só perto do altar e com a run em andamento). Fechar não trava o mouse: quem chama trava. */
  setShopOpen: (open: boolean) => void
  /** Compra o próximo nível do upgrade `id` se houver ouro. Devolve se comprou. */
  buyUpgrade: (id: string) => boolean
}

export const PLAYER_MAX_HP = 100

function randomSeed(): number {
  return Math.floor(Math.random() * 2 ** 32)
}

/** Seed do `?seed=` (texto qualquer, via hash) ou sorteada. */
export function seedFromUrl(): number {
  const param = urlParam('seed')
  return param ? hashSeed(param) : randomSeed()
}

/** `?andar=N` começa a run no andar N (para testar o fim da run e o chefe sem descer tudo). Sem ele, 1. */
export function floorFromUrl(): number {
  const n = Math.floor(Number(urlParam('andar')))
  return Number.isFinite(n) ? Math.min(Math.max(n, 1), RUN_FLOORS) : 1
}

/** `?ouro=N` começa a run com N de ouro (para testar a loja sem limpar salas). Sem ele, 0. */
export function goldFromUrl(): number {
  const n = Math.floor(Number(urlParam('ouro')))
  return Number.isFinite(n) && n > 0 ? n : 0
}

/** O que zera numa run nova. */
const FRESH_RUN = {
  floor: 1,
  hp: PLAYER_MAX_HP,
  kills: 0,
  gold: 0,
  timeBefore: 0,
  hits: 0,
  heals: 0,
  upgrades: {},
  nearShop: false,
  shopOpen: false,
  death: null,
  victory: null,
}

/** Run encerrada (morte ou vitória): nada mais muda até o restart. */
const isOver = (s: GameState) => s.death !== null || s.victory !== null

function summary(s: GameState, time: number): RunSummary {
  return { kills: s.kills, gold: s.gold, time: s.timeBefore + time, seed: s.seed, floor: s.floor }
}

export const useGame = create<GameState>((set, get) => ({
  seed: seedFromUrl(),
  playing: false,
  maxHp: PLAYER_MAX_HP,
  ...FRESH_RUN,
  setPlaying: (playing) => set({ playing }),
  newSeed: () => set({ seed: randomSeed(), ...FRESH_RUN }),
  startRun: (seed, floor = 1, gold = 0) => set({ seed, playing: false, ...FRESH_RUN, floor, gold }),
  takeDamage: (amount, cause, time) =>
    set((s) => {
      if (isOver(s)) return {}
      const hp = Math.max(0, s.hp - amount)
      if (hp > 0) return { hp, hits: s.hits + 1 }
      return { hp, hits: s.hits + 1, death: { ...summary(s, time), cause } }
    }),
  addKills: (count) => set((s) => (isOver(s) ? {} : { kills: s.kills + count })),
  addGold: (amount) => set((s) => (isOver(s) ? {} : { gold: s.gold + amount })),
  heal: (amount) =>
    set((s) => (isOver(s) || s.hp >= s.maxHp ? {} : { hp: Math.min(s.maxHp, s.hp + amount), heals: s.heals + 1 })),
  nextFloor: (time) =>
    set((s) =>
      isOver(s)
        ? {}
        : { seed: nextFloorSeed(s.seed), floor: s.floor + 1, timeBefore: s.timeBefore + time, nearShop: false, shopOpen: false },
    ),
  winRun: (time) => set((s) => (isOver(s) ? {} : { victory: summary(s, time), shopOpen: false })),
  setNearShop: (nearShop) => set({ nearShop }),
  setShopOpen: (open) => set((s) => ({ shopOpen: open && s.nearShop && !isOver(s) })),
  buyUpgrade: (id) => {
    const s = get()
    const bought = isOver(s) ? null : purchase(s.upgrades, s.gold, id)
    if (bought) set({ upgrades: bought.levels, gold: bought.gold })
    return bought !== null
  },
}))
