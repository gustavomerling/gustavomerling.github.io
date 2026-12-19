import { updateNote } from '../routine';
import type { StoryData } from '../story';
import type { Slice } from './types';

export type MenuScreen = 'main' | 'difficulty' | 'story' | null;

export interface MenuSlice {
  menuScreen: MenuScreen;
  currentStory: StoryData | null;
  showMainMenu: () => void;
  showDifficulty: () => void;
  showStory: (story: StoryData) => void;
  startGame: () => void;
  closeMenu: () => void;
}

function generateNoteFromStory(story: StoryData): { lines: string[]; sign: string } {
  return {
    lines: [
      'Se esta caixa chegou até você, é porque eu não pude voltar.',
      'Só você consegue abrir o que está aqui dentro. Não conte para ninguém.',
      story.passwordHint,
    ],
    sign: story.sender,
  };
}

export const createMenuSlice: Slice<MenuSlice> = (set, get) => ({
  menuScreen: 'main',
  currentStory: null,

  showMainMenu: () => set({ menuScreen: 'main' }),
  showDifficulty: () => set({ menuScreen: 'difficulty' }),
  showStory: (story) => set({ menuScreen: 'story', currentStory: story }),
  startGame: () => {
    const story = get().currentStory;
    if (story) {
      const note = generateNoteFromStory(story);
      updateNote(note.lines, note.sign, story.password);
    }
    set({ menuScreen: null });
  },
  closeMenu: () => set({ menuScreen: null }),
});
