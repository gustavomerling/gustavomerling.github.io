import type { PointerEvent as ReactPointerEvent } from 'react';
import { Copy, Minus, Square, X } from 'lucide-react';
import { useGame } from '../game/store';
import type { OsWindow } from '../game/slices/os';
import { AppIcon } from './AppIcon';
import { APP_META } from './appMeta';
import { OS } from './layout';
import { AppView } from './apps/AppView';

// Follows the pointer in OS pixels (the screen may be scaled) until it is released.
function trackPointer(e: ReactPointerEvent<HTMLElement>, onDelta: (dx: number, dy: number) => void) {
  const rect = e.currentTarget.closest('.os-screen')?.getBoundingClientRect();
  const scale = rect && rect.width > 0 ? rect.width / OS.w : 1;
  const startX = e.clientX;
  const startY = e.clientY;
  const onMove = (ev: PointerEvent) => onDelta((ev.clientX - startX) / scale, (ev.clientY - startY) / scale);
  const onUp = () => {
    window.removeEventListener('pointermove', onMove);
    window.removeEventListener('pointerup', onUp);
  };
  window.addEventListener('pointermove', onMove);
  window.addEventListener('pointerup', onUp);
}

// Window: drag by the title bar, resize by the corner, minimize, maximize/restore and close.
export function WindowFrame({ win }: { win: OsWindow }) {
  const active = useGame((s) => s.osActive === win.id);
  const focusWindow = useGame((s) => s.focusWindow);
  const closeWindow = useGame((s) => s.closeWindow);
  const minimizeWindow = useGame((s) => s.minimizeWindow);
  const toggleMaximize = useGame((s) => s.toggleMaximize);
  const moveWindow = useGame((s) => s.moveWindow);
  const resizeWindow = useGame((s) => s.resizeWindow);
  const meta = APP_META[win.app];

  const startDrag = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    focusWindow(win.id);
    if (win.maximized) return;
    const { x, y } = win;
    trackPointer(e, (dx, dy) => moveWindow(win.id, x + dx, y + dy));
  };

  const startResize = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    e.stopPropagation();
    focusWindow(win.id);
    const { w, h } = win;
    trackPointer(e, (dx, dy) => resizeWindow(win.id, w + dx, h + dy));
  };

  const geometry = win.maximized
    ? { left: 0, top: 0, width: OS.w, height: OS.h - OS.taskbar }
    : { left: win.x, top: win.y, width: win.w, height: win.h };

  return (
    <section
      className={`os-window ${active ? 'active' : ''} ${win.maximized ? 'maximized' : ''}`}
      style={{ ...geometry, zIndex: win.z }}
      onPointerDown={() => !active && focusWindow(win.id)}
      aria-label={meta.title}
    >
      <div
        className="os-titlebar"
        onPointerDown={startDrag}
        onDoubleClick={(e) => !(e.target as Element).closest('.os-window-actions') && toggleMaximize(win.id)}
      >
        <AppIcon app={win.app} size={15} />
        <span className="os-title">{meta.title}</span>
        <div className="os-window-actions" onPointerDown={(e) => e.stopPropagation()}>
          <button type="button" onClick={() => minimizeWindow(win.id)} title="Minimize" aria-label="Minimize">
            <Minus size={12} />
          </button>
          <button
            type="button"
            onClick={() => toggleMaximize(win.id)}
            title={win.maximized ? 'Restore' : 'Maximize'}
            aria-label={win.maximized ? 'Restore' : 'Maximize'}
          >
            {win.maximized ? <Copy size={10} /> : <Square size={10} />}
          </button>
          <button type="button" className="close" onClick={() => closeWindow(win.id)} title="Close" aria-label="Close">
            <X size={12} />
          </button>
        </div>
      </div>
      <div className="os-window-body">
        <AppView app={win.app} fileId={win.fileId} />
      </div>
      {!win.maximized && <div className="os-resize" onPointerDown={startResize} aria-hidden />}
    </section>
  );
}
