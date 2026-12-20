import { useMemo, useState } from 'react';
import { Search, TrendingUp } from 'lucide-react';
import { BrandLogo } from '../../../BrandLogo';
import { LogotypeView } from '../../../logotypes/LogotypeView';
import { paletteFor } from '../../../palettes';
import { SEEK_TRENDING, searchSeek, type SeekEntry } from './seekIndex';

interface SeekAppProps {
  /** Mobile frame: compact single-column layout. */
  mobile: boolean;
  /** Opens the found service's own site in the modal. */
  onOpenBrand: (brandId: string) => void;
  /** The "Learn more" text links back to the institutional site. */
  onOpenSite: () => void;
  palette: string[];
}

/** Seek web app: search home with live results over the fictional index. */
export function SeekApp({ mobile, onOpenBrand, onOpenSite, palette }: SeekAppProps) {
  const [query, setQuery] = useState('');
  const results = useMemo(() => searchSeek(query), [query]);

  const open = (entry: SeekEntry) => onOpenBrand(entry.brandId);

  return (
    <div className={`bs-seek${mobile ? ' bs-seek--mobile' : ''}`}>
      <div className="bs-seek-logo">
        <LogotypeView id="search" kind="brand" name="Seek" palette={palette} />
      </div>

      <form
        className="bs-seek-form"
        role="search"
        onSubmit={(e) => e.preventDefault()}
      >
        <Search size={18} aria-hidden className="bs-seek-icon" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search the network…"
          aria-label="Search the network"
          autoFocus
        />
      </form>

      {query.trim() === '' ? (
        <div className="bs-seek-trending">
          <span className="bs-seek-trending-label">
            <TrendingUp size={14} aria-hidden /> Trending now
          </span>
          <div className="bs-seek-chips">
            {SEEK_TRENDING.map((term) => (
              <button key={term} type="button" className="bs-seek-chip" onClick={() => setQuery(term)}>
                {term}
              </button>
            ))}
          </div>
          <button type="button" className="bs-seek-hint" onClick={onOpenSite}>
            Learn more about Seek — and every Oblivion service it connects.
          </button>
        </div>
      ) : results.length === 0 ? (
        <p className="bs-seek-empty">
          Nothing found for “{query}”. Seek is looking, or is not saying.
        </p>
      ) : (
        <ul className="bs-seek-results">
          {results.map((entry) => (
            <li key={entry.domain}>
              <button type="button" className="bs-seek-result" onClick={() => open(entry)}>
                <BrandLogo brandId={entry.brandId} size={40} palette={paletteFor(entry.brandId)} />
                <span className="bs-seek-result-text">
                  <strong>{entry.name}</strong>
                  <span className="bs-seek-result-domain">{entry.domain}</span>
                  <span className="bs-seek-result-summary">{entry.summary}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
