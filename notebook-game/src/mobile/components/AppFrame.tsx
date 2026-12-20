import { useRef, useState } from 'react';
import { ChevronLeft, Layers } from 'lucide-react';
import { MOBILE_APPS, type MobileAppId } from '../data/apps';
import { MobileAppIcon } from './MobileAppIcon';

interface AppFrameProps {
  app: MobileAppId;
  children: React.ReactNode;
  onClose: () => void;
  onSwitcher: () => void;
}

// Full-screen app frame with unified squircle header icon and left-edge swipe-right back gesture.
export function AppFrame({ app, children, onClose, onSwitcher }: AppFrameProps) {
  const meta = MOBILE_APPS[app];
  const edgeStart = useRef<number | null>(null);
  const [dragX, setDragX] = useState(0);

  const onEdgeDown = (e: React.PointerEvent<HTMLDivElement>) => {
    edgeStart.current = e.clientX;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onEdgeMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (edgeStart.current === null) return;
    setDragX(Math.max(0, e.clientX - edgeStart.current));
  };

  const onEdgeUp = () => {
    if (edgeStart.current === null) return;
    const close = dragX > 70;
    edgeStart.current = null;
    setDragX(0);
    if (close) onClose();
  };

  return (
    <div
      className={`m-app-frame ${dragX > 0 ? 'is-swiping' : ''}`}
      style={dragX > 0 ? { transform: `translateX(${dragX}px)` } : undefined}
    >
      <div
        className="m-edge-back"
        onPointerDown={onEdgeDown}
        onPointerMove={onEdgeMove}
        onPointerUp={onEdgeUp}
        onPointerCancel={onEdgeUp}
        aria-hidden
      />
      <div className="m-app-bar">
        <button type="button" className="m-app-back" onClick={onClose} aria-label="Home">
          <ChevronLeft size={18} />
        </button>
        <span className="m-app-bar-title">
          <MobileAppIcon app={app} size={22} />
          {meta.title}
        </span>
        <button type="button" className="m-app-switch" onClick={onSwitcher} aria-label="Switch apps">
          <Layers size={15} />
        </button>
      </div>
      <div className="m-app-body">{children}</div>
    </div>
  );
}
