import { ChevronLeft, Layers } from 'lucide-react';
import { MOBILE_APPS, type MobileAppId } from '../data/apps';
import { MobileAppIcon } from './MobileAppIcon';

interface AppFrameProps {
  app: MobileAppId;
  children: React.ReactNode;
  onClose: () => void;
  onSwitcher: () => void;
}

// Full-screen app frame with unified squircle header icon.
export function AppFrame({ app, children, onClose, onSwitcher }: AppFrameProps) {
  const meta = MOBILE_APPS[app];
  return (
    <div className="m-app-frame">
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
