import { isTyping } from '../interaction/typing';
import { ELEVATOR_TIMING } from '../game/constants';
import { useGame } from '../game/store';
import type { GameState } from '../game/slices/types';
import type { ItemId } from '../game/slices/items';
import type { ToastKind } from '../game/slices/ui';
import { COFFEE_MACHINE } from '../game/places';
import { isPaused } from '../game/usePaused';
import { DOORWAYS } from '../world/visibility/areas';
import { onAjar } from '../world/visibility/ajar';
import { startAudio } from './context';
import { FRONT_DOOR, landing } from './places';
import { playSound } from './playSound';
import type { SoundName } from './recipes';

const PICK: Record<ItemId, SoundName> = { box: 'pick', note: 'paper', coffee: 'coffee', food: 'bag' };
const PLACE: Record<ItemId, SoundName> = { box: 'boxDown', note: 'paper', coffee: 'place', food: 'bag' };
const TOAST: Partial<Record<ToastKind, SoundName>> = { pay: 'pay', mail: 'mail', clue: 'clue', pin: 'pin' };

// What changed in the game, turned into sound.
function onChange(s: GameState, p: GameState) {
  if (s.playing && !p.playing) {
    // the first day starts with somebody at the door
    if (s.day === 1 && s.phase === 'box') playSound('doorbell', { at: FRONT_DOOR, gain: 1.6, delay: 0.7 });
    return;
  }

  if (s.held !== p.held) {
    if (s.held) playSound(PICK[s.held], s.held === 'coffee' ? { at: COFFEE_MACHINE.pos } : {});
    else if (p.held === 'coffee' && s.phase === 'work') playSound('sip');
    else if (p.held) playSound(PLACE[p.held]);
  }
  if (s.caseLaptop && !p.caseLaptop && s.playing) playSound('boxOpen');
  if (s.phase === 'investigate' && p.phase === 'food') playSound('eat');

  if (s.modal !== p.modal) {
    if (s.modal === 'phone') playSound('phoneOpen');
    else if (p.modal === 'phone') playSound('phoneClose');
    else playSound('paper');
  }
  if (s.seat !== p.seat) {
    playSound(s.seat ? 'sit' : 'stand');
    if (s.seat) playSound('notebookOn', { delay: 0.25 });
  }
  if (s.fade && !p.fade) playSound('bed');

  const [now, before] = [s.elevator, p.elevator];
  if (now !== before) {
    if (now.doorsOpen !== before.doorsOpen) playSound('elevatorDoors', { at: landing(now.floor), rate: 0.95 / ELEVATOR_TIMING.slide });
    if (before.moving && !now.moving) playSound('elevatorDing', { at: landing(now.floor) });
  }

  const last = s.toasts[s.toasts.length - 1];
  if (last && last !== p.toasts[p.toasts.length - 1] && s.toasts.length >= p.toasts.length) {
    const name = TOAST[last.kind];
    if (name) playSound(name);
  }
}

// Hinged doors: the latch when it starts to move, the thud when the leaf reaches the frame.
function onDoor(id: string, open: boolean) {
  const way = DOORWAYS.find((d) => d.id === id);
  if (!way || id.startsWith('elevator')) return;
  const { min, max } = way.box;
  playSound(open ? 'doorOpen' : 'doorClose', { at: [(min.x + max.x) / 2, min.y + 1.1, (min.z + max.z) / 2] });
}

// Keys and mouse of who is seated at a notebook. During a minigame the game itself sounds.
const atNotebook = (s: GameState) => !!s.seat && !s.workPlaying && !isPaused(s);

function onKey(e: KeyboardEvent) {
  startAudio();
  if (e.repeat || e.code === 'Escape' || e.code === 'Tab' || (e.code === 'KeyE' && !isTyping())) return;
  if (atNotebook(useGame.getState())) playSound('key');
}

function onPointer(e: PointerEvent) {
  startAudio();
  const s = useGame.getState();
  if (atNotebook(s)) playSound('click');
  else if (s.modal === 'phone' && !isPaused(s)) playSound('tap');
  else if (e.target instanceof Element && e.target.closest('button')) playSound('tap');
}

/** Connects the sounds to what happens in the game. Returns the function that disconnects them. */
export function listenToGame() {
  const offs = [useGame.subscribe(onChange), onAjar(onDoor)];
  window.addEventListener('keydown', onKey, true);
  window.addEventListener('pointerdown', onPointer, true);
  return () => {
    offs.forEach((off) => off());
    window.removeEventListener('keydown', onKey, true);
    window.removeEventListener('pointerdown', onPointer, true);
  };
}
