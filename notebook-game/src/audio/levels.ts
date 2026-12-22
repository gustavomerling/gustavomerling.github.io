// Sound volume: the levels and what stays saved in the browser.
export type SoundLevel = 'off' | 'low' | 'medium' | 'high';

export const VOLUME: Record<SoundLevel, number> = { off: 0, low: 0.45, medium: 1, high: 1.7 };

const DEFAULT: SoundLevel = 'medium';
const STORAGE_KEY = 'notebook-game-sound';

export function loadSound(): SoundLevel {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved && saved in VOLUME ? (saved as SoundLevel) : DEFAULT;
  } catch {
    return DEFAULT;
  }
}

export function saveSound(level: SoundLevel) {
  try {
    localStorage.setItem(STORAGE_KEY, level);
  } catch {
    // Without storage the volume lasts for this visit only.
  }
}
