import { FONT, roundRect } from '../fx';
import { STAGE } from '../types';
import { cellX, cellY, GRID, type Cell, type SheetState } from './sheetEngine';

const GREEN = '#1c9a5b';
const LINE = '#dfe5e2';

function sheetGrid(ctx: CanvasRenderingContext2D, head: Cell) {
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, STAGE.w, STAGE.h);
  ctx.fillStyle = '#eef3f0';
  ctx.fillRect(0, 0, STAGE.w, GRID.top);
  ctx.fillRect(0, 0, GRID.left, STAGE.h);
  // The row and the column of the head light up, as in a real sheet.
  ctx.fillStyle = '#c5e8d5';
  ctx.fillRect(cellX(head.c), 0, GRID.w, GRID.top);
  ctx.fillRect(0, cellY(head.r), GRID.left, GRID.h);

  ctx.strokeStyle = LINE;
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (let c = 0; c <= GRID.cols; c++) {
    ctx.moveTo(cellX(c), 0);
    ctx.lineTo(cellX(c), STAGE.h);
  }
  for (let r = 0; r <= GRID.rows; r++) {
    ctx.moveTo(0, cellY(r));
    ctx.lineTo(STAGE.w, cellY(r));
  }
  ctx.stroke();

  ctx.font = `600 14px ${FONT}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#6c7a73';
  for (let c = 0; c < GRID.cols; c++) ctx.fillText(String.fromCharCode(65 + c), cellX(c) + GRID.w / 2, GRID.top / 2 + 1);
  for (let r = 0; r < GRID.rows; r++) ctx.fillText(String(r + 1), GRID.left / 2, cellY(r) + GRID.h / 2 + 1);
}

function drawSnake(ctx: CanvasRenderingContext2D, s: SheetState) {
  if (s.safe > 0 && Math.floor(s.safe * 12) % 2 === 0) return;
  s.snake.forEach((cell, i) => {
    ctx.fillStyle = i === 0 ? GREEN : `rgba(28, 154, 91, ${Math.max(0.28, 0.72 - i * 0.035)})`;
    ctx.fillRect(cellX(cell.c) + 1, cellY(cell.r) + 1, GRID.w - 1, GRID.h - 1);
  });
  // The head is the active cell: border, fill handle and a pair of eyes.
  const head = s.snake[0];
  const x = cellX(head.c);
  const y = cellY(head.r);
  ctx.strokeStyle = '#0c6b3c';
  ctx.lineWidth = 2.5;
  ctx.strokeRect(x, y, GRID.w, GRID.h);
  const cx = x + GRID.w / 2 + s.dir.c * 7;
  const cy = y + GRID.h / 2 + s.dir.r * 6;
  for (const side of [-1, 1]) {
    const ex = cx + s.dir.r * side * 8;
    const ey = cy + s.dir.c * side * 7;
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(ex, ey, 4.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#0b2b1a';
    ctx.beginPath();
    ctx.arc(ex + s.dir.c * 1.6, ey + s.dir.r * 1.6, 2.2, 0, Math.PI * 2);
    ctx.fill();
  }
  const tail = s.snake[s.snake.length - 1];
  ctx.fillStyle = '#0c6b3c';
  ctx.fillRect(cellX(tail.c) + GRID.w - 5, cellY(tail.r) + GRID.h - 5, 7, 7);
}

export function drawSheet(ctx: CanvasRenderingContext2D, s: SheetState) {
  ctx.save();
  s.fx.applyShake(ctx);
  sheetGrid(ctx, s.snake[0]);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  for (const e of s.errors) {
    ctx.fillStyle = '#ffe3d9';
    ctx.fillRect(cellX(e.c) + 1, cellY(e.r) + 1, GRID.w - 1, GRID.h - 1);
    ctx.fillStyle = '#c53a0b';
    ctx.font = `700 15px ${FONT}`;
    ctx.fillText('#REF!', cellX(e.c) + GRID.w / 2, cellY(e.r) + GRID.h / 2 + 1);
  }
  for (const v of s.values) {
    const pop = 1 + Math.max(0, 0.25 - v.age) * 2;
    ctx.save();
    ctx.translate(cellX(v.c) + GRID.w / 2, cellY(v.r) + GRID.h / 2);
    ctx.scale(pop, pop);
    ctx.fillStyle = v.kind === 'sum' ? '#ffcf5c' : '#e4f5ec';
    roundRect(ctx, -GRID.w / 2 + 3, -GRID.h / 2 + 3, GRID.w - 6, GRID.h - 6, 5);
    ctx.fill();
    ctx.fillStyle = v.kind === 'sum' ? '#5a3d00' : '#0f5f37';
    ctx.font = `700 ${v.kind === 'sum' ? 15 : 20}px ${FONT}`;
    ctx.fillText(v.kind === 'sum' ? '=SUM' : String(v.value), 0, 1);
    ctx.restore();
  }
  drawSnake(ctx, s);
  s.fx.draw(ctx);
  ctx.restore();
}
