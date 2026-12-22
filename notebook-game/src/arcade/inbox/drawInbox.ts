import { FONT, roundRect } from '../fx';
import { STAGE } from '../types';
import { GROUND, type FallingMail, type InboxState } from './inboxEngine';

const KIND_COLOR = { mail: '#f4f1ea', slow: '#ffcf7a', clear: '#8be0b4', boss: '#ff7a4d' } as const;
const NIGHT = '#141a33';

function envelope(ctx: CanvasRenderingContext2D, mail: FallingMail, scale: number) {
  const w = 38 * scale;
  const h = 26 * scale;
  ctx.fillStyle = KIND_COLOR[mail.kind];
  roundRect(ctx, -w / 2, -h / 2, w, h, 3 * scale);
  ctx.fill();
  ctx.strokeStyle = 'rgba(20, 26, 51, 0.55)';
  ctx.lineWidth = 1.6 * scale;
  ctx.beginPath();
  ctx.moveTo(-w / 2 + 2, -h / 2 + 3);
  ctx.lineTo(0, 2 * scale);
  ctx.lineTo(w / 2 - 2, -h / 2 + 3);
  ctx.stroke();
}

function drawMail(ctx: CanvasRenderingContext2D, s: InboxState, mail: FallingMail) {
  const boss = mail.kind === 'boss';
  const scale = boss ? 1.9 : 1;
  const active = s.target === mail;
  const size = boss ? 30 : 23;
  ctx.save();
  ctx.translate(mail.x + Math.sin(s.time * 1.6 + mail.sway) * 3, mail.y - (mail.hit > 0 ? mail.hit * 30 : 0));
  ctx.save();
  ctx.rotate(Math.sin(s.time * 1.3 + mail.sway) * 0.07);
  envelope(ctx, mail, scale);
  ctx.restore();

  ctx.font = `600 ${size}px ${FONT}`;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  const width = ctx.measureText(mail.word).width;
  const y = 13 * scale + size * 0.72;
  roundRect(ctx, -width / 2 - 9, y - size * 0.62, width + 18, size * 1.2, 6);
  ctx.fillStyle = active ? '#ff5b26' : 'rgba(9, 12, 28, 0.78)';
  ctx.fill();
  const done = mail.word.slice(0, mail.typed);
  const doneWidth = ctx.measureText(done).width;
  ctx.fillStyle = active ? 'rgba(255, 255, 255, 0.42)' : 'rgba(255, 255, 255, 0.35)';
  ctx.fillText(done, -width / 2, y + 1);
  ctx.fillStyle = active ? '#ffffff' : KIND_COLOR[mail.kind];
  ctx.fillText(mail.word.slice(mail.typed), -width / 2 + doneWidth, y + 1);
  ctx.restore();
}

// The paper plane that carries the replies.
function drawPlane(ctx: CanvasRenderingContext2D, aim: number) {
  ctx.save();
  ctx.translate(STAGE.w / 2, GROUND);
  ctx.rotate(aim);
  ctx.beginPath();
  ctx.moveTo(0, -30);
  ctx.lineTo(19, 14);
  ctx.lineTo(0, 5);
  ctx.closePath();
  ctx.fillStyle = '#ffffff';
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(0, -30);
  ctx.lineTo(-19, 14);
  ctx.lineTo(0, 5);
  ctx.closePath();
  ctx.fillStyle = '#c9d2f0';
  ctx.fill();
  ctx.restore();
}

export function drawInbox(ctx: CanvasRenderingContext2D, s: InboxState) {
  const sky = ctx.createLinearGradient(0, 0, 0, STAGE.h);
  sky.addColorStop(0, NIGHT);
  sky.addColorStop(0.7, '#2b3566');
  sky.addColorStop(1, '#5a4a7c');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, STAGE.w, STAGE.h);

  ctx.save();
  s.fx.applyShake(ctx);
  // Lines of a very long inbox, scrolling by.
  ctx.fillStyle = 'rgba(255, 255, 255, 0.045)';
  const pace = s.slow > 0 ? 6 : 18;
  for (let i = 0; i < 12; i++) ctx.fillRect(30 + (i % 3) * 14, ((i * 42 + s.time * pace) % (STAGE.h + 20)) - 10, STAGE.w - 60 - (i % 4) * 90, 14);

  ctx.fillStyle = s.lives <= 1 ? 'rgba(255, 91, 38, 0.3)' : 'rgba(9, 12, 28, 0.5)';
  ctx.fillRect(0, GROUND + 8, STAGE.w, STAGE.h - GROUND);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
  ctx.font = `600 15px ${FONT}`;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('Nothing may land here', 18, GROUND + 26);
  if (s.slow > 0) {
    ctx.fillStyle = '#ffcf7a';
    ctx.textAlign = 'right';
    ctx.fillText(`Coffee ${s.slow.toFixed(1)} s`, STAGE.w - 18, GROUND + 26);
  }

  ctx.lineCap = 'round';
  for (const shot of s.shots) {
    ctx.strokeStyle = `rgba(255, 255, 255, ${shot.life * 9})`;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(STAGE.w / 2 + Math.sin(s.aim) * 30, GROUND - Math.cos(s.aim) * 30);
    ctx.lineTo(shot.x, shot.y);
    ctx.stroke();
  }
  // The one being typed is drawn on top.
  for (const mail of s.mails) if (mail !== s.target) drawMail(ctx, s, mail);
  if (s.target) drawMail(ctx, s, s.target);
  drawPlane(ctx, s.aim);
  s.fx.draw(ctx);
  ctx.restore();
}
