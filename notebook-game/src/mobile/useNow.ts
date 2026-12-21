import { useEffect, useState } from 'react';

// Phone clock text, refreshed every 10 seconds.
export function useNow() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 10000);
    return () => window.clearInterval(id);
  }, []);
  return {
    time: now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    date: now.toLocaleDateString('en-US', { weekday: 'long', day: 'numeric', month: 'long' }),
  };
}
