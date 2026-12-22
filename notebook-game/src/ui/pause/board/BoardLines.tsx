import { BOARD, factAnchor, type BoardLine } from '../../../game/board';
import type { Wire } from './useBoardDrag';

// A marker line drawn by hand is never quite straight.
function stroke(x1: number, y1: number, x2: number, y2: number) {
  const bend = Math.min(26, Math.hypot(x2 - x1, y2 - y1) * 0.07) * ((x1 + y2) % 2 < 1 ? 1 : -1);
  return `M${x1} ${y1} Q${(x1 + x2) / 2 + bend * 0.4} ${(y1 + y2) / 2 + bend} ${x2} ${y2}`;
}

/** Lines between the cards, and from the cards to the questions. */
export function BoardLines({ lines, wire }: { lines: BoardLine[]; wire: Wire | null }) {
  const from = wire && factAnchor(wire.pin);
  return (
    <svg className="board-lines" width={BOARD.w} height={BOARD.h} aria-hidden>
      {lines.map((l) => (
        <path key={l.key} className={`is-${l.kind}`} d={stroke(l.x1, l.y1, l.x2, l.y2)} />
      ))}
      {wire && from && <path className="is-answer is-live" d={`M${from.x} ${from.y} L${wire.x} ${wire.y}`} />}
    </svg>
  );
}
