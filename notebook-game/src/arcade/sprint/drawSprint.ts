import { FONT, roundRect } from '../fx';
import { STAGE } from '../types';
import { LISTS, PERKS, type CardKind } from './cards';
import { BALL_R, CARD, DONE_LIST, FIELD, LIST, PADDLE, type Card, type SprintState } from './sprintEngine';

const LABEL: Record<CardKind, string> = { task: '#4b8dff', checklist: '#f0a43a', blocked: '#7a8194', urgent: '#ff5b26' };
const INK = '#1d2740';

function drawCard(ctx: CanvasRenderingContext2D, card: Card, x: number, y: number, scale = 1) {
  ctx.save();
  ctx.translate(x + CARD.w / 2, y + CARD.h / 2);
  ctx.scale(scale, scale);
  ctx.translate(-CARD.w / 2 + (card.hit > 0 ? Math.sin(card.hit * 90) * 3 : 0), -CARD.h / 2);
  ctx.fillStyle = 'rgba(16, 26, 58, 0.22)';
  roundRect(ctx, 0, 2, CARD.w, CARD.h, 6);
  ctx.fill();
  ctx.fillStyle = card.kind === 'blocked' ? '#dde1ea' : card.kind === 'urgent' ? '#fff0ea' : '#ffffff';
  roundRect(ctx, 0, 0, CARD.w, CARD.h, 6);
  ctx.fill();
  ctx.fillStyle = LABEL[card.kind];
  roundRect(ctx, 0, 0, 7, CARD.h, [6, 0, 0, 6]);
  ctx.fill();
  ctx.font = `600 16px ${FONT}`;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = INK;
  ctx.fillText(card.title, 15, CARD.h / 2 + 1, CARD.w - (card.kind === 'urgent' ? 68 : 50));
  // What is left to do: one box per hit.
  if (card.kind === 'urgent') {
    ctx.fillStyle = LABEL.urgent;
    ctx.textAlign = 'right';
    ctx.fillText('Urgent', CARD.w - 8, CARD.h / 2 + 1);
  } else if (card.kind !== 'task') {
    for (let i = 0; i < card.hits; i++) {
      ctx.fillStyle = LABEL[card.kind];
      ctx.fillRect(CARD.w - 15 - i * 11, CARD.h / 2 - 4, 8, 8);
    }
  }
  ctx.restore();
}

function listColumn(ctx: CanvasRenderingContext2D, x: number, w: number, title: string, count: number) {
  ctx.fillStyle = 'rgba(236, 240, 250, 0.2)';
  roundRect(ctx, x, FIELD.y0, w, 236, 10);
  ctx.fill();
  ctx.font = `700 16px ${FONT}`;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#ffffff';
  ctx.fillText(title, x + 11, FIELD.y0 + 17);
  ctx.textAlign = 'right';
  ctx.fillStyle = 'rgba(255, 255, 255, 0.65)';
  ctx.fillText(String(count), x + w - 11, FIELD.y0 + 17);
}

const stackSpot = (slot: number) => ({ x: DONE_LIST.x + DONE_LIST.w / 2 - CARD.w / 2, y: STAGE.h - 48 - slot * 13 });

export function drawSprint(ctx: CanvasRenderingContext2D, s: SprintState) {
  const bg = ctx.createLinearGradient(0, 0, STAGE.w, STAGE.h);
  bg.addColorStop(0, '#2355b8');
  bg.addColorStop(1, '#5b3fa3');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, STAGE.w, STAGE.h);
  ctx.save();
  s.fx.applyShake(ctx);

  LISTS.forEach((title, i) => {
    const x = FIELD.x0 + i * (LIST.w + LIST.gap);
    listColumn(ctx, x, LIST.w, title, s.cards.filter((c) => c.x > x && c.x < x + LIST.w).length);
  });
  // The Done list runs the whole height, outside the field.
  ctx.fillStyle = 'rgba(12, 22, 54, 0.45)';
  roundRect(ctx, DONE_LIST.x, FIELD.y0, DONE_LIST.w, STAGE.h - FIELD.y0 * 2, 10);
  ctx.fill();
  ctx.font = `700 16px ${FONT}`;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#8be0b4';
  ctx.fillText('Done', DONE_LIST.x + 11, FIELD.y0 + 17);
  ctx.textAlign = 'right';
  ctx.fillText(`${s.done}/${s.goal}`, DONE_LIST.x + DONE_LIST.w - 11, FIELD.y0 + 17);

  for (const card of s.cards) drawCard(ctx, card, card.x, card.y);

  s.stack.forEach((card, i) => drawCard(ctx, card, stackSpot(i).x, stackSpot(i).y, 0.76));
  for (const f of s.flying) {
    const t = Math.max(0, f.t);
    const ease = 1 - (1 - t) ** 3;
    const to = stackSpot(f.slot);
    const y = f.card.y + (to.y - f.card.y) * ease - Math.sin(t * Math.PI) * 50;
    drawCard(ctx, f.card, f.card.x + (to.x - f.card.x) * ease, y, 1 - 0.24 * ease);
  }

  for (const perk of s.perks) {
    const { label, color } = PERKS[perk.kind];
    ctx.fillStyle = color;
    roundRect(ctx, perk.x - 32, perk.y - 13, 64, 26, 13);
    ctx.fill();
    ctx.font = `700 16px ${FONT}`;
    ctx.textAlign = 'center';
    ctx.fillStyle = '#ffffff';
    ctx.fillText(label, perk.x, perk.y + 1);
  }

  const { x, w } = s.paddle;
  ctx.fillStyle = s.coffee > 0 ? '#ffcf7a' : '#ffffff';
  roundRect(ctx, x - w / 2, PADDLE.y, w, PADDLE.h, 6.5);
  ctx.fill();
  ctx.font = `700 12px ${FONT}`;
  ctx.textAlign = 'center';
  ctx.fillStyle = INK;
  ctx.fillText('YOU', x, PADDLE.y + PADDLE.h / 2 + 1);

  for (const ball of s.balls) {
    ball.trail.forEach((p, i) => {
      ctx.fillStyle = `rgba(255, 224, 138, ${0.32 - i * 0.034})`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, BALL_R * (1 - i * 0.08), 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.fillStyle = '#ffe08a';
    ctx.beginPath();
    ctx.arc(ball.x, ball.y, BALL_R, 0, Math.PI * 2);
    ctx.fill();
  }
  s.fx.draw(ctx);
  ctx.restore();
}
