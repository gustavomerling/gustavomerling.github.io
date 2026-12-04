/**
 * Monstros procedurais: a seed sorteia os traços do corpo (plano corporal,
 * olhos, pernas, braços, asas, pele, elemento...), a ficha e o nome saem dos
 * traços, e o MonsterRig monta o esqueleto de blocos com texturas pintadas.
 */
export { generateMonster, generateTraits, randomMonsterSeed } from './generator'
export { deriveStats } from './stats'
export { monsterName } from './names'
export { MonsterRig, ATTACK_TIME, type MonsterRigOptions } from './rig'
export * from './types'
