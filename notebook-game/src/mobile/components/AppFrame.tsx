import { Layers, X } from 'lucide-react';
import { MOBILE_APPS, type MobileAppId } from '../data/apps';

interface AppFrameProps {
  app: MobileAppId;
  children: React.ReactNode;
  onClose: () => void;
  onSwitcher: () => void;
}

/** Moldura de app em tela cheia com barra de título e botão de fechar. */
export function AppFrame({ app, children, onClose, onSwitcher }: AppFrameProps) {
  const meta = MOBILE_APPS[app];
  const Icon = meta.icon;
  return (
    <div className="m-app-frame">
      <div className="m-app-bar">
        <button type="button" className="m-app-back" onClick={onClose} aria-label="Voltar">
          <X size={16} />
        </button>
        <span className="m-app-bar-title">
          <Icon size={14} />
          {meta.title}
        </span>
        <button type="button" className="m-app-switch" onClick={onSwitcher} aria-label="Alternar apps">
          <Layers size={16} />
        </button>
      </div>
      <div className="m-app-body">{children}</div>
    </div>
  );
}