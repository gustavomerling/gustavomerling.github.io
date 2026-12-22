import { updateNote } from '../routine';
import type { StoryData } from '../story';
import { DOORBELL, WAKE } from '../places';
import { debugParams } from '../debugParams';
import { playerBridge } from '../../player/playerBridge';
import { lockPointer } from '../pointerLock';
import { clearSave, readSave, writeSave } from '../save';
import type { Slice } from './types';

export type MenuScreen = 'main' | 'name' | 'difficulty' | 'story' | 'intro' | 'graphics' | 'ending' | null;

export interface MenuSlice {
  menuScreen: MenuScreen;
  // Page of the introduction (the camera follows it).
  introPage: number;
  currentStory: StoryData | null;
  playerName: string | null;
  setPlayerName: (name: string) => void;
  setMenuScreen: (screen: MenuScreen) => void;
  setIntroPage: (page: number) => void;
  // The new story, told by the introduction (or by the developer preview, solution included).
  showStory: (story: StoryData, preview?: boolean) => void;
  // From a click: the mouse goes straight to the game.
  startGame: () => void;
  // Loads the save, on the morning it was written.
  continueGame: () => void;
  // A game is on: without the mouse locked it is paused.
  playing: boolean;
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

// The menu moved the camera: the player starts at a known place, unless the URL chose one.
function enterAt(day: number) {
  const { pos, yawDeg } = debugParams.placed ? { pos: debugParams.spawn, yawDeg: debugParams.yawDeg } : day > 1 ? WAKE : DOORBELL;
  playerBridge.teleportTo(pos, yawDeg);
}

export const createMenuSlice: Slice<MenuSlice> = (set, get) => ({
  menuScreen: 'main',
  introPage: 0,
  currentStory: null,
  playerName: loadPlayerName(),

  setPlayerName: (name) => {
    savePlayerName(name);
    set({ playerName: name, menuScreen: 'main' });
  },
  setMenuScreen: (menuScreen) => set({ menuScreen }),
  setIntroPage: (introPage) => set({ introPage }),
  showStory: (story, preview) => set({ menuScreen: preview ? 'story' : 'intro', currentStory: story, introPage: 0 }),
  startGame: () => {
    const { currentStory, playerName } = get();
    if (currentStory) applyNote(currentStory, playerName);
    set({ menuScreen: null, playing: true });
    writeSave(get());
    enterAt(1);
    lockPointer();
  },
  continueGame: () => {
    const save = readSave();
    if (!save?.currentStory) return;
    applyNote(save.currentStory, get().playerName);
    set({ ...save, menuScreen: null, playing: true });
    enterAt(save.day);
    lockPointer();
  },

  playing: false,
});
