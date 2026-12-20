import { updateNote } from '../routine';
import type { StoryData } from '../story';
import type { Slice } from './types';

export type MenuScreen = 'main' | 'difficulty' | 'story' | null;

export interface MenuSlice {
  menuScreen: MenuScreen;
  currentStory: StoryData | null;
  playerName: string | null;
  setPlayerName: (name: string) => void;
  showMainMenu: () => void;
  showDifficulty: () => void;
  showStory: (story: StoryData) => void;
  startGame: () => void;
  closeMenu: () => void;
}

function generateNoteFromStory(story: StoryData, playerName: string | null): { lines: string[]; sign: string } {
  const name = playerName || 'you';
  return {
    lines: [
      `${name},`,
      'If this box reached you, it is because I could not come back.',
      'Only you can open what is inside. Do not tell anyone.',
      story.passwordHint,
    ],
    sign: story.sender,
  };
}

const STORAGE_KEY = 'notebook-game-player-name';

function loadPlayerName(): string | null {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

function savePlayerName(name: string) {
  try {
    localStorage.setItem(STORAGE_KEY, name);
  } catch {
    // Ignores localStorage error
  }
}

export function clearGameData() {
  try {
    localStorage.removeItem(STORAGE_KEY);
    window.location.reload();
  } catch {
    window.location.reload();
  }
}

export const createMenuSlice: Slice<MenuSlice> = (set, get) => ({
  menuScreen: 'main',
  currentStory: null,
  playerName: loadPlayerName(),

  setPlayerName: (name) => {
    savePlayerName(name);
    set({ playerName: name, menuScreen: 'main' });
  },
  showMainMenu: () => set({ menuScreen: 'main' }),
  showDifficulty: () => set({ menuScreen: 'difficulty' }),
  showStory: (story) => set({ menuScreen: 'story', currentStory: story }),
  startGame: () => {
    const { currentStory, playerName } = get();
    if (currentStory) {
      const note = generateNoteFromStory(currentStory, playerName);
      updateNote(note.lines, note.sign, currentStory.password);
    }
    set({ menuScreen: null });
  },
  closeMenu: () => set({ menuScreen: null }),
});
