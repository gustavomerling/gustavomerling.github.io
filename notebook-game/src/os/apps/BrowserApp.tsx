import { useMemo, useState } from 'react';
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
import { brandSiteSubjectById, buildGenericSite, monopolySiteSubjectById } from '../../brands/sites/genericSite';
import { buildMonopolySite } from '../../brands/sites/monopolySite';
import { entryForApp, entryForBrand, type MonopolyAppEntry } from '../../brands/sites/apps/monopolyApps';
import { GenericSiteView } from '../../brands/sites/GenericSiteView';
import { WebAppView } from '../../brands/sites/apps/WebAppView';
import type { SiteSubject } from '../../brands/sites/siteTypes';
import type { MonopolyId } from '../../brands/languages';
import '../../brands/sites/generic-site.css';

type Mode = 'home' | 'site' | 'search' | 'favorites' | 'history';

interface NavEntry {
  mode: Mode;
  siteId: string | null;
  query: string;
}

const HOME_ENTRY: NavEntry = { mode: 'home', siteId: null, query: '' };

// Fictional browser (Legacy Browser, by Legacy) in the operating system.
export function BrowserApp() {
  const profile = useGame((s) => s.osProfile);
  const [stack, setStack] = useState<NavEntry[]>([HOME_ENTRY]);
  const [index, setIndex] = useState(0);
  const [address, setAddress] = useState('');
  const [queryInput, setQueryInput] = useState('');
  const [history, setHistory] = useState<{ time: string; title: string; siteId: string }[]>(() => [
    ...BROWSER_HISTORY_SEED,
  ]);

  // Rich brand site/app state (from /brands).
  const [activeSubject, setActiveSubject] = useState<SiteSubject | null>(null);
  const [openAppId, setOpenAppId] = useState<string | null>(null);
  const [startInGame, setStartInGame] = useState(false);
  const [postRequest, setPostRequest] = useState<{ appId: string; itemId: string; nonce: number } | null>(null);
  const [sessions, setSessions] = useState<Partial<Record<MonopolyId, string>>>({});

  const current = stack[index] ?? HOME_ENTRY;
  const glide = getBrandInfo('browser');

  const spec = useMemo(() => {
    if (!activeSubject) return null;
    return activeSubject.kind === 'monopoly' ? buildMonopolySite(activeSubject) : buildGenericSite(activeSubject);
  }, [activeSubject]);

  const hasAppEntry = activeSubject?.kind === 'brand' ? entryForBrand(activeSubject.id) : undefined;

  const syncInputs = (entry: NavEntry) => {
    if (entry.mode === 'site' && entry.siteId) {
      setAddress(SITE_BY_ID[entry.siteId]?.domain ?? '');
    } else if (entry.mode === 'search') {
      setAddress(entry.query);
      setQueryInput(entry.query);
    } else if (entry.mode === 'favorites') {
      setAddress('legacy://favorites');
    } else if (entry.mode === 'history') {
      setAddress('legacy://history');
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
    const entry = stack[next];
    if (entry.mode === 'site' && entry.siteId) {
      const s = SITE_BY_ID[entry.siteId];
      setActiveSubject(s ? brandSiteSubjectById(s.brandId) : null);
    } else {
      setActiveSubject(null);
    }
    setOpenAppId(null);
  };

  const goForward = () => {
    if (index >= stack.length - 1) return;
    const next = index + 1;
    setIndex(next);
    syncInputs(stack[next]);
    const entry = stack[next];
    if (entry.mode === 'site' && entry.siteId) {
      const s = SITE_BY_ID[entry.siteId];
      setActiveSubject(s ? brandSiteSubjectById(s.brandId) : null);
    } else {
      setActiveSubject(null);
    }
    setOpenAppId(null);
  };

  const visit = (id: string) => {
    const site = SITE_BY_ID[id];
    if (!site) return;
    const now = new Date();
    const time = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    setHistory((h) => [{ time, title: site.name, siteId: id }, ...h.slice(0, 24)]);
    setActiveSubject(brandSiteSubjectById(site.brandId));
    setOpenAppId(null);
    setStartInGame(false);
    pushEntry({ mode: 'site', siteId: id, query: '' });
  };

  const goHome = () => {
    setActiveSubject(null);
    setOpenAppId(null);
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
    setActiveSubject(null);
    setOpenAppId(null);
  };

  const submitAddress = (value: string) => {
    const v = value.trim();
    if (!v) return goHome();
    if (v === 'legacy://favorites') {
      setActiveSubject(null); setOpenAppId(null); return pushEntry({ mode: 'favorites', siteId: null, query: '' });
    }
    if (v === 'legacy://history') {
      setActiveSubject(null); setOpenAppId(null); return pushEntry({ mode: 'history', siteId: null, query: '' });
    }
    const found = siteByAddress(v);
    if (found) return visit(found.id);
    pushEntry({ mode: 'search', siteId: null, query: v });
    setActiveSubject(null);
    setOpenAppId(null);
  };

  const openApp = (appId: string) => {
    setOpenAppId(appId);
    setStartInGame(false);
  };

  const openBrand = (brandId: string) => {
    const next = brandSiteSubjectById(brandId);
    if (next) {
      setActiveSubject(next);
      setOpenAppId(null);
      // sync address/siteId if known
      const site = Object.values(SITE_BY_ID).find((s) => s.brandId === brandId);
      if (site) {
        setAddress(site.domain);
      } else {
        setAddress(next.domain);
      }
    }
  };

  const openAppEntry = (entry: MonopolyAppEntry) => {
    const next = brandSiteSubjectById(entry.brandId);
    if (next) {
      setActiveSubject(next);
      setOpenAppId(entry.appId);
      const site = Object.values(SITE_BY_ID).find((s) => s.brandId === entry.brandId);
      setAddress(site?.domain ?? next.domain);
    }
  };

  const signIn = (email: string) => {
    if (!activeSubject) return;
    setSessions((prev) => ({ ...prev, [activeSubject.monopolyId]: email }));
  };

  const signOut = () => {
    if (!activeSubject) return;
    setSessions((prev) => {
      const next = { ...prev };
      delete next[activeSubject.monopolyId];
      return next;
    });
  };

  const openSeekTarget = (appId: string, itemId?: string) => {
    if (itemId) setPostRequest({ appId, itemId, nonce: Date.now() });
    setStartInGame(false);
    const entry = entryForApp(appId);
    const next = entry ? brandSiteSubjectById(entry.brandId) : undefined;
    if (next) {
      setActiveSubject(next);
      setOpenAppId(appId);
      const site = Object.values(SITE_BY_ID).find((s) => s.brandId === entry?.brandId);
      setAddress(site?.domain ?? next.domain);
    } else {
      setOpenAppId(appId);
    }
  };

  const openMonopolySite = () => {
    if (!activeSubject) return;
    const next = monopolySiteSubjectById(activeSubject.monopolyId);
    if (next) {
      setActiveSubject(next);
      setOpenAppId(null);
      setAddress(next.domain);
    }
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
            placeholder="Search or enter a domain"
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

        {current.mode === 'site' && activeSubject && spec && (
          openAppId ? (
            <WebAppView
              appId={openAppId}
              subject={activeSubject}
              mobile={false}
              sessionAccount={sessions[activeSubject.monopolyId] ?? null}
              startInGame={startInGame}
              onSignIn={signIn}
              onSignOut={signOut}
              onOpenSite={() => setOpenAppId(null)}
              onOpenBrand={openBrand}
              onOpenSeekTarget={openSeekTarget}
              postRequest={postRequest}
              onOpenMonopolySite={openMonopolySite}
              onOpenAppEntry={openAppEntry}
            />
          ) : (
            <GenericSiteView
              key={`${activeSubject.kind}:${activeSubject.id}`}
              spec={spec}
              onNavigateSubject={(subject) => {
                setActiveSubject(subject);
                setOpenAppId(null);
                const s = Object.values(SITE_BY_ID).find((x) => x.brandId === subject.id);
                setAddress(s?.domain ?? subject.domain);
              }}
              onOpenApp={hasAppEntry ? openApp : undefined}
              onOpenAppEntry={openAppEntry}
            />
          )
        )}

        {current.mode === 'site' && (!activeSubject || !spec) && site && (
          <div className="browser-search-results">
            <p className="app-empty">Site not available.</p>
          </div>
        )}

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
          onClick={() => { setActiveSubject(null); setOpenAppId(null); pushEntry({ mode: 'favorites', siteId: null, query: '' }); }}
        >
          <Star size={10} />
          Favorites
        </button>
        <button
          type="button"
          className={current.mode === 'history' ? 'active' : ''}
          onClick={() => { setActiveSubject(null); setOpenAppId(null); pushEntry({ mode: 'history', siteId: null, query: '' }); }}
        >
          <Clock size={10} />
          History
        </button>
        <span className="browser-statusbar-brand">
          Legacy Browser �� {site ? site.domain : 'New tab'}
        </span>
      </div>
    </div>
  );
}
