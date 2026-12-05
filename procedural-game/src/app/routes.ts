import { lazy, type ComponentType, type LazyExoticComponent } from 'react'

/**
 * Registro das páginas do projeto: a home lista tudo daqui.
 * Cada página nova (laboratório de monstros, texturas, luz...) entra como uma linha aqui.
 * Páginas carregam sob demanda: a home e o visualizador não baixam o three/Rapier do jogo.
 */
export type RouteStatus = 'ready' | 'planned'

export type AppRoute = {
  /** Caminho no hash: `#/jogo`. */
  path: string
  title: string
  description: string
  /** Marco do roadmap a que a página pertence. */
  milestone: string
  status: RouteStatus
  /** Parâmetros úteis, mostrados na home como dica. */
  params?: string
  page?: LazyExoticComponent<ComponentType>
}

export const ROUTES: readonly AppRoute[] = [
  {
    path: 'jogo',
    title: 'Simulação',
    description: 'O core loop jogável: andar, conjurar bola de fogo, escudo numa masmorra gerada pelo seed.',
    milestone: 'M1–M2',
    status: 'ready',
    params: '?seed=abc · ?debug (colisores)',
    page: lazy(() => import('./GamePage').then((m) => ({ default: m.GamePage }))),
  },
  {
    path: 'masmorra',
    title: 'Gerador de masmorras',
    description: 'Visualizador 2D do layout: salas na grade, corredores em L, portas, spawn e saída por seed.',
    milestone: 'M3',
    status: 'ready',
    params: '?seed=abc · ← → troca a seed',
    page: lazy(() => import('../ui/DungeonDebug').then((m) => ({ default: m.DungeonDebug }))),
  },
  {
    path: 'monstros',
    title: 'Monstros',
    description: 'Laboratório de inimigos: comportamento, padrões de projétil e orçamento por sala.',
    milestone: 'M4–M6',
    status: 'planned',
  },
  {
    path: 'texturas',
    title: 'Texturas procedurais',
    description: 'Prévia dos materiais gerados por seed para chão, parede e cobertura.',
    milestone: 'M5',
    status: 'planned',
  },
  {
    path: 'iluminacao',
    title: 'Iluminação',
    description: 'Cena de teste de luz, sombras e atmosfera das salas.',
    milestone: 'M5',
    status: 'planned',
  },
]

export function findRoute(path: string): AppRoute | undefined {
  return ROUTES.find((r) => r.path === path && r.status === 'ready')
}
