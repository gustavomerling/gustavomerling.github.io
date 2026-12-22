import { useMemo, useState } from 'react';
import { Briefcase, Check, MapPin, Search } from 'lucide-react';
import { LogotypeView } from '../../../logotypes/LogotypeView';
import { MonopolyLogin } from '../MonopolyLogin';
import { AccountAvatar } from '../shared/AccountAvatar';
import { accountDisplayName } from '../shared/account';
import { ProcImage } from '../../../../photos/ProcImage';
import { MonopolyLogo } from '../../../MonopolyLogo';
import type { MonopolyId } from '../../../languages';
import { usePublicItems } from '../../../../device/DeviceContext';
import { LIFE_PEOPLE } from '../../../../device/publicLife';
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

/** Each hiring company sits under a monopoly house — show its logo, not a place photo. */
function companyMonopoly(company: string): MonopolyId {
  if (company.includes('Glasshouse')) return 'social';
  if (company.includes('Palm')) return 'transport';
  return 'tech';
}

/** Careers web app: profile, people and jobs behind the Glasshouse SSO. */
export function WorknetApp({ mobile, sessionAccount, onSignIn, onOpenSite, palette }: WorknetAppProps) {
  const [account, setAccount] = useState<string | null>(sessionAccount);
  const [query, setQuery] = useState('');
  const [applied, setApplied] = useState<ReadonlySet<string>>(new Set());
  const [connections, setConnections] = useState<Readonly<Record<string, ConnectState>>>({});
  const [messaged, setMessaged] = useState<ReadonlySet<string>>(new Set());

  const matches = (text: string) => {
    const term = query.trim().toLowerCase();
    return !term || text.toLowerCase().includes(term);
  };

  const allJobs = usePublicItems(WORKNET_JOBS);
  const allPeople = usePublicItems(WORKNET_PEOPLE, LIFE_PEOPLE);
  const jobs = useMemo(
    () => allJobs.filter((j) => matches(`${j.title} ${j.company} ${j.location}`)),
    // query is the only reactive input; matches() reads it directly.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [query],
  );
  const people = useMemo(
    () => allPeople.filter((p) => matches(`${p.name} ${p.headline}`)),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [query],
  );

  const apply = (id: string) => setApplied((prev) => new Set(prev).add(id));

  const setConnection = (id: string, state: ConnectState) =>
    setConnections((prev) => ({ ...prev, [id]: state }));

  if (!account) {
    return (
      <MonopolyLogin
        brandId="professional"
        name="Careers"
        title="Sign in to Careers"
        subtitle="Your professional face lives in your Glasshouse account. The résumé room."
        learnMoreText="Learn more about Careers — every career ends."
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

  const accountName = accountDisplayName(account);

  return (
    <div className={`bs-gh${mobile ? ' bs-gh--mobile' : ''}`}>
      <header className="bs-gh-head">
        <span className="bs-gh-logo">
          <LogotypeView id="professional" kind="brand" name="Careers" palette={palette} />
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
          <section className="bs-gh-card bs-gf-profile bs-wn-profile" aria-label="Your Careers profile">
            <div className="bs-wn-cover">
              <ProcImage kind="place" seed={`cover:${accountName}`} alt="" />
            </div>
            <AccountAvatar seed={accountName} large />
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
                    <span className="bs-wn-companylogo" aria-hidden>
                      <MonopolyLogo monopolyId={companyMonopoly(job.company)} size={30} />
                    </span>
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
                    <AccountAvatar seed={person.name} />
                    <span className="bs-gh-persontext">
                      <strong>{person.name}</strong>
                      <span>{person.headline}</span>
                      <span className="bs-gh-muted">{person.mutual}</span>
                    </span>
                    {state === 'none' && (
                      <button
                        type="button"
                        className="bs-gh-action is-outline"
                        onClick={() => setConnection(person.id, 'pending')}
                        aria-label={`Connect with ${person.name}`}
                      >
                        Connect
                      </button>
                    )}
                    {state === 'pending' && (
                      <span className="bs-wn-connectactions">
                        <button type="button" className="bs-gh-action is-outline" disabled>
                          Pending…
                        </button>
                        <button
                          type="button"
                          className="bs-gh-action is-outline"
                          onClick={() => setConnection(person.id, 'none')}
                          aria-label={`Withdraw invitation to ${person.name}`}
                        >
                          Withdraw
                        </button>
                        <button
                          type="button"
                          className="bs-gh-action is-outline"
                          onClick={() => setConnection(person.id, 'connected')}
                          aria-label={`Simulate ${person.name} accepting`}
                          title="Demo: simulate acceptance"
                        >
                          Accept (demo)
                        </button>
                      </span>
                    )}
                    {state === 'connected' && (
                      <span className="bs-wn-connectactions">
                        <span className="bs-gh-action is-done" aria-label={`Connected with ${person.name}`}>
                          <Check size={14} aria-hidden /> Connected
                        </span>
                        <button
                          type="button"
                          className="bs-gh-action is-outline"
                          disabled={messaged.has(person.id)}
                          onClick={() => setMessaged((prev) => new Set(prev).add(person.id))}
                          aria-label={`Message ${person.name}`}
                        >
                          {messaged.has(person.id) ? 'Message sent' : 'Message'}
                        </button>
                      </span>
                    )}
                  </article>
                );
              })
            )}
          </section>
        </div>
      </div>

      <button type="button" className="bs-mail-learnmore" onClick={onOpenSite}>
        Learn more about Careers — every career ends.
      </button>
    </div>
  );
}
