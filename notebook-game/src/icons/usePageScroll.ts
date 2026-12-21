import { useEffect } from 'react';

/** Turns on page scroll while a preview page is mounted (the game locks overflow globally). */
export function usePageScroll() {
  useEffect(() => {
    const root = document.getElementById('root');
    const prev = [document.documentElement.style.overflow, document.body.style.overflow, root?.style.overflow ?? ''];
    document.documentElement.style.overflow = 'auto';
    document.body.style.overflow = 'auto';
    if (root) root.style.overflow = 'auto';
    return () => {
      document.documentElement.style.overflow = prev[0];
      document.body.style.overflow = prev[1];
      if (root) root.style.overflow = prev[2];
    };
  }, []);
}
