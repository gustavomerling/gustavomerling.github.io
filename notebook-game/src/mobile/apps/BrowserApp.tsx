import { ChevronLeft, Clock, Home, Lock, RotateCw, Star } from 'lucide-react';
import { BrowserBody } from '../../browser/BrowserBody';
import { useBrowser } from '../../browser/useBrowser';

/** Legacy Browser on mobile: the shared browser body with a bottom tab bar. */
export function BrowserApp() {
  const b = useBrowser();
  const { current } = b;

  return (
    <div className="mb-app">
      <div className="mb-toolbar">
        <button type="button" className="mb-icon-btn" onClick={b.goBack} aria-label="Back">
          <ChevronLeft size={16} />
        </button>
        <form
          className="mb-address"
          onSubmit={(e) => {
            e.preventDefault();
            b.submitAddress(b.address);
          }}
        >
          <Lock size={10} className="mb-lock" />
          <input value={b.address} onChange={(e) => b.setAddress(e.target.value)} placeholder="Search or type a domain" aria-label="Address" />
        </form>
        <button type="button" className="mb-icon-btn" onClick={() => b.syncInputs(current)} aria-label="Reload">
          <RotateCw size={14} />
        </button>
      </div>

      <BrowserBody b={b} mobile />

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
