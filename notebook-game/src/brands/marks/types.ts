export interface BespokeMarkProps {
  size?: number;
  /** Bare emblem without the app tile plate (used beside the wordmark). */
  bare?: boolean;
  /** Full 5-color ladder: [tint, light, core, deep, accent]. */
  palette?: string[];
  label?: string;
}
