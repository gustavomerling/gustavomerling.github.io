/**
 * Ajuste da luz do nível (o painel escreve aqui ao vivo). As lâmpadas vêm de `world/lights`;
 * aqui só ganhos e o ambiente, lidos a cada frame pelo render.
 */
export const LIGHTING = {
  /** Multiplica a intensidade das lâmpadas das salas e corredores. */
  lampGain: 1,
  /** Multiplica o brilho da lava. */
  lavaGain: 1,
  /** Luz ambiente (hemisférica): o mínimo para nada ficar preto puro. */
  ambient: 0.12,
  /** Distância (m) em que a névoa fecha. */
  fogFar: 55,
}

export type LightingConfig = typeof LIGHTING

export const LIGHTING_DEFAULTS: Readonly<LightingConfig> = Object.freeze({ ...LIGHTING })
