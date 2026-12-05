import { beforeAll, describe, expect, it, vi } from 'vitest'
import { UPGRADES } from './upgrades'

// O store lê a seed da URL ao ser criado: no node não há `window`.
vi.stubGlobal('window', { location: { hash: '', search: '' } })

let useGame: typeof import('./store').useGame

beforeAll(async () => {
  useGame = (await import('./store')).useGame
})

describe('loja no store', () => {
  it('comprar desconta o ouro e sobe o nível do upgrade', () => {
    const u = UPGRADES[0]
    useGame.getState().startRun(1, 2, 500)
    expect(useGame.getState().buyUpgrade(u.id)).toBe(true)
    expect(useGame.getState().gold).toBe(500 - u.costs[0])
    expect(useGame.getState().upgrades[u.id]).toBe(1)
  })

  it('sem ouro, não compra nem desconta', () => {
    const u = UPGRADES[0]
    useGame.getState().startRun(1, 2, u.costs[0] - 1)
    expect(useGame.getState().buyUpgrade(u.id)).toBe(false)
    expect(useGame.getState().gold).toBe(u.costs[0] - 1)
    expect(useGame.getState().upgrades[u.id]).toBeUndefined()
  })

  it('upgrades seguem no próximo andar e zeram numa run nova', () => {
    const u = UPGRADES[0]
    useGame.getState().startRun(1, 2, 500)
    useGame.getState().buyUpgrade(u.id)
    useGame.getState().nextFloor(10)
    expect(useGame.getState().upgrades[u.id]).toBe(1)
    useGame.getState().startRun(2)
    expect(useGame.getState().upgrades).toEqual({})
  })
})
