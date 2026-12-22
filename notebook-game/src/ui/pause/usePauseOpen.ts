import { useEffect, useState } from 'react';
import { useGame } from '../../game/store';
import { usePaused } from '../../game/usePaused';

// The mouse takes a moment to lock when the game starts: a pause this short never shows.
const DELAY = 200;

export function usePauseOpen() {
  const paused = usePaused();
  const busy = useGame((s) => s.consoleOpen || !!s.fade);
  const [open, setOpen] = useState(false);
  const wanted = paused && !busy;
  useEffect(() => {
    if (!wanted) return setOpen(false);
    const t = setTimeout(() => setOpen(true), DELAY);
    return () => clearTimeout(t);
  }, [wanted]);
  return open && wanted;
}
