/** Grafo não dirigido por índices: utilitários puros para o layout da masmorra. */
export type Edge = [number, number]

export type WeightedEdge = { a: number; b: number; weight: number }

function find(parent: number[], i: number): number {
  let root = i
  while (parent[root] !== root) root = parent[root]
  while (parent[i] !== root) {
    const next = parent[i]
    parent[i] = root
    i = next
  }
  return root
}

/** Árvore geradora mínima (Kruskal). Empates mantêm a ordem de entrada: estável por seed. */
export function minimumSpanningTree(nodeCount: number, edges: WeightedEdge[]): WeightedEdge[] {
  const parent = Array.from({ length: nodeCount }, (_, i) => i)
  const sorted = [...edges].sort((x, y) => x.weight - y.weight)
  const tree: WeightedEdge[] = []
  for (const edge of sorted) {
    const ra = find(parent, edge.a)
    const rb = find(parent, edge.b)
    if (ra === rb) continue
    parent[ra] = rb
    tree.push(edge)
  }
  return tree
}

export function adjacency(nodeCount: number, edges: Edge[]): number[][] {
  const list: number[][] = Array.from({ length: nodeCount }, () => [])
  for (const [a, b] of edges) {
    list[a].push(b)
    list[b].push(a)
  }
  return list
}

/** Distância em saltos a partir de `from` (BFS). -1 = inalcançável. */
export function hopDistances(nodeCount: number, edges: Edge[], from: number): number[] {
  const adj = adjacency(nodeCount, edges)
  const dist = new Array<number>(nodeCount).fill(-1)
  dist[from] = 0
  const queue = [from]
  for (let head = 0; head < queue.length; head++) {
    const node = queue[head]
    for (const next of adj[node]) {
      if (dist[next] !== -1) continue
      dist[next] = dist[node] + 1
      queue.push(next)
    }
  }
  return dist
}
