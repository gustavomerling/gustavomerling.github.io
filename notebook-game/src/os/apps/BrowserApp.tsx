import { ChevronLeft, ChevronRight, Clock, Home, Lock, RotateCw, Star } from 'lucide-react';
import { BrandLogo } from '../../brands/BrandLogo';
import { getBrandInfo } from '../../brands/brandLookup';
import { BrowserBody } from '../../browser/BrowserBody';
import { useBrowser } from '../../browser/useBrowser';
import { useGame } from '../../game/store';
import { DEMO_SENDER } from '../profile';
import { BROWSER_FAVORITES, SITE_BY_ID } from '../data/sites';

// Legacy Browser on the desktop: window chrome around the shared browser body.
export function BrowserApp() {
  const profile = useGame((s) => s.osProfile);
  const sender = useGame((s) => s.currentStory?.sender) ?? DEMO_SENDER;
  const online = useGame((s) => s.osTray.wifi);
  const b = useBrowser();
  const { current, index, stack } = b;
  const glide = getBrandInfo('browser');
  const site = current.siteId ? SITE_BY_ID[current.siteId] : null;

  return (
    <div className="app-browser">
      <div className="app-browser-toolbar">
        <div className="browser-nav-btns">
          <button type="button" className="icon-btn" onClick={b.goBack} disabled={index <= 0 && !b.openAppId} title="Back" aria-label="Back">
            <ChevronLeft size={13} />
          </button>
          <button type="button" className="icon-btn" onClick={b.goForward} disabled={index >= stack.length - 1} title="Forward" aria-label="Forward">
            <ChevronRight size={13} />
          </button>
          <button type="button" className="icon-btn" onClick={() => b.syncInputs(current)} title="Reload" aria-label="Reload">
            <RotateCw size={11} />
          </button>
          <button type="button" className="icon-btn" onClick={b.goHome} title="Home" aria-label="Home">
            <Home size={12} />
          </button>
        </div>

        <form
          className="app-browser-address"
          onSubmit={(e) => {
            e.preventDefault();
            b.submitAddress(b.address);
          }}
        >
          <span className="browser-address-icon" aria-hidden>
            {current.mode === 'site' ? <Lock size={10} /> : <BrandLogo brandId="browser" size={12} palette={glide?.palette} bare />}
          </span>
          <input
            value={b.address}
            onChange={(e) => b.setAddress(e.target.value)}
            placeholder="Search or enter a domain"
            aria-label="Address"
          />
        </form>

        <span className="browser-profile-pill">{profile === 'work' ? 'Work' : sender}</span>
      </div>

      <div className="app-browser-bookmarks">
        {BROWSER_FAVORITES.map((id) => {
          const s = SITE_BY_ID[id];
          if (!s) return null;
          return (
            <button key={id} type="button" className={current.mode === 'site' && current.siteId === id ? 'active' : ''} onClick={() => b.visit(id)}>
              <BrandLogo brandId={s.brandId} size={12} palette={getBrandInfo(s.brandId)?.palette} />
              <span>{s.name}</span>
            </button>
          );
        })}
      </div>

      <BrowserBody b={b} mobile={false} offline={!online} />

      <div className="browser-statusbar">
        <button type="button" className={current.mode === 'favorites' ? 'active' : ''} onClick={b.goFavorites}>
          <Star size={10} />
          Favorites
        </button>
        <button type="button" className={current.mode === 'history' ? 'active' : ''} onClick={b.goHistory}>
          <Clock size={10} />
          History
        </button>
        <span className="browser-statusbar-brand">{online ? `Legacy Browser · ${site ? site.domain : 'New tab'}` : 'Offline'}</span>
      </div>
    </div>
  );
}
