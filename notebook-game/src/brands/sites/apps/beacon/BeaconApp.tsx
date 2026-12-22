import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, Clock, Newspaper, Search } from 'lucide-react';
import { LogotypeView } from '../../../logotypes/LogotypeView';
import { ProcImage } from '../../../../photos/ProcImage';
import { ClueGate } from '../../../../device/ClueGate';
import { ClueText } from '../../../../device/ClueText';
import { useDeviceItems } from '../../../../device/DeviceContext';
import { AccountAvatar } from '../shared/AccountAvatar';
import {
  BEACON_ARTICLES,
  BEACON_EDITION,
  BEACON_SECTIONS,
  type BeaconArticle,
  type BeaconSection,
} from './beaconData';

interface BeaconAppProps {
  mobile: boolean;
  onOpenSite: () => void;
  palette: string[];
  /** Deep link from Search Party: open this article on mount / when the nonce changes. */
  initialArticleId?: string | null;
  initialPostNonce?: number | null;
}

/** Headlines web app: Daily Leak's front page, sections, search and article reader. No login. */
export function BeaconApp({ mobile, onOpenSite, palette, initialArticleId, initialPostNonce }: BeaconAppProps) {
  const articles = useDeviceItems('articles', BEACON_ARTICLES);
  const [section, setSection] = useState<'Front page' | BeaconSection>('Front page');
  const [query, setQuery] = useState('');
  const [articleId, setArticleId] = useState<string | null>(null);

  const term = query.trim().toLowerCase();
  const visible = useMemo(() => {
    if (term) {
      return articles.filter((a) =>
        `${a.title} ${a.dek} ${a.byline} ${a.section} ${a.body.join(' ')}`.toLowerCase().includes(term),
      );
    }
    if (section === 'Front page') return articles;
    return articles.filter((a) => a.section === section);
  }, [articles, section, term]);

  useEffect(() => {
    if (initialPostNonce && initialArticleId) setArticleId(initialArticleId);
  }, [initialPostNonce, initialArticleId]);

  const active = articles.find((a) => a.id === articleId) ?? null;
  const showLead = !term && section === 'Front page' && !active && visible.length > 0;
  const lead = showLead ? visible[0] : null;
  const rest = showLead ? visible.slice(1) : visible;

  const open = (article: BeaconArticle) => {
    setArticleId(article.id);
  };

  const byline = (a: BeaconArticle) => (
    <span className="bs-bcn-byline">
      <AccountAvatar seed={a.byline} className="bs-bcn-authoravatar" /> by {a.byline} · <Clock size={11} aria-hidden /> {BEACON_EDITION}, {a.time}
    </span>
  );

  return (
    <div className={`bs-gh bs-bcn${mobile ? ' bs-gh--mobile' : ''}`}>
      <header className="bs-gh-head">
        <span className="bs-gh-logo">
          <LogotypeView id="news-portal" kind="brand" name="Headlines" palette={palette} />
        </span>
        <span className="bs-mail-search">
          <Search size={16} aria-hidden />
          <input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              if (articleId) setArticleId(null);
            }}
            placeholder="Search today’s news"
            aria-label="Search news"
          />
        </span>
      </header>

      {active ? (
        <article className="bs-bcn-article">
          <button type="button" className="bs-bcn-back" onClick={() => setArticleId(null)}>
            <ArrowLeft size={14} aria-hidden /> Front page
          </button>
          <span className="bs-bcn-sect">{active.section}</span>
          <h2 className="bs-bcn-headline">{active.title}</h2>
          <p className="bs-bcn-dek">{active.dek}</p>
          <span className="bs-bcn-photo">
            <ProcImage kind="photo" seed={active.id} alt={`Photo for “${active.title}”`} />
          </span>
          <span className="bs-bcn-caption">Photo by the Headlines desk · {active.section} desk, {BEACON_EDITION}</span>
          {byline(active)}
          <div className="bs-bcn-body">
            <ClueGate itemId={active.id}>
              {active.body.map((paragraph, i) => (
                <p key={i}><ClueText text={paragraph} /></p>
              ))}
            </ClueGate>
          </div>
          <p className="bs-bcn-note">
            Corrections appear in the next edition, at the same type size. Print is patient.
          </p>
        </article>
      ) : (
        <>
          <p className="bs-bcn-edition">
            <span>
              <Newspaper size={13} aria-hidden /> Front page
            </span>
            <span>Edition of {BEACON_EDITION}</span>
          </p>

          <div className="bs-bcn-chips" role="group" aria-label="Sections">
            {(['Front page', ...BEACON_SECTIONS] as const).map((s) => (
              <button
                key={s}
                type="button"
                className={`bs-gh-pillbtn${!term && section === s ? ' is-on' : ''}`}
                onClick={() => {
                  setSection(s);
                  setQuery('');
                }}
                aria-pressed={!term && section === s}
              >
                {s}
              </button>
            ))}
          </div>

          {visible.length === 0 ? (
            <p className="bs-gh-empty bs-gh-card">No stories match “{query}”. Silence, briefly.</p>
          ) : (
            <div className="bs-bcn-list">
              {lead && (
                <button
                  type="button"
                  className="bs-gh-card bs-bcn-lead"
                  onClick={() => open(lead)}
                  aria-label={`Read: ${lead.title}`}
                >
                  <span className="bs-bcn-lead-top">
                    <span className="bs-bcn-sect">{lead.section}</span>
                    <span className="bs-bcn-time">{BEACON_EDITION}, {lead.time}</span>
                  </span>
                  <span className="bs-bcn-photo">
                    <ProcImage kind="photo" seed={lead.id} alt={`Photo for “${lead.title}”`} />
                  </span>
                  <h3>{lead.title}</h3>
                  <p className="bs-bcn-dek">{lead.dek}</p>
                  {byline(lead)}
                </button>
              )}
              {rest.map((a) => (
                <button
                  key={a.id}
                  type="button"
                  className="bs-gh-card bs-bcn-item"
                  onClick={() => open(a)}
                  aria-label={`Read: ${a.title}`}
                >
                  <span className="bs-bcn-item-top">
                    <span className="bs-bcn-sect">{a.section}</span>
                    <span className="bs-bcn-time">
                      <Clock size={11} aria-hidden /> {a.time}
                    </span>
                  </span>
                  <span className="bs-bcn-thumb">
                    <ProcImage kind="photo" seed={a.id} alt="" />
                  </span>
                  <h3>{a.title}</h3>
                  <p className="bs-bcn-dek">{a.dek}</p>
                  {byline(a)}
                </button>
              ))}
            </div>
          )}
        </>
      )}

      <button type="button" className="bs-mail-learnmore" onClick={onOpenSite}>
        Learn more about Headlines — bad news travels fast.
      </button>
    </div>
  );
}
