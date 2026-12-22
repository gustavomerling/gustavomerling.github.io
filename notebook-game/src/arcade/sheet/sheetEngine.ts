// Spreadsheet snake: the selection runs through the sheet adding up values until the books close.
import { createFx } from '../fx';
import { sfx } from '../sfx';
import { pickOne, type CreateEngine } from '../types';
import { drawSheet } from './drawSheet';

export interface Cell {
  c: number;
  r: number;
}
export interface ValueCell extends Cell {
  /** `sum` adds every value on the sheet at once. */
  kind: 'value' | 'sum';
  value: number;
  age: number;
}

export const GRID = { cols: 21, rows: 11, w: 41, h: 35.5, left: 38, top: 28 } as const;
export const cellX = (c: number) => GRID.left + c * GRID.w;
export const cellY = (r: number) => GRID.top + r * GRID.h;

const ROUND = 45;
const LIVES = 3;
const START_LENGTH = 4;
const VALUES = 4;
const TURNS: Record<string, Cell> = {
  ArrowUp: { c: 0, r: -1 },
  KeyW: { c: 0, r: -1 },
  ArrowDown: { c: 0, r: 1 },
  KeyS: { c: 0, r: 1 },
  ArrowLeft: { c: -1, r: 0 },
  KeyA: { c: -1, r: 0 },
  ArrowRight: { c: 1, r: 0 },
  KeyD: { c: 1, r: 0 },
};

export type SheetState = ReturnType<typeof newState>;

function newState(level: number) {
  return {
    level,
    time: 0,
    left: ROUND,
    lives: LIVES,
    total: 0,
    goal: 850 + level * 70,
    snake: Array.from({ length: START_LENGTH }, (_, i): Cell => ({ c: 7 - i, r: 5 })),
    grow: 0,
    dir: { c: 1, r: 0 } as Cell,
    turns: [] as Cell[],
    // Part of the way to the next cell, for the smooth head.
    walked: 0,
    values: [] as ValueCell[],
    errors: [] as Cell[],
    eaten: 0,
    combo: 0,
    comboLeft: 0,
    best: 0,
    // After a crash the snake blinks and cannot be hurt.
    safe: 0,
    over: false,
    fx: createFx(),
  };
}

const same = (a: Cell, b: Cell) => a.c === b.c && a.r === b.r;

export const createSheet: CreateEngine = (level) => {
  const s = newState(level);

  // Never on something, and never right in front of the head.
  const freeCell = (): Cell => {
    for (let i = 0; i < 200; i++) {
      const cell = { c: Math.floor(Math.random() * GRID.cols), r: Math.floor(Math.random() * GRID.rows) };
      const near = Math.abs(cell.c - s.snake[0].c) + Math.abs(cell.r - s.snake[0].r) < 4;
      if (!near && ![...s.snake, ...s.values, ...s.errors].some((o) => same(o, cell))) return cell;
    }
    return { c: 0, r: 0 };
  };

  const addValue = () => {
    const sum = s.eaten > 0 && s.eaten % 8 === 5 && !s.values.some((v) => v.kind === 'sum');
    s.values.push({ ...freeCell(), kind: sum ? 'sum' : 'value', value: sum ? 0 : pickOne([10, 15, 20, 25, 30, 40, 50]), age: 0 });
  };
  for (let i = 0; i < VALUES; i++) addValue();
  for (let i = 0; i < 2 + level; i++) s.errors.push(freeCell());

  const spill = (cell: Cell, text: string, color: string, size: number) =>
    s.fx.say(cellX(cell.c) + GRID.w / 2, cellY(cell.r) - 6, text, color, size);

  const eat = (food: ValueCell) => {
    const eaten = food.kind === 'sum' ? [...s.values] : [food];
    const gain = eaten.reduce((total, v) => total + v.value, 0);
    s.combo = s.comboLeft > 0 ? s.combo + 1 : 1;
    s.comboLeft = 2.2;
    s.best = Math.max(s.best, s.combo);
    // Eating without wandering is worth more.
    const bonus = Math.min(3, Math.floor(s.combo / 4)) * 5;
    s.total = Math.min(s.goal, s.total + gain + bonus);
    s.values = s.values.filter((v) => !eaten.includes(v));
    s.grow += food.kind === 'sum' ? 2 : 1;
    for (const v of eaten) {
      s.eaten++;
      s.fx.burst(cellX(v.c) + GRID.w / 2, cellY(v.r) + GRID.h / 2, ['#1c9a5b', '#8be0b4', '#ffffff'], food.kind === 'sum' ? 16 : 8, 150);
    }
    spill(food, food.kind === 'sum' ? `=SUM  +${gain}` : bonus ? `+${gain} +${bonus}` : `+${gain}`, food.kind === 'sum' ? '#ffd27a' : '#ffffff', food.kind === 'sum' ? 28 : 21);
    sfx(food.kind === 'sum' ? 'bonus' : 'eat');
    while (s.values.length < VALUES) addValue();
  };

  const crash = (at: Cell, why: string) => {
    s.lives--;
    s.combo = 0;
    s.safe = 1.6;
    s.grow = 0;
    s.snake.length = Math.min(s.snake.length, START_LENGTH);
    s.fx.shake(8);
    s.fx.flash('#ff5b26');
    s.fx.burst(cellX(at.c) + GRID.w / 2, cellY(at.r) + GRID.h / 2, ['#ff5b26', '#ffb199'], 18, 220);
    spill(at, why, '#ff8a63', 24);
    sfx('lose');
  };

  const advance = () => {
    const turn = s.turns.shift();
    if (turn) s.dir = turn;
    const head = {
      c: (s.snake[0].c + s.dir.c + GRID.cols) % GRID.cols,
      r: (s.snake[0].r + s.dir.r + GRID.rows) % GRID.rows,
    };
    if (s.safe <= 0) {
      const error = s.errors.find((e) => same(e, head));
      if (error) {
        s.errors = s.errors.filter((e) => e !== error);
        crash(head, '#REF!');
        s.errors.push(freeCell());
      } else if (s.snake.slice(0, -1).some((p) => same(p, head))) crash(head, 'Circular reference');
    }
    s.snake.unshift(head);
    if (s.grow > 0) s.grow--;
    else s.snake.pop();
    const food = s.values.find((v) => same(v, head));
    if (food) eat(food);
  };

  return {
    step: (dt) => {
      s.fx.step(dt);
      if (s.over) return;
      s.time += dt;
      s.left = Math.max(0, s.left - dt);
      s.safe = Math.max(0, s.safe - dt);
      s.comboLeft = Math.max(0, s.comboLeft - dt);
      if (s.comboLeft === 0) s.combo = 0;
      for (const v of s.values) v.age += dt;
      s.walked += dt * (7.6 + level * 0.5 + Math.min(2, s.eaten * 0.06));
      while (s.walked >= 1 && s.lives > 0) {
        s.walked--;
        advance();
      }
      if (s.total >= s.goal || s.lives <= 0 || s.left <= 0) {
        s.over = true;
        sfx(s.total >= s.goal ? 'win' : 'over');
      }
    },
    draw: (ctx) => drawSheet(ctx, s),
    hud: () => ({ done: s.total, goal: s.goal, lives: s.lives, left: s.left, combo: s.combo }),
    onKey: (_, code) => {
      const turn = TURNS[code];
      const last = s.turns[s.turns.length - 1] ?? s.dir;
      // Two turns can wait in line; going back over itself never counts.
      if (turn && s.turns.length < 2 && turn.c !== -last.c && turn.r !== -last.r) s.turns.push(turn);
    },
    result: () =>
      s.over
        ? {
            score: s.total / s.goal,
            title: s.total >= s.goal ? 'The books are closed' : s.lives <= 0 ? 'The sheet crashed' : 'Closing time',
            lines: [
              ['Added up', `R$ ${s.total} of R$ ${s.goal}`],
              ['Values', String(s.eaten)],
              ['Best streak', String(s.best)],
            ],
          }
        : null,
  };
};

