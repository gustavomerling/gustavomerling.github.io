import { inApartment } from './places';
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
      return { text: s.seat === 'work' ? 'Working' : 'Work on the work laptop' };
    case 'order':
      return { text: 'Order food on your phone', key: 'C' };
    case 'food':
      if (s.held === 'food') return { text: 'Take the food to the apartment table' };
      if (s.placed.food) return { text: inApartment(s.placed.food.pos) ? 'Eat' : 'Pick up the food in the lobby' };
      return { text: 'Wait for the food to arrive' };
    case 'investigate':
      return { text: s.seat === 'case' ? 'Investigating' : 'Investigate the received notebook' };
    case 'sleep':
      return { text: 'Time to sleep' };
  }
}
