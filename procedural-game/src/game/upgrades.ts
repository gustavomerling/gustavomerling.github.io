import { liveShield, SHIELD, type ShieldConfig } from './shield'
import { FIREBALL, liveFireball, type FireballConfig } from './spells'

/**
 * Upgrades da loja, só dados: cada um mexe em parâmetros da magia do slot (`FIREBALL` ou `SHIELD`).
 * Por nível comprado, cada `mod` soma `add` e depois multiplica por `mul`: valor = (base + add·n) · mul^n.
 * Upgrade novo = uma linha em `UPGRADES`, sem código novo. Os níveis comprados vivem no store (zustand);
 * o combate copia para `combat.upgrades` e `applyUpgrades` reescreve `liveFireball` e `liveShield`.
 */

export type UpgradeTarget = 'fireball' | 'shield'

type Mod<Stat> = { stat: Stat; add?: number; mul?: number }

type UpgradeInfo = {
  id: string
  /** Nome curto na loja. */
  name: string
  /** O que muda, em uma frase. */
  description: string
  /** Preço de cada nível, em ouro: o tamanho da lista é o nível máximo. */
  costs: readonly number[]
}

export type Upgrade = UpgradeInfo &
  (
    | { target: 'fireball'; mods: readonly Mod<keyof FireballConfig>[] }
    | { target: 'shield'; mods: readonly Mod<keyof ShieldConfig>[] }
  )

/** Nível comprado de cada upgrade, por `id`. Ausente = 0. */
export type UpgradeLevels = Readonly<Record<string, number>>

export type SpellStats = { fireball: FireballConfig; shield: ShieldConfig }

export const UPGRADES: readonly Upgrade[] = [
  {
    id: 'fireball-damage',
    target: 'fireball',
    name: 'Chama densa',
    description: '+4 de dano por bola de fogo. Com 20, o conjurador cai em 2 acertos.',
    costs: [60, 110, 170],
    mods: [{ stat: 'damage', add: 4 }],
  },
  {
    id: 'fireball-rate',
    target: 'fireball',
    name: 'Conjuração ágil',
    description: 'Recarga 15% menor: mais bolas de fogo por segundo.',
    costs: [70, 120, 180],
    mods: [{ stat: 'cooldown', mul: 0.85 }],
  },
  {
    id: 'fireball-speed',
    target: 'fireball',
    name: 'Voo rápido',
    description: 'A bola de fogo voa 25% mais rápido: menos tempo para o alvo sair da frente.',
    costs: [40, 80],
    mods: [{ stat: 'speed', mul: 1.25 }],
  },
  {
    id: 'fireball-size',
    target: 'fireball',
    name: 'Bola maior',
    description: 'Raio 35% maior: acerta de raspão.',
    costs: [50, 100],
    mods: [{ stat: 'radius', mul: 1.35 }],
  },
  {
    id: 'shield-duration',
    target: 'shield',
    name: 'Reserva',
    description: '+1,5 s de energia no escudo.',
    costs: [50, 90, 140],
    mods: [{ stat: 'duration', add: 1.5 }],
  },
  {
    id: 'shield-recharge',
    target: 'shield',
    name: 'Fôlego',
    description: 'Atraso e recarga do escudo 30% mais curtos, também quando ele quebra.',
    costs: [60, 110],
    mods: [
      { stat: 'refillDelay', mul: 0.7 },
      { stat: 'refillTime', mul: 0.7 },
      { stat: 'brokenDelay', mul: 0.7 },
      { stat: 'brokenRefillTime', mul: 0.7 },
    ],
  },
  {
    id: 'shield-size',
    target: 'shield',
    name: 'Painel largo',
    description: 'Escudo 20% mais largo e 15% mais alto.',
    costs: [50, 100],
    mods: [
      { stat: 'width', mul: 1.2 },
      { stat: 'height', mul: 1.15 },
    ],
  },
]

export function upgradeLevel(levels: UpgradeLevels, id: string): number {
  return levels[id] ?? 0
}

/** Preço do próximo nível, ou null se já está no máximo. */
export function nextCost(upgrade: Upgrade, level: number): number | null {
  return level < upgrade.costs.length ? upgrade.costs[level] : null
}

function modded(value: number, mod: Mod<string>, level: number): number {
  return (value + (mod.add ?? 0) * level) * (mod.mul ?? 1) ** level
}

/** Base atual (`FIREBALL`, `SHIELD`, com o que o painel mudou) + upgrades, escrito em `out`. Não aloca. */
export function writeStats(levels: UpgradeLevels, out: SpellStats) {
  Object.assign(out.fireball, FIREBALL)
  Object.assign(out.shield, SHIELD)
  for (let i = 0; i < UPGRADES.length; i++) {
    const u = UPGRADES[i]
    const level = upgradeLevel(levels, u.id)
    if (level === 0) continue
    const stats: Record<string, number> = u.target === 'fireball' ? out.fireball : out.shield
    for (let j = 0; j < u.mods.length; j++) {
      const mod = u.mods[j]
      stats[mod.stat] = modded(stats[mod.stat], mod, level)
    }
  }
}

const LIVE: SpellStats = { fireball: liveFireball, shield: liveShield }

/** Roda a cada passo do combate: o painel pode ter mudado a base, e a loja, os níveis. */
export function applyUpgrades(levels: UpgradeLevels) {
  writeStats(levels, LIVE)
}

/** Valores com estes níveis, em objetos novos (para a loja mostrar o antes e o depois). */
export function statsWith(levels: UpgradeLevels): SpellStats {
  const out = { fireball: { ...FIREBALL }, shield: { ...SHIELD } }
  writeStats(levels, out)
  return out
}

/** Compra o próximo nível de `id`: níveis e ouro novos, ou null se não existe, está no máximo ou falta ouro. */
export function purchase(levels: UpgradeLevels, gold: number, id: string): { levels: UpgradeLevels; gold: number } | null {
  const upgrade = UPGRADES.find((u) => u.id === id)
  if (!upgrade) return null
  const level = upgradeLevel(levels, id)
  const cost = nextCost(upgrade, level)
  if (cost === null || cost > gold) return null
  return { levels: { ...levels, [id]: level + 1 }, gold: gold - cost }
}
