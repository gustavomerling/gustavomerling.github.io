import { useState } from 'react';
import { ChevronLeft, ChevronRight, Clock, Home, Lock, RotateCw, Star } from 'lucide-react';
import { BrandLogo } from '../../brands/BrandLogo';
import { getBrandInfo } from '../../brands/brandLookup';
import { useGame } from '../../game/store';
import {
  BROWSER_FAVORITES,
  BROWSER_HISTORY_SEED,
  SITE_BY_ID,
  searchSites,
  siteByAddress,
} from '../data/sites';
import { BrowserHome } from './browser/BrowserHome';
import { BrowserSiteView } from './browser/BrowserSiteView';

type Mode = 'home' | 'site' | 'search' | 'favorites' | 'history';

interface NavEntry {
  mode: Mode;
  siteId: string | null;
  query: string;
}

const HOME_ENTRY: NavEntry = { mode: 'home', siteId: null, query: '' };

// Fictional browser (Glide, by Oblivion) in the operating system.
export function BrowserApp() {
  const profile = useGame((s) => s.osProfile);
  const [stack, setStack] = useState<NavEntry[]>([HOME_ENTRY]);
  const [index, setIndex] = useState(0);
  const [address, setAddress] = useState('');
  const [queryInput, setQueryInput] = useState('');
  const [history, setHistory] = useState<{ time: string; title: string; siteId: string }[]>(() => [
    ...BROWSER_HISTORY_SEED,
  ]);

  const current = stack[index] ?? HOME_ENTRY;
  const glide = getBrandInfo('browser');

  const syncInputs = (entry: NavEntry) => {
    if (entry.mode === 'site' && entry.siteId) {
      setAddress(SITE_BY_ID[entry.siteId]?.domain ?? '');
    } else if (entry.mode === 'search') {
      setAddress(entry.query);
      setQueryInput(entry.query);
    } else if (entry.mode === 'favorites') {
      setAddress('glide://favorites');
    } else if (entry.mode === 'history') {
      setAddress('glide://history');
    } else {
      setAddress('');
      setQueryInput('');
    }
  };

  const pushEntry = (entry: NavEntry) => {
    const next = [...stack.slice(0, index + 1), entry];
    setStack(next);
    setIndex(next.length - 1);
    syncInputs(entry);
  };

  const goBack = () => {
    if (index <= 0) return;
    const next = index - 1;
    setIndex(next);
    syncInputs(stack[next]);
  };

  const goForward = () => {
    if (index >= stack.length - 1) return;
    const next = index + 1;
    setIndex(next);
    syncInputs(stack[next]);
  };

  const visit = (id: string) => {
    const site = SITE_BY_ID[id];
    if (!site) return;
    const now = new Date();
    const time = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    setHistory((h) => [{ time, title: site.name, siteId: id }, ...h.slice(0, 24)]);
    pushEntry({ mode: 'site', siteId: id, query: '' });
  };

  const goHome = () => {
    pushEntry(HOME_ENTRY);
  };

  const doSearch = (value: string) => {
    const v = value.trim();
    if (!v) return;
    const exact = siteByAddress(v);
    if (exact) {
      visit(exact.id);
      return;
    }
    pushEntry({ mode: 'search', siteId: null, query: v });
  };

  const submitAddress = (value: string) => {
    const v = value.trim();
    if (!v) return goHome();
    if (v === 'glide://favorites') return pushEntry({ mode: 'favorites', siteId: null, query: '' });
    if (v === 'glide://history') return pushEntry({ mode: 'history', siteId: null, query: '' });
    const found = siteByAddress(v);
    if (found) return visit(found.id);
    pushEntry({ mode: 'search', siteId: null, query: v });
  };

  const site = current.siteId ? SITE_BY_ID[current.siteId] : null;
  const searchResults = current.query ? searchSites(current.query) : [];

  return (
    <div className="app-browser">
      <div className="app-browser-toolbar">
        <div className="browser-nav-btns">
          <button type="button" className="icon-btn" onClick={goBack} disabled={index <= 0} title="Back" aria-label="Back">
            <ChevronLeft size={13} />
          </button>
          <button
            type="button"
            className="icon-btn"
            onClick={goForward}
            disabled={index >= stack.length - 1}
            title="Forward"
            aria-label="Forward"
          >
            <ChevronRight size={13} />
          </button>
          <button type="button" className="icon-btn" onClick={() => syncInputs(current)} title="Reload" aria-label="Reload">
            <RotateCw size={11} />
          </button>
          <button type="button" className="icon-btn" onClick={goHome} title="Home" aria-label="Home">
            <Home size={12} />
          </button>
        </div>

        <form
          className="app-browser-address"
          onSubmit={(e) => {
            e.preventDefault();
            submitAddress(address);
          }}
        >
          <span className="browser-address-icon" aria-hidden>
            {current.mode === 'site' ? (
              <Lock size={10} />
            ) : (
              <BrandLogo brandId="browser" size={12} palette={glide?.palette} bare />
            )}
          </span>
          <input
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="Seek or enter a domain"
            aria-label="Address"
          />
        </form>

        <span className="browser-profile-pill">{profile === 'work' ? 'Work' : 'Marina'}</span>
      </div>

      <div className="app-browser-bookmarks">
        {BROWSER_FAVORITES.map((id) => {
          const s = SITE_BY_ID[id];
          if (!s) return null;
          const brand = getBrandInfo(s.brandId);
          return (
            <button
              key={id}
              type="button"
              className={current.mode === 'site' && current.siteId === id ? 'active' : ''}
              onClick={() => visit(id)}
            >
              <BrandLogo brandId={s.brandId} size={12} palette={brand?.palette} />
              <span>{s.name}</span>
            </button>
          );
        })}
      </div>

      <div className="app-browser-body">
        {current.mode === 'home' && (
          <BrowserHome
            query={queryInput}
            history={history}
            onQueryChange={setQueryInput}
            onSearch={doSearch}
            onVisit={visit}
          />
        )}

        {current.mode === 'search' && (
          <div className="browser-search-results">
            <p className="browser-sub">
              Results for <strong>{current.query}</strong> ({searchResults.length})
            </p>
            {searchResults.length === 0 && <p className="app-empty">No sites found.</p>}
            {searchResults.map((s) => {
              const brand = getBrandInfo(s.brandId);
              return (
                <button key={s.id} type="button" className="browser-result" onClick={() => visit(s.id)}>
                  <BrandLogo brandId={s.brandId} size={22} palette={brand?.palette} />
                  <div>
                    <strong>{s.name}</strong>
                    <small>{s.domain}</small>
                    <p>{s.summary}</p>
                  </div>
                </button>
              );
            })}
          </div>
        )}

        {current.mode === 'site' && site && <BrowserSiteView site={site} onVisit={visit} />}

        {current.mode === 'favorites' && (
          <div className="browser-favorites">
            <p className="browser-sub">Bookmarked sites</p>
            {BROWSER_FAVORITES.map((id) => {
              const s = SITE_BY_ID[id];
              if (!s) return null;
              const brand = getBrandInfo(s.brandId);
              return (
                <button key={id} type="button" className="browser-result" onClick={() => visit(id)}>
                  <BrandLogo brandId={s.brandId} size={22} palette={brand?.palette} />
                  <div>
                    <strong>{s.name}</strong>
                    <small>{s.domain}</small>
                    <p>{s.summary}</p>
                  </div>
                </button>
              );
            })}
          </div>
        )}

        {current.mode === 'history' && (
          <div className="browser-history">
            <p className="browser-sub">Recent browsing history</p>
            {history.length === 0 && <p className="app-empty">No history.</p>}
            {history.map((h, i) => {
              const s = SITE_BY_ID[h.siteId];
              const brand = s ? getBrandInfo(s.brandId) : undefined;
              return (
                <button key={i} type="button" className="history-row" onClick={() => visit(h.siteId)}>
                  <span className="history-time">{h.time}</span>
                  {s && <BrandLogo brandId={s.brandId} size={14} palette={brand?.palette} />}
                  <span className="history-title">{h.title}</span>
                  <small>{s?.domain ?? h.siteId}</small>
                </button>
              );
            })}
          </div>
        )}
      </div>

      <div className="browser-statusbar">
        <button type="button" className={current.mode === 'home' ? 'active' : ''} onClick={goHome}>
          <Home size={10} />
          Home
        </button>
        <button
          type="button"
          className={current.mode === 'favorites' ? 'active' : ''}
          onClick={() => pushEntry({ mode: 'favorites', siteId: null, query: '' })}
        >
          <Star size={10} />
          Favorites
        </button>
        <button
          type="button"
          className={current.mode === 'history' ? 'active' : ''}
          onClick={() => pushEntry({ mode: 'history', siteId: null, query: '' })}
        >
          <Clock size={10} />
          History
        </button>
        <span className="browser-statusbar-brand">
          Glide · {site ? site.domain : 'New tab'}
        </span>
      </div>
    </div>
  );
}
