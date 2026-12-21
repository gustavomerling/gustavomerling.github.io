export interface LogotypeSegment {
  text: string;
  color: string;
  weight?: number;
  opacity?: number;
  italic?: boolean;
  spacing?: string;
  /** Underline drawn under this segment only (color or gradient). */
  underline?: string;
}

export type LogotypeRule =
  | { kind: 'none' }
  | { kind: 'inline-dot'; color: string; size?: number; square?: boolean }
  | { kind: 'cursor'; color: string }
  | { kind: 'solid'; background: string; height?: number; radius?: number; width?: string; align?: 'left' | 'right' }
  | { kind: 'overline'; color: string; dot?: string; width?: string; align?: 'left' | 'center' | 'right' }
  | { kind: 'left-bar'; top: string; bottom?: string }
  | { kind: 'brackets'; color: string }
  | { kind: 'wave'; color: string }
  | { kind: 'dashed'; color: string; dot?: string }
  | { kind: 'step'; colors: string[] }
  | { kind: 'split'; left: string; right: string; leftFlex?: number; rightFlex?: number; height?: number; skew?: boolean }
  | { kind: 'dots'; colors: string[]; dash?: string }
  | { kind: 'dot-end'; line: string; dot: string }
  | { kind: 'double'; top: string; bottom: string; topH?: number; bottomH?: number };

export interface LogotypeSpec {
  label: string;
  font: string;
  size: number;
  tracking?: string;
  italic?: boolean;
  uppercase?: boolean;
  segments: LogotypeSegment[];
  rule: LogotypeRule;
}
