// Busca em largura (4 vizinhos) com buffers reaproveitados: nada é alocado por busca além do caminho.
export interface Pathfinder {
  /** Caminho (sem a célula de partida) até a primeira célula que satisfaz `goal`, ou null. [] = já está lá. */
  search(start: number, goal: (c: number) => boolean, maxNodes?: number): number[] | null;
  /** Vizinho (4) de `c` que satisfaz `pred`, ou -1. */
  adj(c: number, pred: (a: number) => boolean): number;
}

const N4: [number, number][] = [[1, 0], [-1, 0], [0, 1], [0, -1]];

export function createPathfinder(n: number, blocked: (c: number) => boolean): Pathfinder {
  const N = n * n;
  const prev = new Int32Array(N);
  const seen = new Uint32Array(N);
  const queue = new Int32Array(N);
  let gen = 0;
  return {
    search(start, goal, maxNodes = N) {
      gen++;
      let head = 0;
      let tail = 0;
      queue[tail++] = start;
      seen[start] = gen;
      while (head < tail && head < maxNodes) {
        const c = queue[head++];
        if (goal(c)) {
          const path: number[] = [];
          for (let p = c; p !== start; p = prev[p]) path.push(p);
          return path.reverse();
        }
        const x = c % n;
        const y = (c / n) | 0;
        for (const [dx, dy] of N4) {
          const ax = x + dx;
          const ay = y + dy;
          if (ax < 0 || ay < 0 || ax >= n || ay >= n) continue;
          const a = ay * n + ax;
          if (seen[a] === gen || blocked(a)) continue;
          seen[a] = gen;
          prev[a] = c;
          queue[tail++] = a;
        }
      }
      return null;
    },
    adj(c, pred) {
      const x = c % n;
      const y = (c / n) | 0;
      for (const [dx, dy] of N4) {
        const ax = x + dx;
        const ay = y + dy;
        if (ax < 0 || ay < 0 || ax >= n || ay >= n) continue;
        const a = ay * n + ax;
        if (pred(a)) return a;
      }
      return -1;
    },
  };
}
