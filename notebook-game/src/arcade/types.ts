// Contract of the work minigames: pure engines (no React) that step, draw and report.

/** Stage size in its own pixels; the canvas is sharpened to the real screen. */
export const STAGE = { w: 900, h: 420 } as const;

export interface ArcadeInput {
  /** Pointer on the stage, null before the mouse moves. */
  x: number | null;
  /** Keys held down, by `event.code`. */
  held: ReadonlySet<string>;
}

export interface ArcadeHud {
  done: number;
  goal: number;
  lives: number;
  /** Seconds left. */
  left: number;
  combo: number;
}

export interface ArcadeResult {
  /** 0 to 1: part of the pay. */
  score: number;
  title: string;
  lines: [label: string, value: string][];
}

export interface ArcadeEngine {
  step: (dt: number, input: ArcadeInput) => void;
  draw: (ctx: CanvasRenderingContext2D) => void;
  hud: () => ArcadeHud;
  /** Not null once the round is over. */
  result: () => ArcadeResult | null;
  onKey?: (key: string, code: string) => void;
  onPress?: () => void;
}

/** `level` starts at 1 and grows with the days. */
export type CreateEngine = (level: number) => ArcadeEngine;

export const MAX_LEVEL = 5;
export const pickOne = <T>(list: readonly T[]): T => list[Math.floor(Math.random() * list.length)];
export const between = (a: number, b: number) => a + Math.random() * (b - a);
