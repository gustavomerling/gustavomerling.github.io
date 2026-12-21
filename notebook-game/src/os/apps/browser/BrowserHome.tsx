import { ArrowUpRight, Clock, Search } from 'lucide-react';
import { BrandLockup } from '../../../brands/BrandLockup';
import { BrandLogo } from '../../../brands/BrandLogo';
import { getBrandInfo } from '../../../brands/brandLookup';
import { BROWSER_FAVORITES, SITE_BY_ID } from '../../data/sites';

interface BrowserHomeProps {
  query: string;
  history: { time: string; title: string; siteId: string }[];
  onQueryChange: (value: string) => void;
  onSearch: (value: string) => void;
  onVisit: (siteId: string) => void;
}

// Upgraded Legacy Browser new-tab screen powered by Search Party and fictional brands from /brands.
export function BrowserHome({ query, history, onQueryChange, onSearch, onVisit }: BrowserHomeProps) {
  const seek = getBrandInfo('search');
  const recent = history.slice(0, 3);

  return (
    <div className="browser-home">
      <div className="browser-hero">
        <div className="browser-hero-brand">
          <BrandLogo brandId="search" size={30} palette={seek?.palette} />
          <div className="browser-hero-lockup">
            {seek && (
              <BrandLockup
                brandId="search"
                name={seek.name}
                language={seek.monopolyId}
                palette={seek.palette}
              />
            )}
          </div>
        </div>
        <span className="browser-hero-tag">by Legacy · Legacy Browser browser</span>
      </div>

      <form
        className="browser-search-form"
        onSubmit={(e) => {
          e.preventDefault();
          onSearch(query);
        }}
      >
        <Search size={13} className="browser-search-icon" />
        <input
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder="Search or type a domain (e.g. estatebank.estate)"
          aria-label="Search"
        />
        <button type="submit" className="browser-search-submit">
          Search
        </button>
      </form>

      <div className="browser-section-head">
        <span>Quick access</span>
        <small>{BROWSER_FAVORITES.length} sites</small>
      </div>
      <div className="browser-tiles">
        {BROWSER_FAVORITES.map((id) => {
          const s = SITE_BY_ID[id];
          if (!s) return null;
          const brand = getBrandInfo(s.brandId);
          return (
            <button key={id} type="button" className="browser-tile" onClick={() => onVisit(id)}>
              <BrandLogo brandId={s.brandId} size={24} palette={brand?.palette} />
              <span className="tile-name">{s.name}</span>
            </button>
          );
        })}
      </div>

      {recent.length > 0 && (
        <div className="browser-recent">
          <span className="browser-recent-label">
            <Clock size={11} />
            Recent
          </span>
          <div className="browser-recent-list">
            {recent.map((item, i) => {
              const s = SITE_BY_ID[item.siteId];
              if (!s) return null;
              const brand = getBrandInfo(s.brandId);
              return (
                <button key={i} type="button" className="browser-recent-chip" onClick={() => onVisit(item.siteId)}>
                  <BrandLogo brandId={s.brandId} size={13} palette={brand?.palette} />
                  <span>{s.name}</span>
                  <ArrowUpRight size={10} />
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
