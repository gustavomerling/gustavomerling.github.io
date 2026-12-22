import { useGame } from '../game/store';
import { clueKey, findNode } from '../game/clues';
import { clueOfItem } from './deviceItems';

/** Tells which items of an app still ask for a password or a date. */
export function useClueLocked() {
  const story = useGame((s) => s.currentStory);
  const open = useGame((s) => s.cluesOpen);
  return (itemId: string) => {
    const id = clueOfItem(itemId);
    const node = id ? findNode(story, id) : undefined;
    return !!node && clueKey(node) !== null && !open.includes(node.id);
  };
}
