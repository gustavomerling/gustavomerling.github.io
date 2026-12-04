import { Humanoid } from '../characters/humanoid'
import { subSeed, textureVariant } from '../textures'
import type { ItemDef } from './types'

/**
 * Aldeão de blocos (o mesmo boneco servirá de modelo do jogador). Fica parado
 * respirando e olhando em volta; a roupa e o cabelo saem da variante da pele.
 */
export const villager: ItemDef = {
  id: 'villager',
  name: 'Aldeão',
  category: 'character',
  radius: 0.3,
  height: 1.8,
  textures: ['villager-skin'],
  build(material, seed) {
    const rig = new Humanoid(material, textureVariant('villager-skin', subSeed(seed, 1)), seed)
    rig.update(0)
    // Acesso ao esqueleto por quem tiver o objeto (IA, testes): root.userData.rig.walk = 1
    rig.root.userData.rig = rig
    return {
      root: rig.root,
      animate: (dt) => rig.update(dt),
    }
  },
}
