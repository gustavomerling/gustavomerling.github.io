import { useGame } from '../game/store';
import { WindowFrame } from './WindowFrame';

/** Todas as janelas abertas (as minimizadas ficam fora da tela, mas vivas na barra de tarefas). */
export function WindowLayer() {
  const windows = useGame((s) => s.osWindows);
  return (
    <>
      {windows
        .filter((w) => !w.minimized)
        .map((w) => (
          <WindowFrame key={w.id} win={w} />
        ))}
    </>
  );
}
