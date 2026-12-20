import { useMemo, useState } from 'react';
import { Briefcase, Check, MapPin, Search } from 'lucide-react';
import { LogotypeView } from '../../../logotypes/LogotypeView';
import { MonopolyLogin } from '../MonopolyLogin';
import { WORKNET_JOBS, WORKNET_PEOPLE } from './worknetData';

interface WorknetAppProps {
  mobile: boolean;
  /** Existing Glasshouse session skips the sign-in page (SSO). */
  sessionAccount: string | null;
  onSignIn: (email: string) => void;
  onOpenSite: () => void;
  palette: string[];
}

type ConnectState = 'none' | 'pending' | 'connected';

function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('');
}

/** Worknet web app: profile, people and jobs behind the Glasshouse SSO. */
export function WorknetApp({ mobile, sessionAccount, onSignIn, onOpenSite, palette }: WorknetAppProps) {
  const [account, setAccount] = useState<string | null>(sessionAccount);
  const [query, setQuery] = useState('');
  const [applied, setApplied] = useState<ReadonlySet<string>>(new Set());
  const [connections, setConnections] = useState<Readonly<Record<string, ConnectState>>>({});

  const matches = (text: string) => {
    const term = query.trim().toLowerCase();
    return !term || text.toLowerCase().includes(term);
  };

  const jobs = useMemo(
    () => WORKNET_JOBS.filter((j) => matches(`${j.title} ${j.company} ${j.location}`)),
    // query is the only reactive input; matches() reads it directly.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [query],
  );
  const people = useMemo(
    () => WORKNET_PEOPLE.filter((p) => matches(`${p.name} ${p.headline}`)),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [query],
  );

  const apply = (id: string) => setApplied((prev) => new Set(prev).add(id));

  const cycleConnect = (id: string) => {
    setConnections((prev) => {
      const current = prev[id] ?? 'none';
      const next: ConnectState = current === 'none' ? 'pending' : current === 'pending' ? 'connected' : 'none';
      return { ...prev, [id]: next };
    });
  };

  if (!account) {
    return (
      <MonopolyLogin
        brandId="professional"
        name="Worknet"
        title="Sign in to Worknet"
        subtitle="Your professional face lives in your Glasshouse account. The résumé room."
        learnMoreText="Learn more about Worknet — networking. For the jobless."
        emailPlaceholder="you@glasshouse.social"
        palette={palette}
        onOpenSite={onOpenSite}
        onSignIn={(email) => {
          setAccount(email);
          onSignIn(email);
        }}
      />
    );
  }

  const accountName = account.split('@')[0].replace(/[._-]+/g, ' ').trim() || account;

  return (
    <div className={`bs-gh${mobile ? ' bs-gh--mobile' : ''}`}>
      <header className="bs-gh-head">
        <span className="bs-gh-logo">
          <LogotypeView id="professional" kind="brand" name="Worknet" palette={palette} />
        </span>
        <span className="bs-mail-search">
          <Search size={16} aria-hidden />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search jobs and people"
            aria-label="Search jobs and people"
          />
        </span>
      </header>

      <div className="bs-gh-body-grid">
        <aside className="bs-gh-side">
          <section className="bs-gh-card bs-gf-profile" aria-label="Your Worknet profile">
            <span className="bs-gh-avatar bs-gh-avatar--lg" aria-hidden>
              {initials(accountName)}
            </span>
            <strong>{accountName}</strong>
            <span className="bs-gh-muted">Open to work · profile public</span>
            <span className="bs-wn-stats">
              <span>
                <strong>{Object.values(connections).filter((s) => s === 'connected').length + 128}</strong> connections
              </span>
              <span>
                <strong>{applied.size}</strong> applications
              </span>
            </span>
          </section>
        </aside>

        <div className="bs-gh-feed">
          <section aria-label="Jobs for you">
            <h3 className="bs-gh-h">
              <Briefcase size={16} aria-hidden /> Jobs for you
            </h3>
            {jobs.length === 0 ? (
              <p className="bs-gh-empty bs-gh-card">No jobs match “{query}”. Networking continues, elsewhere.</p>
            ) : (
              jobs.map((job) => {
                const hasApplied = applied.has(job.id);
                return (
                  <article key={job.id} className="bs-gh-card bs-wn-job">
                    <span className="bs-gh-persontext">
                      <strong>{job.title}</strong>
                      <span>{job.company}</span>
                      <span className="bs-gh-muted">
                        <MapPin size={11} aria-hidden /> {job.location} · {job.type} · {job.posted}
                      </span>
                    </span>
                    <button
                      type="button"
                      className={`bs-gh-action${hasApplied ? ' is-done' : ''}`}
                      onClick={() => apply(job.id)}
                      disabled={hasApplied}
                    >
                      {hasApplied ? (
                        <>
                          <Check size={14} aria-hidden /> Applied
                        </>
                      ) : (
                        'Apply'
                      )}
                    </button>
                  </article>
                );
              })
            )}
          </section>

          <section aria-label="People you may know">
            <h3 className="bs-gh-h">People you may know</h3>
            {people.length === 0 ? (
              <p className="bs-gh-empty bs-gh-card">Nobody matches “{query}”. The network is quiet.</p>
            ) : (
              people.map((person) => {
                const state = connections[person.id] ?? 'none';
                return (
                  <article key={person.id} className="bs-gh-card bs-wn-person">
                    <span className="bs-gh-avatar" aria-hidden>
                      {initials(person.name)}
                    </span>
                    <span className="bs-gh-persontext">
                      <strong>{person.name}</strong>
                      <span>{person.headline}</span>
                      <span className="bs-gh-muted">{person.mutual}</span>
                    </span>
                    <button
                      type="button"
                      className={`bs-gh-action is-outline${state === 'connected' ? ' is-done' : ''}`}
                      onClick={() => cycleConnect(person.id)}
                      aria-label={`Connect with ${person.name}`}
                    >
                      {state === 'none' ? 'Connect' : state === 'pending' ? 'Pending…' : 'Connected'}
                    </button>
                  </article>
                );
              })
            )}
          </section>
        </div>
      </div>

      <button type="button" className="bs-mail-learnmore" onClick={onOpenSite}>
        Learn more about Worknet — networking. For the jobless.
      </button>
    </div>
  );
}
