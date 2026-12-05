import { createCombatState } from './combat'
import { createEncounters } from './encounters'
import { createExploration } from './exploration'

/**
 * O estado por frame do jogo, um só para a página. Faz o papel de um ref compartilhado:
 * o controlador do jogador escreve a pose, o sistema de combate avança, o render e o HUD leem.
 * Nunca entra no React nem no zustand.
 */
export const combat = createCombatState()

/** Fase de cada sala (dormindo, trancada, limpa): o combate avança, portões e minimapa leem. */
export const encounters = createEncounters()

/** Salas e corredores já pisados: o minimapa só desenha esses. */
export const exploration = createExploration()
