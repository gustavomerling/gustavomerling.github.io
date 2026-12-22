import { useEffect } from 'react';

// Closes a floating panel on any pointerdown outside the elements matched by `keep`.
export function useDismiss(open: boolean, keep: string, onClose: () => void) {
  useEffect(() => {
    if (!open) return;
    const close = (e: PointerEvent) => {
      if (!(e.target as Element | null)?.closest(keep)) onClose();
    };
    document.addEventListener('pointerdown', close);
    return () => document.removeEventListener('pointerdown', close);
  }, [open, keep, onClose]);
}
