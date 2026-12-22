// Sprint breakout: the ball finishes the cards of the board before the sprint ends.
import { createFx } from '../fx';
import { sfx } from '../sfx';
import { between, pickOne, STAGE, type CreateEngine } from '../types';
import { CARD_HITS, CARD_TITLES, LISTS, type CardKind, type PerkKind } from './cards';
import { drawSprint } from './drawSprint';

export interface Card {
  title: string;
  kind: CardKind;
  hits: number;
  x: number;
  y: number;
  // Shake after a hit.
  hit: number;
}
export interface Ball {
  x: number;
  y: number;
  vx: number;
  vy: number;
  stuck: number;
  trail: { x: number; y: number }[];
}
export interface Perk {
  kind: PerkKind;
  x: number;
  y: number;
}
/** A finished card on its way to the Done list. */
export interface Flying {
  card: Card;
  t: number;
  slot: number;
}

export const FIELD = { x0: 16, x1: 736, y0: 10 } as const;
export const LIST = { w: 170, gap: 13, head: 30 } as const;
export const CARD = { w: 154, h: 31, gap: 8 } as const;
export const DONE_LIST = { x: 752, w: 132 } as const;
export const PADDLE = { y: 390, h: 13 } as const;
export const BALL_R = 7;
const ROUND = 46;
const LIVES = 3;
const PADDLE_W = 124;
const COFFEE_TIME = 10;
const FLIGHT = 0.55;
const CARD_COLORS = ['#ffffff', '#cfe0ff', '#7fb0ff'];

export type SprintState = ReturnType<typeof newState>;

function dealCards(level: number): Card[] {
  const rows = level >= 4 ? 5 : 4;
  const titles = [...CARD_TITLES].sort(() => Math.random() - 0.5);
  const kinds: CardKind[] = Array.from({ length: rows * LISTS.length }, (_, i) =>
    i < 2 ? 'urgent' : i < 5 + level ? 'checklist' : i < 6 + level * 1.5 ? 'blocked' : 'task',
  );
  kinds.sort(() => Math.random() - 0.5);
  return kinds.map((kind, i) => ({
    title: titles[i % titles.length],
    kind,
    hits: CARD_HITS[kind],
    x: FIELD.x0 + (i % LISTS.length) * (LIST.w + LIST.gap) + (LIST.w - CARD.w) / 2,
    y: FIELD.y0 + LIST.head + Math.floor(i / LISTS.length) * (CARD.h + CARD.gap) + 4,
    hit: 0,
  }));
}

function newState(level: number) {
  const cards = dealCards(level);
  return {
    level,
    time: 0,
    left: ROUND,
    lives: LIVES,
    cards,
    goal: cards.length,
    done: 0,
    flying: [] as Flying[],
    stack: [] as Card[],
    balls: [] as Ball[],
    perks: [] as Perk[],
    dropped: 0,
    paddle: { x: (FIELD.x0 + FIELD.x1) / 2, w: PADDLE_W },
    coffee: 0,
    combo: 0,
    best: 0,
    speed: 385 + level * 18,
    over: false,
    fx: createFx(),
  };
}

const stuckBall = (x: number): Ball => ({ x, y: PADDLE.y - BALL_R, vx: 0, vy: 0, stuck: 1.3, trail: [] });

export const createSprint: CreateEngine = (level) => {
  const s = newState(level);
  s.balls.push(stuckBall(s.paddle.x));

  const aim = (ball: Ball, angle: number, speed = s.speed) => {
    ball.vx = Math.sin(angle) * speed;
    ball.vy = -Math.cos(angle) * speed;
  };

  const launch = (ball: Ball) => {
    ball.stuck = 0;
    aim(ball, between(-0.45, 0.45));
    sfx('bounce');
  };

  const complete = (card: Card, chain = 0) => {
    // Two urgent cards can reach for the same neighbor.
    if (!s.cards.includes(card)) return;
    s.cards = s.cards.filter((c) => c !== card);
    s.flying.push({ card, t: -chain * 0.08, slot: s.done });
    s.done++;
    s.combo++;
    s.best = Math.max(s.best, s.combo);
    const cx = card.x + CARD.w / 2;
    const cy = card.y + CARD.h / 2;
    s.fx.burst(cx, cy, card.kind === 'urgent' ? ['#ff5b26', '#ffd27a'] : CARD_COLORS, 10, 170);
    if (s.combo > 0 && s.combo % 4 === 0) s.fx.say(cx, cy, `${s.combo} in a row`, '#ffe08a', 22);
    if (card.kind === 'urgent') {
      s.fx.shake(8);
      sfx('boom');
      // Urgent drags everything around it.
      for (const near of [...s.cards]) {
        if (Math.abs(near.x - card.x) <= LIST.w + LIST.gap + 4 && Math.abs(near.y - card.y) <= CARD.h + CARD.gap + 4) complete(near, chain + 1);
      }
      return;
    }
    // A perk early on, then now and then: the first one is always help.
    if (chain === 0 && (s.done % 4 === 2 || Math.random() < 0.12)) {
      const kind: PerkKind = s.dropped === 0 ? 'intern' : pickOne(['intern', 'intern', 'coffee', 'extension'] as const);
      s.dropped++;
      s.perks.push({ kind, x: cx, y: cy });
    }
  };

  const strike = (card: Card) => {
    card.hits--;
    card.hit = 0.16;
    if (card.hits <= 0) {
      complete(card);
      sfx('hit');
    } else sfx('type');
  };

  const take = (perk: Perk) => {
    sfx('bonus');
    if (perk.kind === 'coffee') {
      s.coffee = COFFEE_TIME;
      s.fx.say(perk.x, PADDLE.y - 22, 'Wider you', '#ffd27a');
    } else if (perk.kind === 'extension') {
      s.left += 5;
      s.fx.say(perk.x, PADDLE.y - 22, 'Deadline extended', '#8be0b4');
    } else {
      s.fx.say(perk.x, PADDLE.y - 22, 'The intern helps', '#a9c8ff');
      const ball = { ...stuckBall(s.paddle.x), stuck: 0 };
      aim(ball, between(-0.7, 0.7));
      s.balls.push(ball);
    }
  };

  // Side the ball came from: flips the axis with the smaller overlap.
  const bounceOff = (ball: Ball, card: Card) => {
    const nx = Math.max(card.x, Math.min(ball.x, card.x + CARD.w));
    const ny = Math.max(card.y, Math.min(ball.y, card.y + CARD.h));
    if (Math.hypot(ball.x - nx, ball.y - ny) > BALL_R) return false;
    const overX = Math.min(ball.x + BALL_R - card.x, card.x + CARD.w - ball.x + BALL_R);
    const overY = Math.min(ball.y + BALL_R - card.y, card.y + CARD.h - ball.y + BALL_R);
    if (overX < overY) ball.vx = Math.abs(ball.vx) * (ball.x < card.x + CARD.w / 2 ? -1 : 1);
    else ball.vy = Math.abs(ball.vy) * (ball.y < card.y + CARD.h / 2 ? -1 : 1);
    return true;
  };

  const moveBall = (ball: Ball, dt: number) => {
    if (ball.stuck > 0) {
      ball.stuck -= dt;
      ball.x = s.paddle.x;
      if (ball.stuck <= 0) launch(ball);
      return;
    }
    // Short slices: a fast ball never jumps over a card.
    const slices = Math.ceil((Math.hypot(ball.vx, ball.vy) * dt) / 5);
    for (let i = 0; i < slices; i++) {
      ball.x += (ball.vx * dt) / slices;
      ball.y += (ball.vy * dt) / slices;
      if (ball.x < FIELD.x0 + BALL_R) ball.vx = Math.abs(ball.vx);
      if (ball.x > FIELD.x1 - BALL_R) ball.vx = -Math.abs(ball.vx);
      if (ball.y < FIELD.y0 + BALL_R) ball.vy = Math.abs(ball.vy);
      const card = s.cards.find((c) => bounceOff(ball, c));
      if (card) strike(card);
      const half = s.paddle.w / 2 + BALL_R;
      if (ball.vy > 0 && ball.y > PADDLE.y - BALL_R && ball.y < PADDLE.y + PADDLE.h && Math.abs(ball.x - s.paddle.x) < half) {
        // Where it lands on the paddle decides where it goes.
        const speed = Math.min(s.speed * 1.35, Math.hypot(ball.vx, ball.vy) * 1.015);
        aim(ball, ((ball.x - s.paddle.x) / half) * 1.05, speed);
        ball.y = PADDLE.y - BALL_R;
        if (s.balls.length === 1) s.combo = 0;
        sfx('bounce');
      }
    }
    ball.trail.unshift({ x: ball.x, y: ball.y });
    ball.trail.length = Math.min(ball.trail.length, 9);
  };

  const step: ReturnType<CreateEngine>['step'] = (dt, input) => {
    s.fx.step(dt);
    for (const card of s.cards) card.hit = Math.max(0, card.hit - dt);
    for (const f of s.flying) f.t += dt / FLIGHT;
    for (const f of s.flying) if (f.t >= 1) s.stack.push(f.card);
    s.flying = s.flying.filter((f) => f.t < 1);
    if (s.over) return;
    s.time += dt;
    s.left = Math.max(0, s.left - dt);
    s.coffee = Math.max(0, s.coffee - dt);
    s.paddle.w += ((s.coffee > 0 ? PADDLE_W * 1.5 : PADDLE_W) - s.paddle.w) * Math.min(1, dt * 10);

    const dir = Number(input.held.has('ArrowRight') || input.held.has('KeyD')) - Number(input.held.has('ArrowLeft') || input.held.has('KeyA'));
    if (dir) s.paddle.x += dir * 720 * dt;
    else if (input.x !== null) s.paddle.x += (input.x - s.paddle.x) * Math.min(1, dt * 30);
    s.paddle.x = Math.max(FIELD.x0 + s.paddle.w / 2, Math.min(FIELD.x1 - s.paddle.w / 2, s.paddle.x));

    for (const ball of [...s.balls]) moveBall(ball, dt);
    s.balls = s.balls.filter((b) => b.y < STAGE.h + 20);
    for (const perk of [...s.perks]) {
      perk.y += 150 * dt;
      const caught = Math.abs(perk.x - s.paddle.x) < s.paddle.w / 2 + 26 && perk.y > PADDLE.y - 12 && perk.y < PADDLE.y + 22;
      if (caught) take(perk);
      if (caught || perk.y > STAGE.h + 20) s.perks = s.perks.filter((p) => p !== perk);
    }

    if (!s.balls.length && s.cards.length) {
      s.lives--;
      s.combo = 0;
      s.fx.shake(6);
      s.fx.flash('#ff5b26');
      sfx('lose');
      if (s.lives > 0) s.balls.push(stuckBall(s.paddle.x));
    }
    if (!s.cards.length || s.lives <= 0 || s.left <= 0) {
      s.over = true;
      sfx(s.cards.length ? 'over' : 'win');
    }
  };

  return {
    step,
    draw: (ctx) => drawSprint(ctx, s),
    hud: () => ({ done: s.done, goal: s.goal, lives: s.lives, left: s.left, combo: s.combo }),
    onPress: () => {
      for (const ball of s.balls) if (ball.stuck > 0) launch(ball);
    },
    onKey: (_, code) => {
      if (code === 'Space') for (const ball of s.balls) if (ball.stuck > 0) launch(ball);
    },
    result: () =>
      s.over
        ? {
            score: s.done / s.goal,
            title: !s.cards.length ? 'Sprint delivered' : s.lives <= 0 ? 'You dropped the ball' : 'The sprint is over',
            lines: [
              ['Cards done', `${s.done} of ${s.goal}`],
              ['Best streak', `${s.best} cards`],
              ['Time left', `${Math.ceil(s.left)} s`],
            ],
          }
        : null,
  };
};
