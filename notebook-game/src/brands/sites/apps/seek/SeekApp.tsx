import { useMemo, useState } from 'react';
import { ArrowLeft, Newspaper, Search, TrendingUp } from 'lucide-react';
import { BrandLogo } from '../../../BrandLogo';
import { LogotypeView } from '../../../logotypes/LogotypeView';
import { paletteFor } from '../../../palettes';
import { useDeviceItems } from '../../../../device/DeviceContext';
import { BEACON_ARTICLES } from '../beacon/beaconData';
import { PLAZA_TOPICS } from '../plaza/plazaData';
import { SEEK_TRENDING, searchSeek, type SeekEntry } from './seekIndex';
import { entryForBrand } from '../monopolyApps';

interface SeekAppProps {
  mobile: boolean;
  onOpenBrand: (brandId: string) => void;
  /** Open an app directly (and a specific post inside it), when wired by the modal. */
  onOpenSeekTarget?: (appId: string, itemId?: string) => void;
  onOpenSite: () => void;
  palette: string[];
}

interface Suggestion {
  kind: 'App' | 'News' | 'Forum';
  label: string;
  sub: string;
  brandId: string;
  appId?: string;
  itemId?: string;
}

function termsOf(query: string): string[] {
  return query.toLowerCase().split(/\s+/).filter(Boolean);
}

function hits(text: string, terms: string[]): boolean {
  if (terms.length === 0) return false;
  const hay = text.toLowerCase();
  return terms.some((t) => hay.includes(t));
}

/** Search Party web app: autocomplete dropdown while typing; Enter opens a Google-like results page (apps + news + forum). */
export function SeekApp({ mobile, onOpenBrand, onOpenSeekTarget, onOpenSite, palette }: SeekAppProps) {
  const [query, setQuery] = useState('');
  const [submitted, setSubmitted] = useState<string | null>(null);
  const articles = useDeviceItems('articles', BEACON_ARTICLES);
  const topics = useDeviceItems('topics', PLAZA_TOPICS);
  const [dropOpen, setDropOpen] = useState(false);

  const terms = termsOf(query);
  const appResults = useMemo(() => searchSeek(query), [query]);
  const newsResults = useMemo(
    () => articles.filter((a) => hits(`${a.title} ${a.dek} ${a.byline} ${a.section} ${a.body.join(' ')}`, terms)),
    // terms derived from query; recompute when query changes
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [query],
  );
  const forumResults = useMemo(
    () =>
      topics.filter((t) =>
        hits(`${t.title} ${t.teaser} ${t.author} ${t.category} ${t.body.join(' ')} ${t.thread.map((r) => r.body).join(' ')}`, terms),
      ),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [query],
  );

  const suggestions: Suggestion[] = [
    ...appResults.slice(0, 4).map((e) => ({ kind: 'App' as const, label: e.name, sub: e.domain, brandId: e.brandId, appId: entryForBrand(e.brandId)?.appId })),
    ...newsResults.slice(0, 2).map((a) => ({ kind: 'News' as const, label: a.title, sub: `Headlines · ${a.section}`, brandId: 'news-portal', appId: 'beacon', itemId: a.id })),
    ...forumResults.slice(0, 2).map((t) => ({ kind: 'Forum' as const, label: t.title, sub: `Forum · ${t.category}`, brandId: 'forum', appId: 'plaza', itemId: t.id })),
  ];

  const submittedTerms = termsOf(submitted ?? '');
  const submittedApps = useMemo(() => searchSeek(submitted ?? ''), [submitted]);
  const submittedNews = articles.filter((a) => submitted !== null && hits(`${a.title} ${a.dek} ${a.byline} ${a.section} ${a.body.join(' ')}`, submittedTerms));
  const submittedForum = topics.filter((t) => submitted !== null && hits(`${t.title} ${t.teaser} ${t.author} ${t.category} ${t.body.join(' ')} ${t.thread.map((r) => r.body).join(' ')}`, submittedTerms));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    setSubmitted(query.trim());
    setDropOpen(false);
  };

  /** App result: open the app itself when it has one; container brands fall back to their site. */
  const openEntry = (entry: SeekEntry) => {
    const appId = entryForBrand(entry.brandId)?.appId;
    if (appId && onOpenSeekTarget) onOpenSeekTarget(appId);
    else onOpenBrand(entry.brandId);
  };

  /** Post result (autocomplete or results list): land on the article/topic inside its app. */
  const openPost = (appId: string, itemId: string) => {
    if (onOpenSeekTarget) onOpenSeekTarget(appId, itemId);
  };

  return (
    <div className={`bs-seek${mobile ? ' bs-seek--mobile' : ''}`}>
      <div className="bs-seek-logo">
        <LogotypeView id="search" kind="brand" name="Search Party" palette={palette} />
      </div>

      <div className="bs-seek-wrap">
        <form
          className="bs-seek-form"
          role="search"
          onSubmit={submit}
        >
          <Search size={18} aria-hidden className="bs-seek-icon" />
          <input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setDropOpen(true);
            }}
            onFocus={() => setDropOpen(true)}
            // Delay so a click on a suggestion lands before the list closes.
            onBlur={() => window.setTimeout(() => setDropOpen(false), 150)}
            onKeyDown={(e) => {
              if (e.key === 'Escape' && dropOpen) {
                e.stopPropagation();
                setDropOpen(false);
              }
            }}
            placeholder="Search the network… (Enter for results)"
            aria-label="Search the network"
            autoFocus
          />
        </form>
        {dropOpen && query.trim() !== '' && suggestions.length > 0 && (
          <div className="bs-seek-drop" role="listbox" aria-label="Suggestions">
            {suggestions.map((s, i) => (
              <button
                key={`${s.kind}-${s.label}-${i}`}
                type="button"
                className="bs-seek-sug"
                onClick={() => (s.appId ? openPost(s.appId, s.itemId ?? '') : onOpenBrand(s.brandId))}
              >
                <Search size={15} aria-hidden className="bs-seek-sugicon" />
                <span className="bs-seek-sugtext">
                  <strong>{s.label}</strong>
                  <span>{s.sub}</span>
                </span>
              </button>
            ))}
            <p className="bs-seek-drop-hint">Press Enter for the full results list.</p>
          </div>
        )}
      </div>

      {submitted !== null ? (
        <div className="bs-seek-results-page">
          <button type="button" className="bs-seek-clear" onClick={() => setSubmitted(null)}>
            <ArrowLeft size={14} aria-hidden /> Back to search
          </button>
          <p className="bs-seek-resultsfor">
            Results for “<strong>{submitted}</strong>” — {submittedApps.length + submittedNews.length + submittedForum.length} found
          </p>

          {submittedApps.length === 0 && submittedNews.length === 0 && submittedForum.length === 0 ? (
            <p className="bs-seek-empty">Nothing found for “{submitted}”. Search Party is looking, or is not saying.</p>
          ) : (
            <ul className="bs-seek-results bs-seek-results--list">
              {submittedApps.map((entry) => (
                <li key={entry.domain}>
                  <button type="button" className="bs-seek-result" onClick={() => openEntry(entry)}>
                    <BrandLogo brandId={entry.brandId} size={28} palette={paletteFor(entry.brandId)} />
                    <span className="bs-seek-result-text">
                      <strong>{entry.name}</strong>
                      <span className="bs-seek-result-domain">{entry.domain}</span>
                      <span className="bs-seek-result-summary">{entry.summary}</span>
                    </span>
                  </button>
                </li>
              ))}
              {submittedNews.map((a) => (
                <li key={a.id}>
                  <button type="button" className="bs-seek-result" onClick={() => openPost('beacon', a.id)}>
                    <BrandLogo brandId="news-portal" size={28} palette={paletteFor('news-portal')} />
                    <span className="bs-seek-result-text">
                      <strong>{a.title}</strong>
                      <span className="bs-seek-result-domain">headlines.leak · {a.section} · {a.byline}</span>
                      <span className="bs-seek-result-summary">{a.dek}</span>
                    </span>
                  </button>
                </li>
              ))}
              {submittedForum.map((t) => (
                <li key={t.id}>
                  <button type="button" className="bs-seek-result" onClick={() => openPost('plaza', t.id)}>
                    <BrandLogo brandId="forum" size={28} palette={paletteFor('forum')} />
                    <span className="bs-seek-result-text">
                      <strong>{t.title}</strong>
                      <span className="bs-seek-result-domain">forum.leak · {t.category} · by {t.author}</span>
                      <span className="bs-seek-result-summary">{t.teaser}</span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      ) : query.trim() === '' ? (
        <div className="bs-seek-trending">
          <span className="bs-seek-trending-label">
            <TrendingUp size={14} aria-hidden /> Trending now
          </span>
          <div className="bs-seek-chips">
            {SEEK_TRENDING.map((term) => (
              <button
                key={term}
                type="button"
                className="bs-seek-chip"
                onClick={() => {
                  setQuery(term);
                  setSubmitted(term);
                  setDropOpen(false);
                }}
              >
                {term}
              </button>
            ))}
          </div>
          <button type="button" className="bs-seek-hint" onClick={onOpenSite}>
            <Newspaper size={13} aria-hidden /> Learn more about Search Party — and every Legacy service it connects.
          </button>
        </div>
      ) : (
        <p className="bs-seek-empty">Press Enter to search the network for “{query}”.</p>
      )}
    </div>
  );
}
