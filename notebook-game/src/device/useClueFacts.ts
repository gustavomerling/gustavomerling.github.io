import { useMemo } from 'react';
import { findNode } from '../game/clues';
import { factsOfClue, type Fact } from '../game/facts';
import { useGame } from '../game/store';

const NONE: Fact[] = [];

/** Facts of one clue of the current story. */
export function useClueFacts(clueId: string | null): Fact[] {
  const story = useGame((s) => s.currentStory);
  return useMemo(() => {
    const node = clueId ? findNode(story, clueId) : undefined;
    return story && node ? factsOfClue(story, node) : NONE;
  }, [story, clueId]);
}
