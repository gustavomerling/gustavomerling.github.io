import { useGame } from '../game/store';

export function Crosshair() {
  const active = useGame((s) => !!s.prompt);
  const seated = useGame((s) => !!s.seat);
  if (seated) return null; // seated, the screen cursor aims
  return <div className={active ? 'crosshair active' : 'crosshair'} />;
}
