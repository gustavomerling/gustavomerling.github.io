import { loadSound, saveSound, type SoundLevel } from '../../audio/levels';
import type { Slice } from './types';

export interface SoundSlice {
  sound: SoundLevel;
  setSound: (level: SoundLevel) => void;
}

export const createSoundSlice: Slice<SoundSlice> = (set) => ({
  sound: loadSound(),
  setSound: (sound) => {
    saveSound(sound);
    set({ sound });
  },
});
