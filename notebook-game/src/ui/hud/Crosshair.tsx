import { useGame } from '../../game/store';

export function Crosshair() {
  const active = useGame((s) => !!s.prompt);
  const hidden = useGame((s) => !!s.seat || !!s.modal); // the screen cursor aims
  if (hidden) return null;
  return <div className={active ? 'crosshair is-active' : 'crosshair'} />;
}
