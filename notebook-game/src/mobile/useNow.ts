import { useEffect, useState } from 'react';
import { useDevice } from '../device/DeviceContext';
import { formatClock } from '../game/routine';
import { useGame } from '../game/store';

// Phone clock text: the game clock on the player's phone, real time (every 10 seconds) on the preview route.
export function useNow() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 10000);
    return () => window.clearInterval(id);
  }, []);
  const inGame = useDevice() !== null;
  const day = useGame((s) => s.day);
  const minutes = useGame((s) => s.minutes);
  if (inGame) return { time: formatClock(minutes), date: `Day ${day}` };
  return {
    time: now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    date: now.toLocaleDateString('en-US', { weekday: 'long', day: 'numeric', month: 'long' }),
  };
}
