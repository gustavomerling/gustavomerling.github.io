import { useEffect } from 'react';
import { lockPointer, unlockPointer } from '../../game/pointerLock';
import { useGame } from '../../game/store';
import { isTyping } from '../../interaction/typing';

// Tab opens the case board and goes back to the game. Esc also opens it: the browser frees the mouse by itself.
export function usePauseKeys() {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.code !== 'Tab') return;
      const s = useGame.getState();
      if (!s.playing || s.menuScreen || s.fade || s.consoleOpen || isTyping()) return;
      e.preventDefault();
      if (e.repeat) return;
      if (s.locked) unlockPointer();
      else lockPointer();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);
}
