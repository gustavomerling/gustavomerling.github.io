import { useGame } from '../game/store';

export function Crosshair() {
  const active = useGame((s) => !!s.prompt);
  const seated = useGame((s) => !!s.seat);
  if (seated) return null; // sentado, quem aponta é o cursor da tela
  return <div className={active ? 'crosshair active' : 'crosshair'} />;
}
