import type { Capsule } from '../engine/vec'
import type { ShopSpot } from '../world/shop'

/**
 * Altar da loja: chegando perto, o HUD mostra "E · Loja"; a tecla abre a tela da loja
 * (o jogo pausa e o mouse solta). O que se compra está em `game/upgrades`.
 */

/** Distância horizontal do centro do altar até o jogador para poder abrir a loja (m). */
export const SHOP_REACH = 2.6
/** Altar: lado e altura do pedestal (m). O render desenha e põe o colisor com estes valores. */
export const ALTAR_SIZE = 1.2
export const ALTAR_HEIGHT = 1

/** Jogador perto do altar e com o pé no chão da sala (não em cima do pedestal). */
export function isNearShop(shop: ShopSpot | null, player: Capsule): boolean {
  if (!shop || player.bottom > ALTAR_HEIGHT / 2) return false
  return Math.hypot(player.x - shop.x, player.z - shop.z) <= SHOP_REACH
}
