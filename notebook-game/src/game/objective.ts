// What to do now, why, and where it is. Shown by the compass and the pause screen.
import { storyClues } from './clues';
import { APT_DOOR, BED_SPOT, COFFEE_MACHINE, COFFEE_TABLE, ELEVATOR, FOOD_SPOT, inApartment, LAPTOPS, sameFloor, type Vec3 } from './places';
import { countAnswered } from './questions';
import type { GameState } from './slices/types';

export interface Objective {
  text: string;
  why: string;
  key?: string;
  // Place in the world, for the compass. Missing = right here, or on the phone.
  target?: Vec3;
}

type State = Pick<
  GameState,
  'phase' | 'noteRead' | 'held' | 'placed' | 'seat' | 'workPay' | 'workTasks' | 'cluesFound' | 'currentStory' | 'reportDraft' | 'reportPending' | 'caseUnlocked'
>;

export function objectiveOf(s: State): Objective {
  const victim = s.currentStory?.sender ?? 'the victim';
  switch (s.phase) {
    case 'box':
      if (s.held === 'note') return { text: 'Stick the note on a wall', why: 'It hides the password of the notebook. Keep it in sight.' };
      if (s.held === 'box') return { text: 'Bring the box inside', why: 'Put it down in your apartment to see what it is.', target: s.noteRead ? undefined : COFFEE_TABLE };
      if (!s.noteRead) return { text: 'Pick up the box in the hallway', why: 'Someone left it at your door. There is no sender.', target: s.placed.box?.pos };
      return { text: 'Open the box', why: 'There is something else inside, under the note.', target: s.placed.box?.pos };
    case 'coffee':
      if (s.held === 'coffee') return { text: 'Drink the coffee', why: 'The day only starts after it.' };
      return { text: 'Grab a coffee', why: 'It starts the day. Then you work, and work pays for dinner.', target: COFFEE_MACHINE.pos };
    case 'work':
      if (s.seat === 'work') {
        const task = Math.min(s.workPay.length + 1, s.workTasks.length);
        return { text: `Shift: task ${task} of ${s.workTasks.length}`, why: 'The better you do, the more it pays.' };
      }
      return { text: 'Work on your notebook', why: 'You need the money: no dinner, no night to investigate.', target: LAPTOPS.work };
    case 'order':
      return { text: 'Order dinner on Takeout', why: 'You investigate after eating. A pricier dinner keeps you awake longer.', key: 'C' };
    case 'food': {
      const food = s.placed.food;
      if (s.held === 'food') return { text: 'Take dinner home', why: 'Put it on the table to eat.', target: COFFEE_TABLE };
      if (!food) return { text: 'Dinner is on its way', why: 'Couriers leave it at the reception, downstairs.', target: FOOD_SPOT.pos };
      if (inApartment(food.pos)) return { text: 'Eat dinner', why: 'Then the night is yours: time to investigate.', target: food.pos };
      return { text: 'Get dinner at the reception', why: 'It is on the table downstairs. Bring it home to eat.', target: food.pos };
    }
    case 'investigate': {
      if (s.reportPending) return { text: 'Go to sleep', why: 'The precinct answers your report in the morning.', target: BED_SPOT.center };
      const { answered, total } = countAnswered(s.currentStory, s.reportDraft);
      if (total > 0 && answered === total) return { text: 'File the police report', why: 'Every question has an answer. Report app, on your phone.', key: 'C' };
      if (s.seat === 'case') {
        if (!s.caseUnlocked) return { text: 'Unlock the notebook', why: 'The password is hidden in the note.' };
        const clues = storyClues(s.currentStory).length;
        return { text: `Clues read: ${s.cluesFound.length} of ${clues}`, why: 'Open the apps. Click the highlighted words to pin them to the board.' };
      }
      return { text: `Search ${victim}'s notebook`, why: 'Find out who did it and what happened, before you fall asleep.', target: LAPTOPS.case };
    }
    case 'sleep':
      return { text: 'Go to bed', why: 'You cannot keep your eyes open. The case goes on tomorrow.', target: BED_SPOT.center };
  }
}

/** Where to walk now to reach `target`: straight to it, or first the front door or the elevator. */
export function nextStop(player: Vec3, target: Vec3): { pos: Vec3; via?: string } {
  const home = inApartment(player);
  if (home !== inApartment(target) && (home || sameFloor(player, target))) return { pos: APT_DOOR, via: 'Front door' };
  if (!sameFloor(player, target)) return { pos: [ELEVATOR[0], player[1], ELEVATOR[2]], via: 'Elevator' };
  return { pos: target };
}
