import { updateNote } from '../routine';
import type { StoryData } from '../story';
import { WAKE } from '../places';
import { playerBridge } from '../../player/playerBridge';
import { clearSave, readSave, writeSave } from '../save';
import type { Slice } from './types';

export type MenuScreen = 'main' | 'difficulty' | 'story' | 'graphics' | 'ending' | null;

export interface MenuSlice {
  menuScreen: MenuScreen;
  currentStory: StoryData | null;
  playerName: string | null;
  setPlayerName: (name: string) => void;
  showMainMenu: () => void;
  showDifficulty: () => void;
  showStory: (story: StoryData) => void;
  startGame: () => void;
  // Loads the save, on the morning it was written.
  continueGame: () => void;
  // Graphics opens over the main menu or over the paused game and goes back to where it came from.
  playing: boolean;
  showGraphics: () => void;
  closeGraphics: () => void;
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
    clearSave();
    window.location.reload();
  } catch {
    window.location.reload();
  }
}

function applyNote(story: StoryData, playerName: string | null) {
  const note = generateNoteFromStory(story, playerName);
  updateNote(note.lines, note.sign, story.password);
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
    if (currentStory) applyNote(currentStory, playerName);
    set({ menuScreen: null, playing: true });
    writeSave(get());
  },
  continueGame: () => {
    const save = readSave();
    if (!save?.currentStory) return;
    applyNote(save.currentStory, get().playerName);
    set({ ...save, menuScreen: null, playing: true });
    if (save.day > 1) playerBridge.teleportTo(WAKE.pos, WAKE.yawDeg);
  },

  playing: false,
  showGraphics: () => set({ menuScreen: 'graphics' }),
  closeGraphics: () => set((s) => ({ menuScreen: s.playing ? null : 'main' })),
  closeMenu: () => set({ menuScreen: null }),
});
