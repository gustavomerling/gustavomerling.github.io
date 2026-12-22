import { useEffect, useState } from 'react';
import { useGame } from '../game/store';
import { formatClock } from '../game/routine';

// Desktop clock: real time on /os, game time (and day) inside the 3D game.
export function useOsClock(realClock: boolean) {
  const day = useGame((s) => s.day);
  const minutes = useGame((s) => s.minutes);
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    if (!realClock) return;
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, [realClock]);
  if (!realClock) {
    return { time: formatClock(minutes), short: `Day ${day}`, long: `Day ${day}`, hour: Math.floor(minutes / 60) % 24 };
  }
  return {
    time: now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    short: now.toLocaleDateString('en-US', { weekday: 'short', day: 'numeric', month: 'short' }),
    long: now.toLocaleDateString('en-US', { weekday: 'long', day: 'numeric', month: 'long' }),
    hour: now.getHours(),
  };
}
