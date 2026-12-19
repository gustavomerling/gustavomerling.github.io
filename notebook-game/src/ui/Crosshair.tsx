import { useGame } from '../game/store';

export function Crosshair() {
  const active = useGame((s) => !!s.prompt);
  return <div className={active ? 'crosshair active' : 'crosshair'} />;
}
