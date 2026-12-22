// Graphics options: presets, limits and what stays saved in the browser.

export type ShadowLevel = 'off' | 'low' | 'high';
export type GraphicsPreset = 'low' | 'medium' | 'high';

export interface GraphicsSettings {
  // Resolution scale: 1 = the screen's own pixels (see pixelRatio).
  resolution: number;
  shadows: ShadowLevel;
  // VHS tape look (grain, aberration, vignette).
  vhs: boolean;
  mirrors: boolean;
  // The player's own body: only its shadow and reflection show. Without it the shadows stand still, and cost nothing.
  body: boolean;
  fov: number;
}

export const RESOLUTIONS = [0.5, 0.75, 1] as const;
export const FOVS = [60, 70, 80, 90] as const;

// The field of view is taste, not performance: presets leave it alone.
export const PRESETS: Record<GraphicsPreset, Omit<GraphicsSettings, 'fov'>> = {
  low: { resolution: 0.5, shadows: 'low', vhs: false, mirrors: false, body: false },
  medium: { resolution: 0.75, shadows: 'low', vhs: true, mirrors: true, body: true },
  high: { resolution: 1, shadows: 'high', vhs: true, mirrors: true, body: true },
};

export const DEFAULT_GRAPHICS: GraphicsSettings = { ...PRESETS.high, fov: 70 };

export function presetOf(g: GraphicsSettings): GraphicsPreset | null {
  const ids = Object.keys(PRESETS) as GraphicsPreset[];
  return (
    ids.find((id) => {
      const p = PRESETS[id];
      return (Object.keys(p) as (keyof typeof p)[]).every((k) => p[k] === g[k]);
    }) ?? null
  );
}

/** Canvas pixel ratio: dense screens stop at 1.5, more than that costs a lot and shows little. */
export function pixelRatio(resolution: number) {
  return resolution * Math.min(1.5, Math.max(1, window.devicePixelRatio));
}

/** Shadow map size for a light whose best size is `high`. */
export function shadowSize(level: ShadowLevel, high: number) {
  return level === 'high' ? high : high / 2;
}

const STORAGE_KEY = 'notebook-game-graphics';

export function loadGraphics(): GraphicsSettings {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? { ...DEFAULT_GRAPHICS, ...(JSON.parse(raw) as Partial<GraphicsSettings>) } : DEFAULT_GRAPHICS;
  } catch {
    return DEFAULT_GRAPHICS;
  }
}

export function saveGraphics(settings: GraphicsSettings) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
  } catch {
    // Without storage the options last for this visit only.
  }
}
