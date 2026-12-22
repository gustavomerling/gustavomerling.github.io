import { inApartment } from './places';
import { storyClues } from './clues';
import type { GameState } from './slices/types';

// What to do now, based on state. Shown in the corner of the screen.
export function objectiveOf(s: GameState): { text: string; key?: string } {
  switch (s.phase) {
    case 'box':
      if (!s.noteRead) return { text: s.held === 'box' ? 'Take the box inside the apartment' : 'Pick up the box in the hallway' };
      if (s.held === 'note') return { text: 'Stick the note on the wall or leave it on a surface' };
      return { text: 'Open the box' };
    case 'coffee':
      return { text: s.held === 'coffee' ? 'Drink the coffee' : 'Grab a coffee from the machine' };
    case 'work':
      if (s.seat !== 'work') return { text: 'Work on your laptop' };
      return { text: `Tasks delivered: ${s.workPay.length} of ${s.workTasks.length}` };
    case 'order':
      return { text: 'Order dinner on Takeout, on your phone', key: 'C' };
    case 'food':
      if (s.held === 'food') return { text: 'Take the food to the apartment table' };
      if (s.placed.food) return { text: inApartment(s.placed.food.pos) ? 'Eat' : 'Pick up the food in the lobby' };
      return { text: 'Wait for the food to arrive' };
    case 'investigate':
      if (s.reportPending) return { text: 'Report filed. Sleep to get the answer of the precinct' };
      return { text: s.seat === 'case' ? `Clues: ${s.cluesFound.length} of ${storyClues(s.currentStory).length}` : 'Investigate the received notebook' };
    case 'sleep':
      return { text: 'Go to bed' };
  }
}
