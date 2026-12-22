// Inbox defense: emails fall with a word each; type the word to send the reply before it lands.
import { createFx } from '../fx';
import { sfx } from '../sfx';
import { between, pickOne, STAGE, type CreateEngine } from '../types';
import { drawInbox } from './drawInbox';
import { BOSS_LINES, CLEAR_WORD, LONG_WORDS, SHORT_WORDS, SLOW_WORD } from './words';

export type MailKind = 'mail' | 'slow' | 'clear' | 'boss';
export interface FallingMail {
  kind: MailKind;
  word: string;
  typed: number;
  x: number;
  y: number;
  speed: number;
  // Seconds of recoil after a hit, and a phase for the sway.
  hit: number;
  sway: number;
}
export interface Shot {
  x: number;
  y: number;
  life: number;
}

export const GROUND = STAGE.h - 44;
const ROUND = 48;
const LIVES = 5;
const SLOW_TIME = 4.5;
const COLORS = ['#ffffff', '#ffd9c9', '#ff7a4d'];

export type InboxState = ReturnType<typeof newState>;

function newState(level: number) {
  return {
    level,
    time: 0,
    left: ROUND,
    lives: LIVES,
    answered: 0,
    // The last one is the boss.
    goal: 13 + level,
    mails: [] as FallingMail[],
    shots: [] as Shot[],
    target: null as FallingMail | null,
    slow: 0,
    combo: 0,
    best: 0,
    keys: 0,
    misses: 0,
    nextSpawn: 0.4,
    spawned: 0,
    bossOut: false,
    aim: 0,
    over: false,
    fx: createFx(),
  };
}

export const createInbox: CreateEngine = (level) => {
  const s = newState(level);
  const used: string[] = [];

  // No two emails on screen start with the same letter: the first key always knows its target.
  const freshWord = () => {
    const taken = new Set(s.mails.map((m) => m.word[m.typed] ?? m.word[0]).concat(s.mails.map((m) => m.word[0])));
    const long = Math.random() < 0.05 + level * 0.05;
    const pool = (long ? LONG_WORDS : SHORT_WORDS).filter((w) => !taken.has(w[0]) && !used.includes(w));
    const word = pool.length ? pickOne(pool) : pickOne(SHORT_WORDS.filter((w) => !taken.has(w[0])));
    used.push(word);
    return word;
  };

  const drop = (kind: MailKind, word: string) => {
    const half = Math.max(46, word.length * 7);
    // Away from the last one, so the words never overlap.
    const last = s.mails[s.mails.length - 1];
    let x = STAGE.w / 2;
    if (kind !== 'boss') for (let i = 0; i < 8; i++) {
      x = between(half + 14, STAGE.w - half - 14);
      if (!last || last.y > 120 || Math.abs(x - last.x) > 170) break;
    }
    const fall = kind === 'boss' ? 17 : Math.max(8.5, 12.4 - level * 0.7) * between(0.9, 1.1);
    s.mails.push({ kind, word, typed: 0, x, y: -24, speed: GROUND / fall, hit: 0, sway: between(0, 6) });
  };

  const spawn = (dt: number) => {
    s.nextSpawn -= dt;
    const pending = s.mails.filter((m) => m.kind === 'mail' || m.kind === 'boss').length;
    if (s.answered + pending >= s.goal - 1) {
      // The boss waits for a clean sky.
      if (!s.bossOut && !s.mails.length) {
        s.bossOut = true;
        drop('boss', pickOne(BOSS_LINES));
        s.fx.say(STAGE.w / 2, 120, 'One last email from the boss', '#ff7a4d', 26);
        sfx('miss');
      }
      return;
    }
    const room = pending < 3 + Math.floor(level / 3);
    if (!room || (s.nextSpawn > 0 && pending > 0)) return;
    s.nextSpawn = Math.max(1.3, 1.9 - level * 0.12);
    s.spawned++;
    const first = new Set(s.mails.map((m) => m.word[0]));
    if (s.spawned % 7 === 4 && !first.has('c')) drop('slow', SLOW_WORD);
    else if (s.spawned % 11 === 9 && !first.has('d')) drop('clear', CLEAR_WORD);
    else drop('mail', freshWord());
  };

  const remove = (mail: FallingMail) => {
    s.mails = s.mails.filter((m) => m !== mail);
    if (s.target === mail) s.target = null;
  };

  const reply = (mail: FallingMail) => {
    s.fx.burst(mail.x, mail.y, COLORS, mail.kind === 'boss' ? 46 : 16, mail.kind === 'boss' ? 330 : 200);
    if (mail.kind === 'mail' || mail.kind === 'boss') s.answered++;
    remove(mail);
  };

  const finish = (mail: FallingMail) => {
    reply(mail);
    if (mail.kind === 'slow') {
      s.slow = SLOW_TIME;
      s.fx.say(mail.x, mail.y, 'Coffee break: time slows down', '#ffd27a', 22);
      sfx('bonus');
    } else if (mail.kind === 'clear') {
      for (const other of [...s.mails]) reply(other);
      s.fx.flash('#ffffff');
      s.fx.shake(9);
      s.fx.say(STAGE.w / 2, STAGE.h / 2, 'Inbox emptied', '#ffffff', 30);
      sfx('boom');
    } else {
      if (mail.kind === 'boss') s.fx.shake(12);
      sfx(mail.kind === 'boss' ? 'boom' : 'hit');
    }
  };

  const onKey = (key: string) => {
    if (s.over) return;
    if (key === 'Backspace') {
      s.target = null;
      return;
    }
    const letter = key.toLowerCase();
    if (!/^[a-z]$/.test(letter)) return;
    s.keys++;
    // The closest to the ground wins when nothing is being typed.
    s.target ??= [...s.mails].sort((a, b) => b.y - a.y).find((m) => m.word[m.typed] === letter) ?? null;
    const mail = s.target;
    if (!mail || mail.word[mail.typed] !== letter) {
      s.misses++;
      s.combo = 0;
      if (mail) mail.hit = 0.12;
      sfx('miss');
      return;
    }
    mail.typed++;
    // Spaces are free.
    if (mail.word[mail.typed] === ' ') mail.typed++;
    mail.hit = 0.1;
    mail.y = Math.max(-10, mail.y - (mail.kind === 'boss' ? 7 : 5));
    s.shots.push({ x: mail.x, y: mail.y, life: 0.09 });
    s.combo++;
    s.best = Math.max(s.best, s.combo);
    if (s.combo % 25 === 0) s.fx.say(STAGE.w / 2, STAGE.h - 90, `${s.combo} keys without a typo`, '#8be0b4', 22);
    if (mail.typed >= mail.word.length) finish(mail);
    else sfx('type');
  };

  const step = (dt: number) => {
    s.fx.step(dt);
    for (const shot of s.shots) shot.life -= dt;
    s.shots = s.shots.filter((shot) => shot.life > 0);
    if (s.over) return;
    s.time += dt;
    s.left = Math.max(0, s.left - dt);
    s.slow = Math.max(0, s.slow - dt);
    spawn(dt);
    const pace = s.slow > 0 ? 0.35 : 1;
    for (const mail of [...s.mails]) {
      mail.hit = Math.max(0, mail.hit - dt);
      mail.y += mail.speed * pace * dt;
      if (mail.y < GROUND - 12) continue;
      // Bonus words that land do no harm.
      const harmless = mail.kind === 'slow' || mail.kind === 'clear';
      remove(mail);
      if (harmless) continue;
      s.lives -= 1;
      s.combo = 0;
      if (mail.kind === 'boss') s.bossOut = false;
      s.fx.burst(mail.x, GROUND, ['#ff5b26', '#7a2413'], 20, 220);
      s.fx.shake(8);
      s.fx.flash('#ff5b26');
      s.fx.say(mail.x, GROUND - 26, 'Unread', '#ff8a63', 22);
      sfx('lose');
    }
    const aimAt = s.target ? Math.atan2(s.target.x - STAGE.w / 2, GROUND - s.target.y) : 0;
    s.aim += (aimAt - s.aim) * Math.min(1, dt * 16);
    if (s.lives <= 0 || s.left <= 0 || s.answered >= s.goal) {
      s.over = true;
      sfx(s.answered >= s.goal ? 'win' : 'over');
    }
  };

  return {
    step,
    draw: (ctx) => drawInbox(ctx, s),
    hud: () => ({ done: s.answered, goal: s.goal, lives: s.lives, left: s.left, combo: s.combo }),
    onKey,
    result: () => {
      if (!s.over) return null;
      const clean = s.keys ? Math.round((1 - s.misses / s.keys) * 100) : 0;
      return {
        score: s.answered / s.goal,
        title: s.answered >= s.goal ? 'Inbox zero' : s.lives <= 0 ? 'The inbox overflowed' : 'Time to go home',
        lines: [
          ['Emails answered', `${s.answered} of ${s.goal}`],
          ['Right keys', `${clean}%`],
          ['Longest streak', `${s.best} keys`],
        ],
      };
    },
  };
};
