import { useMemo, useState } from 'react';
import { Heart, MessageCircle, Repeat2, Search } from 'lucide-react';
import { LogotypeView } from '../../../logotypes/LogotypeView';
import { MonopolyLogin } from '../MonopolyLogin';
import { CHIRP_LIMIT, CHIRP_POSTS, type ChirpPost } from './chirpData';

interface ChirpAppProps {
  mobile: boolean;
  /** Existing Glasshouse session skips the sign-in page (SSO). */
  sessionAccount: string | null;
  onSignIn: (email: string) => void;
  onOpenSite: () => void;
  palette: string[];
}

function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('');
}

/** "gustavo.merling@…" → "Gustavo Merling" — the account's public name. */
function displayName(account: string): string {
  const local = account.split('@')[0].replace(/[._-]+/g, ' ').trim();
  return local ? local.replace(/\b\w/g, (c) => c.toUpperCase()) : account;
}

/** "gustavo.merling@…" → "@gustavo.merling". */
function handleFor(account: string): string {
  return `@${account.split('@')[0].trim().toLowerCase() || 'you'}`;
}

/** Chirp web app: public timeline + composer behind the Glasshouse SSO. */
export function ChirpApp({ mobile, sessionAccount, onSignIn, onOpenSite, palette }: ChirpAppProps) {
  const [account, setAccount] = useState<string | null>(sessionAccount);
  const [posts, setPosts] = useState<ChirpPost[]>(CHIRP_POSTS);
  const [liked, setLiked] = useState<ReadonlySet<string>>(new Set());
  const [rechirped, setRechirped] = useState<ReadonlySet<string>>(new Set());
  const [query, setQuery] = useState('');
  const [draft, setDraft] = useState('');

  const visible = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return posts;
    return posts.filter((p) => `${p.author} ${p.handle} ${p.text}`.toLowerCase().includes(term));
  }, [posts, query]);

  const remaining = CHIRP_LIMIT - draft.length;

  const publish = () => {
    const text = draft.trim();
    if (!text || draft.length > CHIRP_LIMIT || !account) return;
    setPosts((prev) => [
      {
        id: `mine-${prev.length}`,
        author: displayName(account),
        handle: handleFor(account),
        time: 'now',
        text,
        replies: 0,
        rechirps: 0,
        likes: 0,
      },
      ...prev,
    ]);
    setDraft('');
  };

  const toggle = (set: ReadonlySet<string>, id: string, apply: (next: ReadonlySet<string>) => void) => {
    const next = new Set(set);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    apply(next);
  };

  if (!account) {
    return (
      <MonopolyLogin
        brandId="microblog"
        name="Chirp"
        title="Sign in to Chirp"
        subtitle="Your half-second thoughts live in your Glasshouse account. Heard by the whole house."
        learnMoreText="Learn more about Chirp — short. Pointless."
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

  return (
    <div className={`bs-gh${mobile ? ' bs-gh--mobile' : ''}`}>
      <header className="bs-gh-head">
        <span className="bs-gh-logo">
          <LogotypeView id="microblog" kind="brand" name="Chirp" palette={palette} />
        </span>
        <span className="bs-mail-search">
          <Search size={16} aria-hidden />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Chirp"
            aria-label="Search Chirp"
          />
        </span>
      </header>

      <div className="bs-gh-feed bs-chirp-feed">
        <form
          className="bs-gh-card bs-chirp-compose"
          onSubmit={(e) => {
            e.preventDefault();
            publish();
          }}
        >
          <textarea
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            rows={3}
            maxLength={CHIRP_LIMIT + 20}
            placeholder="Chirp something to the whole house…"
            aria-label="Chirp something to the whole house"
          />
          <div className="bs-chirp-composerow">
            <span className={`bs-chirp-count${remaining < 0 ? ' is-over' : ''}`}>{remaining}</span>
            <button type="submit" className="bs-gh-action" disabled={!draft.trim() || remaining < 0}>
              Chirp
            </button>
          </div>
        </form>

        {visible.length === 0 ? (
          <p className="bs-gh-empty bs-gh-card">No chirps match “{query}”. Silence, briefly.</p>
        ) : (
          visible.map((post) => {
            const isLiked = liked.has(post.id);
            const isRechirped = rechirped.has(post.id);
            return (
              <article key={post.id} className="bs-gh-card bs-chirp-item">
                <span className="bs-gh-avatar" aria-hidden>
                  {initials(post.author)}
                </span>
                <div className="bs-chirp-main">
                  <p className="bs-chirp-meta">
                    <strong>{post.author}</strong> <span className="bs-gh-muted">{post.handle} · {post.time}</span>
                  </p>
                  <p className="bs-chirp-text">{post.text}</p>
                  <div className="bs-chirp-actions">
                    <span className="bs-gh-pillbtn is-static">
                      <MessageCircle size={14} aria-hidden /> {post.replies}
                    </span>
                    <button
                      type="button"
                      className={`bs-gh-pillbtn${isRechirped ? ' is-on' : ''}`}
                      onClick={() => toggle(rechirped, post.id, setRechirped)}
                      aria-pressed={isRechirped}
                      aria-label={isRechirped ? `Undo rechirp by ${post.author}` : `Rechirp ${post.author}`}
                    >
                      <Repeat2 size={15} aria-hidden /> {post.rechirps + (isRechirped ? 1 : 0)}
                    </button>
                    <button
                      type="button"
                      className={`bs-gh-pillbtn bs-chirp-like${isLiked ? ' is-liked' : ''}`}
                      onClick={() => toggle(liked, post.id, setLiked)}
                      aria-pressed={isLiked}
                      aria-label={isLiked ? `Unlike chirp by ${post.author}` : `Like chirp by ${post.author}`}
                    >
                      <Heart size={14} aria-hidden /> {post.likes + (isLiked ? 1 : 0)}
                    </button>
                  </div>
                </div>
              </article>
            );
          })
        )}
      </div>

      <button type="button" className="bs-mail-learnmore" onClick={onOpenSite}>
        Learn more about Chirp — short. Pointless.
      </button>
    </div>
  );
}
