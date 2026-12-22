import type { PointerEvent as ReactPointerEvent } from 'react';
import { useGame } from '../../game/store';
import type { OsWindow } from '../../game/slices/os';
import { AppIcon } from '../AppIcon';
import { APP_META } from '../appMeta';
import { OS } from '../layout';
import { AppView } from '../apps/AppView';
import { WindowControls } from './WindowControls';
import { trackPointer } from './trackPointer';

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

  const startDrag = (e: ReactPointerEvent<HTMLElement>) => {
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
      <header
        className="os-titlebar"
        onPointerDown={startDrag}
        onDoubleClick={(e) => !(e.target as Element).closest('.os-window-controls') && toggleMaximize(win.id)}
      >
        <span className="os-title-icon">
          <AppIcon app={win.app} size={16} />
        </span>
        <span className="os-title">{meta.title}</span>
        <WindowControls
          maximized={win.maximized}
          onMinimize={() => minimizeWindow(win.id)}
          onMaximize={() => toggleMaximize(win.id)}
          onClose={() => closeWindow(win.id)}
        />
      </header>
      <div className="os-window-body">
        <AppView app={win.app} fileId={win.fileId} />
      </div>
      {!win.maximized && <div className="os-resize" onPointerDown={startResize} aria-hidden />}
    </section>
  );
}
