import { Fragment } from 'react';
import { Clock, Search } from 'lucide-react';
import { BrandLockup } from '../brands/BrandLockup';
import { BrandLogo } from '../brands/BrandLogo';
import { getBrandInfo } from '../brands/brandLookup';
import { GenericSiteView } from '../brands/sites/GenericSiteView';
import { WebAppView } from '../brands/sites/apps/WebAppView';
import { BROWSER_FAVORITES, SITE_BY_ID } from '../os/data/sites';
import { ClueGate } from '../device/ClueGate';
import { BrowserDirectory } from './BrowserDirectory';
import { SiteMark, SiteRow } from './SiteRow';
import type { BrowserApi } from './useBrowser';
import '../brands/sites/generic-site.css';
import './browser.css';

// Body of the Legacy Browser: new tab, results, favorites, history, brand site or web app.
// Same component on /os and /mobile; `mobile` only picks the frame the sites lay out for.
export function BrowserContent({ b, mobile }: { b: BrowserApi; mobile: boolean }) {
  const { current, activeSubject, spec } = b;
  const search = getBrandInfo('search');

  if (current.mode === 'site') {
    if (!activeSubject || !spec) return <p className="lb-empty">Site not available.</p>;
    return b.openAppId ? (
      <WebAppView
        appId={b.openAppId}
        subject={activeSubject}
        mobile={mobile}
        sessionAccount={b.sessions[activeSubject.monopolyId] ?? null}
        startInGame={b.startInGame}
        onSignIn={b.signIn}
        onSignOut={b.signOut}
        onOpenSite={() => b.setOpenAppId(null)}
        onOpenBrand={b.openBrand}
        onOpenSeekTarget={b.openSeekTarget}
        postRequest={b.postRequest}
        onOpenMonopolySite={b.openMonopolySite}
        onOpenAppEntry={b.openAppEntry}
      />
    ) : (
      <GenericSiteView
        key={`${activeSubject.kind}:${activeSubject.id}`}
        spec={spec}
        onNavigateSubject={b.navigateSubject}
        onOpenApp={b.hasAppEntry ? b.openApp : undefined}
        onOpenAppEntry={b.openAppEntry}
      />
    );
  }

  if (current.mode === 'search') {
    return (
      <div className="lb-pad lb-list">
        <p className="lb-sub">
          Results for <strong>{current.query}</strong> ({b.searchResults.length})
        </p>
        {b.searchResults.length === 0 && <p className="lb-empty">No sites found.</p>}
        {b.searchResults.map((s) => (
          <SiteRow key={s.id} site={s} onVisit={b.visit} />
        ))}
      </div>
    );
  }

  if (current.mode === 'favorites') {
    return (
      <div className="lb-pad lb-list">
        <p className="lb-sub">Bookmarked sites</p>
        {BROWSER_FAVORITES.map((id) => (SITE_BY_ID[id] ? <SiteRow key={id} site={SITE_BY_ID[id]} onVisit={b.visit} /> : null))}
      </div>
    );
  }

  if (current.mode === 'history') {
    return (
      <div className="lb-pad lb-list">
        <p className="lb-sub">Recent browsing history</p>
        {b.history.length === 0 && <p className="lb-empty">No history.</p>}
        {b.history.map((h, i) => {
          const s = SITE_BY_ID[h.siteId];
          const row = (
            <button type="button" className="lb-history-row" onClick={() => b.visit(h.siteId)}>
              <span className="lb-time">{h.time}</span>
              {s && <SiteMark site={s} size={16} />}
              <span className="lb-hname">{h.title}</span>
              <small>{s?.domain ?? h.siteId}</small>
            </button>
          );
          return <Fragment key={i}>{h.clue ? <ClueGate itemId={h.clue} bar={b.history[i + 1]?.clue !== h.clue}>{row}</ClueGate> : row}</Fragment>;
        })}
      </div>
    );
  }

  const recent = b.history.filter((h) => !h.clue).slice(0, 3);
  return (
    <div className="lb-pad lb-home">
      <div className="lb-hero">
        <BrandLogo brandId="search" size={32} palette={search?.palette} />
        <div className="lb-hero-lockup">
          {search && <BrandLockup brandId="search" name={search.name} language={search.monopolyId} palette={search.palette} />}
        </div>
        <span className="lb-hero-tag">by Legacy · Legacy Browser</span>
      </div>

      <form
        className="lb-search"
        onSubmit={(e) => {
          e.preventDefault();
          b.doSearch(b.queryInput);
        }}
      >
        <Search size={14} />
        <input
          value={b.queryInput}
          onChange={(e) => b.setQueryInput(e.target.value)}
          placeholder="Search or type a domain"
          aria-label="Search"
        />
        <button type="submit">Search</button>
      </form>

      {recent.length > 0 && (
        <div className="lb-recent">
          <span className="lb-recent-label">
            <Clock size={11} />
            Recent
          </span>
          {recent.map((item, i) => {
            const s = SITE_BY_ID[item.siteId];
            return s ? (
              <button key={i} type="button" className="lb-chip" onClick={() => b.visit(item.siteId)}>
                <SiteMark site={s} size={14} />
                <span>{s.name}</span>
              </button>
            ) : null;
          })}
        </div>
      )}

      <BrowserDirectory onVisit={b.visit} />
    </div>
  );
}
