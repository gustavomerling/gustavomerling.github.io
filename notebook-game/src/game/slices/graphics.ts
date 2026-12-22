import { loadGraphics, saveGraphics, type GraphicsSettings } from '../graphics';
import type { Slice } from './types';

export interface GraphicsSlice {
  graphics: GraphicsSettings;
  setGraphics: (patch: Partial<GraphicsSettings>) => void;
}

export const createGraphicsSlice: Slice<GraphicsSlice> = (set, get) => ({
  graphics: loadGraphics(),
  setGraphics: (patch) => {
    const graphics = { ...get().graphics, ...patch };
    saveGraphics(graphics);
    set({ graphics });
  },
});
