// Prédio: o jogador manda subir um andar numa casa pronta (até MAX_LEVELS). Cada andar novo repete a planta:
// escada interna no poço (mesma célula em todos os andares), piso, paredes com janelas e uma cama; o telhado
// sobe para o último andar. Os humanos só andam no térreo: para trabalhar ou dormir em cima, sobem pela escada
// (a posição lá em cima é a do passo, `Step.at`).
import { FURNITURE_COST, levelY, MAX_LEVELS, STAIR_COST, WALL_ROWS } from '../config';
import type { Ctx } from '../ctx';
import { tr } from '../../i18n';
import type { State } from './state';
import type { BuildStep, House, Step, Storeys } from './types';

export type StoreysSim = ReturnType<typeof createStoreys>;

export function createStoreys(ctx: Ctx, st: State) {
  const { n } = ctx;
  const dirs = [1, -1, n, -n];
  const dist = (a: number, b: number) => Math.abs((a % n) - (b % n)) + Math.abs(((a / n) | 0) - ((b / n) | 0));

  const houseAt = (c: number): House | null => (c >= 0 && st.houseCells[c] ? st.houses[st.houseCells[c] - 1] ?? null : null);

  /** Por que a casa não pode ganhar andar agora (ou null se pode). */
  function why(H: House): string | null {
    if (!H.finished || !H.furnished || H.expanding || H.raising) return tr('A casa precisa estar pronta e mobiliada.', 'The house must be finished and furnished.');
    if ((H.storeys?.levels ?? 1) >= MAX_LEVELS) return tr(`O prédio já tem ${MAX_LEVELS} andares.`, `The building already has ${MAX_LEVELS} floors.`);
    return null;
  }

  /** Todo o chão livre do térreo continua alcançável da porta se `block` virar escada? */
  function connectedWithout(H: House, block: number): boolean {
    const free = (c: number) => H.floor.has(c) && c !== block && !st.furnCells.has(c);
    if (!free(H.insideCell)) return false;
    const seen = new Set([H.insideCell]);
    const stack = [H.insideCell];
    while (stack.length) {
      const c = stack.pop()!;
      for (const d of dirs) {
        const q = c + d;
        if (free(q) && !seen.has(q)) {
          seen.add(q);
          stack.push(q);
        }
      }
    }
    for (const c of H.floor) if (free(c) && !seen.has(c)) return false;
    return true;
  }

  /** Planta dos andares: chão e paredes da casa, poço da escada encostado numa parede, patamar do lado oposto. */
  function plan(H: House): Storeys | null {
    const floor = [...H.floor];
    const walls: number[] = [];
    for (let c = 0; c < ctx.N; c++) if (st.houseCells[c] === H.id + 1 && !H.floor.has(c)) walls.push(c);
    const wallSet = new Set(walls);
    let best: { stair: number; landing: number } | null = null;
    let bestD = -1;
    for (const s of floor) {
      if (s === H.insideCell || st.furnCells.has(s)) continue;
      for (const d of dirs) {
        const landing = s - d;
        if (!wallSet.has(s + d) || !H.floor.has(landing) || st.furnCells.has(landing)) continue;
        const dd = dist(s, H.doorCell);
        if (dd <= bestD || !connectedWithout(H, s)) continue;
        best = { stair: s, landing };
        bestD = dd;
      }
    }
    if (!best) return null;
    return { levels: 1, ...best, floor, walls };
  }

  /** Cama do andar `level`: cabeceira na parede, longe da escada (varia de andar para andar). */
  function bedSpot(S: Storeys, level: number): { cells: number[]; yaw: number } | null {
    const fs = new Set(S.floor);
    const ws = new Set(S.walls);
    const avoid = new Set([S.stair, S.landing]);
    const cands: { cells: number[]; yaw: number; d: number }[] = [];
    for (const k of S.floor) {
      if (avoid.has(k)) continue;
      for (const d of dirs) {
        if (!ws.has(k + d)) continue;
        const k2 = k - d;
        if (!fs.has(k2) || avoid.has(k2)) continue;
        const ax = d === 1 ? -1 : d === -1 ? 1 : 0;
        const az = d === n ? -1 : d === -n ? 1 : 0;
        cands.push({ cells: [k, k2], yaw: Math.atan2(ax, az), d: dist(k, S.stair) });
        break;
      }
    }
    if (!cands.length) return null;
    cands.sort((a, b) => b.d - a.d);
    const c = cands[(level - 1) % cands.length];
    return { cells: c.cells, yaw: c.yaw };
  }

  /** Ordem do jogador: põe na fila da casa os passos de mais um andar. */
  function order(H: House): boolean {
    const err = why(H);
    if (err) {
      ctx.event(err, 'bad');
      return false;
    }
    if (!H.storeys) {
      H.storeys = plan(H);
      if (!H.storeys) {
        ctx.event(tr('Não há lugar para a escada nesta casa.', 'There is no room for a staircase in this house.'), 'bad');
        return false;
      }
    }
    const S = H.storeys;
    const L = S.levels;
    const fs = new Set(S.floor);
    const isWin = (c: number) => dirs.filter((d) => fs.has(c + d)).length === 1 && ((c % n) + ((c / n) | 0)) % 3 === 0;
    const steps: BuildStep[] = [
      { i: S.stair, kind: 'stair', row: 0, room: 0, cost: STAIR_COST, level: L - 1 },
      { i: S.stair, kind: 'slab', row: 0, room: 0, cost: Math.ceil(S.floor.length / 3), level: L },
    ];
    for (let r = 0; r < WALL_ROWS; r++) {
      for (const c of S.walls) steps.push({ i: c, kind: r === WALL_ROWS - 1 && isWin(c) ? 'window' : 'wall', row: L * WALL_ROWS + r, room: 0, cost: 1, level: L });
    }
    const bed = bedSpot(S, L);
    if (bed) steps.push({ i: bed.cells[0], kind: 'bed', row: 0, room: 0, cost: FURNITURE_COST.bed, level: L, bed });
    S.levels = L + 1;
    H.next = H.steps.length;
    H.steps.push(...steps);
    H.finished = false;
    H.raising = true;
    ctx.event(tr(`A casa vai ganhar o ${L + 1}º andar.`, `The house will get floor ${L + 1}.`), 'info');
    return true;
  }

  /** O passo é feito lá em cima (sobe pela escada)? A escada do térreo e o resto da casa, não. */
  const upstairs = (s: BuildStep) => (s.level ?? 0) >= 1;

  /** Onde o humano fica (em cima) para fazer o passo, virado para o alvo. */
  function standAt(H: House, s: BuildStep): NonNullable<Step['at']> {
    const S = H.storeys!;
    const L = s.level!;
    let spot = S.landing;
    if (s.kind === 'slab') spot = S.stair;
    else if (s.kind !== 'stair') {
      const fs = new Set(S.floor);
      const targets = s.kind === 'bed' ? s.bed!.cells : [s.i];
      for (const t of targets) {
        const q = dirs.map((d) => t + d).find((c) => fs.has(c) && c !== S.stair && !targets.includes(c));
        if (q !== undefined) {
          spot = q;
          break;
        }
      }
    }
    const x = ctx.cellX(spot);
    const z = ctx.cellZ(spot);
    const dx = ctx.cellX(s.i) - x;
    const dz = ctx.cellZ(s.i) - z;
    return { x, y: levelY(H.base, L), z, yaw: dx || dz ? Math.atan2(dx, dz) : 0, lift: 0 };
  }

  /** Subindo a escada até o andar `level` (posição no meio do poço). */
  function climbAt(H: House, level: number): NonNullable<Step['at']> {
    const S = H.storeys!;
    const dx = ctx.cellX(S.stair) - ctx.cellX(S.landing);
    const dz = ctx.cellZ(S.stair) - ctx.cellZ(S.landing);
    return { x: ctx.cellX(S.stair), y: levelY(H.base, level) - WALL_ROWS / 2, z: ctx.cellZ(S.stair), yaw: Math.atan2(dx, dz), lift: 0 };
  }

  return { houseAt, why, order, upstairs, standAt, climbAt };
}
