import { FEEL, FEEL_DEFAULTS } from '../game/cameraFeel'
import { BOSS, BOSS_DEFAULTS } from '../game/boss'
import { CASTER, CASTER_DEFAULTS } from '../game/enemy'
import { LIGHTING, LIGHTING_DEFAULTS } from '../game/lighting'
import { MOVE, MOVE_DEFAULTS } from '../game/movement'
import { SHIELD, SHIELD_DEFAULTS } from '../game/shield'
import { FIREBALL, FIREBALL_DEFAULTS } from '../game/spells'

/** Um controle deslizante do painel de ajuste. */
export type Knob<K extends string = string> = { key: K; label: string; min: number; max: number; step: number }

/**
 * Uma seção do painel: um objeto de config mutável que o jogo lê a cada passo.
 * `source` diz onde colar os valores copiados.
 */
export type TunerSection = {
  title: string
  source: string
  storageKey: string
  values: Record<string, number>
  defaults: Readonly<Record<string, number>>
  knobs: Knob[]
}

function section<T extends Record<string, number>>(
  meta: { title: string; source: string; storageKey: string },
  values: T,
  defaults: Readonly<T>,
  knobs: Knob<Extract<keyof T, string>>[],
): TunerSection {
  return { ...meta, values, defaults, knobs }
}

const move = section(
  { title: 'Movimento', source: 'src/game/movement.ts (MOVE)', storageKey: 'procedural-fps:move' },
  MOVE,
  MOVE_DEFAULTS,
  [
    { key: 'maxSpeed', label: 'Andar (m/s)', min: 2, max: 15, step: 0.1 },
    { key: 'sprintSpeed', label: 'Correr (m/s)', min: 4, max: 22, step: 0.1 },
    { key: 'crouchSpeed', label: 'Agachado (m/s)', min: 1, max: 8, step: 0.1 },
    { key: 'groundAccel', label: 'Aceleração no chão', min: 10, max: 200, step: 1 },
    { key: 'groundFriction', label: 'Freio no chão', min: 5, max: 200, step: 1 },
    { key: 'airAccel', label: 'Controle no ar', min: 0, max: 120, step: 1 },
    { key: 'airFriction', label: 'Atrito no ar', min: 0, max: 30, step: 0.5 },
    { key: 'jumpHeight', label: 'Altura do pulo (m)', min: 0.4, max: 3, step: 0.05 },
    { key: 'jumpTimeToApex', label: 'Tempo até o topo (s)', min: 0.15, max: 0.6, step: 0.01 },
    { key: 'fallGravityScale', label: 'Gravidade na queda (×)', min: 1, max: 3, step: 0.05 },
    { key: 'jumpCutScale', label: 'Corte do pulo curto', min: 0.1, max: 1, step: 0.05 },
    { key: 'maxFallSpeed', label: 'Queda máxima (m/s)', min: 10, max: 80, step: 1 },
    { key: 'coyoteTime', label: 'Coyote time (s)', min: 0, max: 0.3, step: 0.01 },
    { key: 'jumpBuffer', label: 'Jump buffer (s)', min: 0, max: 0.3, step: 0.01 },
  ],
)

const camera = section(
  { title: 'Câmera', source: 'src/game/cameraFeel.ts (FEEL)', storageKey: 'procedural-fps:feel' },
  FEEL,
  FEEL_DEFAULTS,
  [
    { key: 'baseFov', label: 'FOV base (°)', min: 60, max: 100, step: 1 },
    { key: 'sprintFovBoost', label: 'FOV extra correndo (°)', min: 0, max: 25, step: 0.5 },
    { key: 'fovSharpness', label: 'Velocidade do FOV', min: 1, max: 20, step: 0.5 },
    { key: 'bobHeight', label: 'Balanço vertical (m)', min: 0, max: 0.12, step: 0.005 },
    { key: 'bobSide', label: 'Balanço lateral (m)', min: 0, max: 0.1, step: 0.005 },
    { key: 'bobStepLength', label: 'Tamanho do passo (m)', min: 0.8, max: 5, step: 0.1 },
    { key: 'bobFade', label: 'Entrada do balanço', min: 1, max: 30, step: 0.5 },
    { key: 'landMinSpeed', label: 'Queda mínima p/ mergulho (m/s)', min: 0, max: 15, step: 0.5 },
    { key: 'landDipPerSpeed', label: 'Mergulho por m/s', min: 0, max: 0.05, step: 0.001 },
    { key: 'landDipMax', label: 'Mergulho máximo (m)', min: 0, max: 0.5, step: 0.01 },
    { key: 'landSpring', label: 'Rigidez da mola', min: 4, max: 40, step: 0.5 },
    { key: 'landDamping', label: 'Amortecimento da mola', min: 0.2, max: 1.5, step: 0.05 },
  ],
)


const fireball = section(
  { title: 'Bola de fogo', source: 'src/game/spells.ts (FIREBALL)', storageKey: 'procedural-fps:fireball' },
  FIREBALL,
  FIREBALL_DEFAULTS,
  [
    { key: 'speed', label: 'Velocidade (m/s)', min: 8, max: 80, step: 1 },
    { key: 'radius', label: 'Raio (m)', min: 0.05, max: 0.8, step: 0.01 },
    { key: 'damage', label: 'Dano', min: 1, max: 50, step: 1 },
    { key: 'cooldown', label: 'Recarga (s)', min: 0.05, max: 2, step: 0.05 },
    { key: 'life', label: 'Duração (s)', min: 0.5, max: 6, step: 0.1 },
  ],
)

const caster = section(
  { title: 'Conjurador', source: 'src/game/enemy.ts (CASTER)', storageKey: 'procedural-fps:caster' },
  CASTER,
  CASTER_DEFAULTS,
  [
    { key: 'maxHp', label: 'Vida (próximo seed)', min: 1, max: 200, step: 1 },
    { key: 'windup', label: 'Aviso antes do disparo (s)', min: 0, max: 1.5, step: 0.05 },
    { key: 'fireInterval', label: 'Intervalo entre disparos (s)', min: 0.3, max: 5, step: 0.1 },
    { key: 'range', label: 'Alcance (m)', min: 5, max: 60, step: 1 },
    { key: 'boltSpeed', label: 'Velocidade do projétil (m/s)', min: 2, max: 30, step: 0.5 },
    { key: 'boltRadius', label: 'Raio do projétil (m)', min: 0.05, max: 1, step: 0.01 },
    { key: 'boltDamage', label: 'Dano do projétil', min: 1, max: 50, step: 1 },
    { key: 'boltLife', label: 'Duração do projétil (s)', min: 1, max: 10, step: 0.5 },
  ],
)

const boss = section(
  { title: 'Chefe', source: 'src/game/boss.ts (BOSS)', storageKey: 'procedural-fps:boss' },
  BOSS,
  BOSS_DEFAULTS,
  [
    { key: 'maxHp', label: 'Vida (próximo seed)', min: 50, max: 1500, step: 10 },
    { key: 'windup', label: 'Aviso antes do ataque (s)', min: 0.2, max: 2, step: 0.05 },
    { key: 'pause', label: 'Respiro entre ataques (s)', min: 0.3, max: 4, step: 0.1 },
    { key: 'boltSpeed', label: 'Velocidade do projétil (m/s)', min: 2, max: 30, step: 0.5 },
    { key: 'boltDamage', label: 'Dano do projétil', min: 1, max: 50, step: 1 },
    { key: 'fanCount', label: 'Projéteis do leque', min: 1, max: 15, step: 1 },
    { key: 'fanStep', label: 'Ângulo no leque (°)', min: 2, max: 40, step: 1 },
    { key: 'burstCount', label: 'Tiros da rajada', min: 1, max: 10, step: 1 },
    { key: 'ringCount', label: 'Projéteis do anel', min: 4, max: 40, step: 1 },
    { key: 'enrageAt', label: 'Fúria abaixo de (fração)', min: 0, max: 1, step: 0.05 },
    { key: 'enragePause', label: 'Respiro furioso (×)', min: 0.2, max: 1, step: 0.05 },
  ],
)

const shield = section(
  { title: 'Escudo', source: 'src/game/shield.ts (SHIELD)', storageKey: 'procedural-fps:shield-v2' },
  SHIELD,
  SHIELD_DEFAULTS,
  [
    { key: 'duration', label: 'Energia total (s)', min: 0.5, max: 10, step: 0.1 },
    { key: 'refillDelay', label: 'Atraso da recarga (s)', min: 0, max: 4, step: 0.1 },
    { key: 'refillTime', label: 'Recarga cheia (s)', min: 0.1, max: 6, step: 0.1 },
    { key: 'brokenDelay', label: 'Atraso quebrado (s)', min: 0, max: 6, step: 0.1 },
    { key: 'brokenRefillTime', label: 'Recarga quebrado (s)', min: 0.1, max: 8, step: 0.1 },
    { key: 'width', label: 'Largura do painel (m)', min: 0.3, max: 4, step: 0.05 },
    { key: 'height', label: 'Altura do painel (m)', min: 0.3, max: 4, step: 0.05 },
    { key: 'distance', label: 'Distância do olho (m)', min: 0.3, max: 3, step: 0.05 },
    { key: 'drop', label: 'Centro abaixo da mira (m)', min: -1, max: 1.5, step: 0.05 },
  ],
)

const lighting = section(
  { title: 'Luz', source: 'src/game/lighting.ts (LIGHTING)', storageKey: 'procedural-fps:lighting' },
  LIGHTING,
  LIGHTING_DEFAULTS,
  [
    { key: 'lampGain', label: 'Lâmpadas (×)', min: 0, max: 4, step: 0.05 },
    { key: 'lavaGain', label: 'Lava (×)', min: 0, max: 4, step: 0.05 },
    { key: 'ambient', label: 'Ambiente', min: 0, max: 1.5, step: 0.01 },
    { key: 'fogFar', label: 'Névoa fecha em (m)', min: 15, max: 150, step: 1 },
  ],
)

export const SECTIONS: TunerSection[] = [move, camera, fireball, shield, caster, boss, lighting]
