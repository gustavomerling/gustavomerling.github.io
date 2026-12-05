import { statsWith, upgradeLevel, type SpellStats, type Upgrade, type UpgradeLevels } from '../game/upgrades'

/** Como a loja escreve cada parâmetro: rótulo, unidade e casas decimais. */
type StatText = { label: string; unit: string; digits: number }

const STAT_TEXT: Record<string, StatText> = {
  damage: { label: 'dano', unit: '', digits: 0 },
  cooldown: { label: 'recarga', unit: ' s', digits: 2 },
  speed: { label: 'velocidade', unit: ' m/s', digits: 0 },
  radius: { label: 'raio', unit: ' m', digits: 2 },
  duration: { label: 'energia', unit: ' s', digits: 1 },
  refillDelay: { label: 'espera', unit: ' s', digits: 2 },
  refillTime: { label: 'recarga', unit: ' s', digits: 2 },
  brokenDelay: { label: 'espera (quebrado)', unit: ' s', digits: 2 },
  brokenRefillTime: { label: 'recarga (quebrado)', unit: ' s', digits: 2 },
  width: { label: 'largura', unit: ' m', digits: 2 },
  height: { label: 'altura', unit: ' m', digits: 2 },
}

export const TARGET_TITLE: Record<Upgrade['target'], string> = {
  fireball: 'Bola de fogo',
  shield: 'Escudo',
}

function format(value: number, text: StatText): string {
  return value.toLocaleString('pt-BR', { maximumFractionDigits: text.digits }) + text.unit
}

/** Uma linha "dano 12 → 16" por parâmetro que o upgrade mexe. Sem `to` no nível máximo. */
export type StatLine = { key: string; label: string; from: string; to: string | null }

function statOf(stats: SpellStats, upgrade: Upgrade, stat: string): number {
  const group: Record<string, number> = upgrade.target === 'fireball' ? stats.fireball : stats.shield
  return group[stat]
}

export function statLines(upgrade: Upgrade, levels: UpgradeLevels): StatLine[] {
  const level = upgradeLevel(levels, upgrade.id)
  const now = statsWith(levels)
  const next = level < upgrade.costs.length ? statsWith({ ...levels, [upgrade.id]: level + 1 }) : null
  return upgrade.mods.map((mod) => {
    const text = STAT_TEXT[mod.stat] ?? { label: mod.stat, unit: '', digits: 2 }
    return {
      key: mod.stat,
      label: text.label,
      from: format(statOf(now, upgrade, mod.stat), text),
      to: next ? format(statOf(next, upgrade, mod.stat), text) : null,
    }
  })
}
