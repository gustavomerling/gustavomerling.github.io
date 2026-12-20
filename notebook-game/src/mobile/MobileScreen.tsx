import { useState } from 'react';
import { useGame } from '../game/store';
import { MOBILE_APPS, type MobileAppId } from './data/screens';
import { MobileHome } from './MobileHome';

/** Phone screen state. */
interface MobileScreenState {
  /** Open app (null = home screen). */
  openApp: MobileAppId | null;
  /** App the phone was showing (to go back). */
  previousApp: MobileAppId | null;
}

/** Phone screen that floats in front of the player. */
export function MobileScreen({ mobileView = false }: { mobileView?: boolean } = {}) {
  const modal = useGame((s) => s.modal);
  const [state, setState] = useState<MobileScreenState>({
    openApp: null,
    previousApp: null,
  });

  const toggleApp = (id: MobileAppId) => {
    setState((s) => ({
      previousApp: s.openApp ?? id,
      openApp: id,
    }));
  };

  const closeCurrent = () => {
    setState((s) => ({
      ...s,
      openApp: null,
    }));
  };

  if (!mobileView && modal !== 'phone') return null;

  const meta = MOBILE_APPS[state.openApp ?? 'home'];

  return (
    <div className="phone-modal">
      <div className="phone">
        <div className="phone-bar">
          <span>Phone</span>
          <span>{new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
        </div>
        <div className="phone-content">
          {state.openApp === null ? (
            <MobileHome onOpen={toggleApp} />
          ) : (
            <div className="phone-app">
              <div className="phone-title">{meta.title}</div>
              <p className="phone-desc">{meta.description}</p>
              <button
                type="button"
                className="phone-close"
                onClick={closeCurrent}
                title="Close"
              >
                ✕
              </button>
            </div>
          )}
        </div>
        <div className="phone-keys">
          <span>
            <kbd>C</kbd> Close
          </span>
        </div>
      </div>
    </div>
  );
}
