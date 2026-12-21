import type { ReactNode, SVGProps } from 'react';

interface MarkLetterProps extends Omit<SVGProps<SVGTextElement>, 'x' | 'y' | 'children'> {
  /** The initial (or short monogram) drawn in the mark. */
  text?: string;
  /** Rich content instead of text, e.g. a <tspan> in another color. */
  children?: ReactNode;
  /** Optical center of the letter in the 64x64 mark grid. */
  cx: number;
  cy: number;
  /** Cap size in mark units. */
  size: number;
  font: string;
  weight?: number;
  italic?: boolean;
  tracking?: number;
}

/** Centered initial / monogram letter for brand marks, set in the brand's own wordmark font. */
export function MarkLetter({ text, children, cx, cy, size, font, weight = 700, italic, tracking, ...rest }: MarkLetterProps) {
  return (
    <text
      x={cx}
      y={cy}
      textAnchor="middle"
      dominantBaseline="central"
      fontFamily={font}
      fontSize={size}
      fontWeight={weight}
      fontStyle={italic ? 'italic' : undefined}
      letterSpacing={tracking}
      style={{ userSelect: 'none' }}
      aria-hidden="true"
      {...rest}
    >
      {children ?? text}
    </text>
  );
}
