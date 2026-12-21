import { useEffect } from 'react';
import { ChevronLeft, Clock, Home, Lock, RotateCw, Star } from 'lucide-react';
import { BrowserBody } from '../../browser/BrowserBody';
import { useBrowser } from '../../browser/useBrowser';
import { siteIdFor } from '../../os/data/sites';
import type { WebAppHost } from '../webAppHost';

/** Legacy Browser on mobile: the web route to every site; shares logins with the installed apps. */
export function BrowserApp({ host, offline }: { host: WebAppHost; offline: boolean }) {
  const b = useBrowser({ sessions: host.sessions, onSession: host.setSession });
  const { current } = b;
  const target = host.browserTarget;

  // An installed app linked out to a site: land on its institutional page.
  useEffect(() => {
    if (!target) return;
    const id = siteIdFor(target.kind, target.id);
    if (id) b.visitSite(id);
    // Only a new request (nonce) navigates.
  }, [target?.nonce]);

  const atRoot = b.index === 0 && current.mode === 'home' && !b.openAppId;

  return (
    <div className="mb-app">
      <div className="mb-toolbar">
        <button type="button" className="mb-icon-btn" onClick={b.goBack} disabled={atRoot} aria-label="Back">
          <ChevronLeft size={16} />
        </button>
        <form
          className="mb-address"
          onSubmit={(e) => {
            e.preventDefault();
            b.submitAddress(b.address);
          }}
        >
          {current.mode === 'site' && <Lock size={10} className="mb-lock" />}
          <input value={b.address} onChange={(e) => b.setAddress(e.target.value)} placeholder="Search or type a domain" aria-label="Address" />
        </form>
        <button type="button" className="mb-icon-btn" onClick={() => b.syncInputs(current)} aria-label="Reload">
          <RotateCw size={14} />
        </button>
      </div>

      <BrowserBody b={b} mobile offline={offline} />

      <div className="mb-bottom">
        <button type="button" className={current.mode === 'home' ? 'active' : ''} onClick={b.goHome}>
          <Home size={14} />
          <span>Home</span>
        </button>
        <button type="button" className={current.mode === 'favorites' ? 'active' : ''} onClick={b.goFavorites}>
          <Star size={14} />
          <span>Favorites</span>
        </button>
        <button type="button" className={current.mode === 'history' ? 'active' : ''} onClick={b.goHistory}>
          <Clock size={14} />
          <span>History</span>
        </button>
      </div>
    </div>
  );
}
