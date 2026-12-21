import { useId } from 'react';

/** useId() cleaned up for SVG gradient / mask / clipPath ids. */
export function useSvgId(): string {
  return useId().replace(/[^a-zA-Z0-9_-]/g, '');
}
