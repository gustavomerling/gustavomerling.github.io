import { useMemo, useState } from 'react';
import { ArrowLeft, Globe, MapPin, MessageCircle, Search, ThumbsUp } from 'lucide-react';
import { ProcImage } from '../../../../photos/ProcImage';
import { LogotypeView } from '../../../logotypes/LogotypeView';
import { MonopolyLogin } from '../MonopolyLogin';
import { usePublicItems } from '../../../../device/DeviceContext';
import { LIFE_FRIENDS, LIFE_WALL } from '../../../../device/publicLife';
import {
  drawWeirdComments,
  GHOSTFACE_FRIENDS,
  GHOSTFACE_POSTS,
  GHOSTFACE_WEIRD_COMMENTS,
  type GhostFacePost,
} from './ghostFaceData';

interface GhostFaceAppProps {
  mobile: boolean;
  /** Existing Glasshouse session skips the sign-in page (SSO). */
  sessionAccount: string | null;
  onSignIn: (email: string) => void;
  onOpenSite: () => void;
  palette: string[];
}

interface ProfileInfo {
  name: string;
  handle: string;
  bio: string;
  location: string;
  friends: string;
  gradient: [string, string];
  mine: boolean;
}

/** "gustavo.merling@…" → "Gustavo Merling" — the account's public name. */
function displayName(account: string): string {
  const local = account.split('@')[0].replace(/[._-]+/g, ' ').trim();
  return local
    ? local.replace(/\b\w/g, (c) => c.toUpperCase())
    : account;
}

/** "gustavo.merling@…" → "@gustavo.merling". */
function handleFor(account: string): string {
  return `@${account.split('@')[0].trim().toLowerCase() || 'you'}`;
}

/** One public post per day; survives app transits within the page session. */
function readPostedToday(account: string | null): boolean {
  if (!account) return false;
  try {
    return window.sessionStorage.getItem(`ghostface:posted:${account}`) === '1';
  } catch {
    return false;
  }
}

/** Friends web app: profile graph + feed behind the Glasshouse SSO. */
export function GhostFaceApp({ mobile, sessionAccount, onSignIn, onOpenSite, palette }: GhostFaceAppProps) {
  const [account, setAccount] = useState<string | null>(sessionAccount);
  const [posts, setPosts] = useState<GhostFacePost[]>(usePublicItems(GHOSTFACE_POSTS, LIFE_WALL));
  const friends = usePublicItems(GHOSTFACE_FRIENDS, LIFE_FRIENDS);
  const weirdComments = usePublicItems(GHOSTFACE_WEIRD_COMMENTS);
  const [liked, setLiked] = useState<ReadonlySet<string>>(new Set());
  const [query, setQuery] = useState('');
  const [draft, setDraft] = useState('');
  const [profileName, setProfileName] = useState<string | null>(null);
  const [postedToday, setPostedToday] = useState(() => readPostedToday(sessionAccount));

  const ownName = account ? displayName(account) : 'You';

  const visible = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return posts;
    return posts.filter((p) => `${p.author} ${p.meta} ${p.text}`.toLowerCase().includes(term));
  }, [posts, query]);

  const publish = () => {
    const text = draft.trim();
    if (!text || postedToday || !account) return;
    setPosts((prev) => [
      {
        id: `mine-${prev.length}`,
        author: ownName,
        meta: 'Public post',
        time: 'now',
        text,
        likes: 0,
        // The disappeared poster resurfaces: the corridor comments.
        comments: drawWeirdComments(weirdComments),
      },
      ...prev,
    ]);
    setDraft('');
    setPostedToday(true);
    try {
      window.sessionStorage.setItem(`ghostface:posted:${account}`, '1');
    } catch {
      // Session storage unavailable; the in-app limit above still applies.
    }
  };

  const toggleLike = (id: string) => {
    setLiked((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const openProfile = (name: string) => setProfileName(name);

  const profileFor = (name: string): ProfileInfo => {
    if (account && name === ownName) {
      return {
        name,
        handle: handleFor(account),
        bio: 'Public by default. One post a day, like clockwork — even after disappearing for a while.',
        location: 'Palm Street area',
        friends: `${friends.length * 32 + 128} friends`,
        gradient: [palette[2] ?? '#4f46e5', palette[3] ?? '#1e40af'],
        mine: true,
      };
    }
    const friend = friends.find((f) => f.name === name);
    if (friend) {
      return {
        name: friend.name,
        handle: friend.handle,
        bio: friend.bio,
        location: friend.location,
        friends: friend.friends,
        gradient: friend.gradient,
        mine: false,
      };
    }
    return {
      name,
      handle: `@${name.toLowerCase().replace(/[^a-z0-9]+/g, '')}`,
      bio: 'Public profile. Visible to everyone in the house, like everything here.',
      location: 'Glasshouse',
      friends: '—',
      gradient: [palette[1] ?? '#818cf8', palette[3] ?? '#1e40af'],
      mine: false,
    };
  };

  if (!account) {
    return (
      <MonopolyLogin
        brandId="general-social"
        name="Friends"
        title="Sign in to Friends"
        subtitle="Your profile lives in your Glasshouse account. Everyone you know is already here."
        learnMoreText="Learn more about Friends — everyone you know. Knew."
        emailPlaceholder="you@glasshouse.social"
        palette={palette}
        onOpenSite={onOpenSite}
        onSignIn={(email) => {
          setAccount(email);
          setPostedToday(readPostedToday(email));
          onSignIn(email);
        }}
      />
    );
  }

  const selectedProfile = profileName ? profileFor(profileName) : null;
  const profilePosts = profileName ? posts.filter((p) => p.author === profileName) : [];

  const renderPost = (post: GhostFacePost) => {
    const isLiked = liked.has(post.id);
    return (
      <article key={post.id} className="bs-gh-card bs-gf-post">
        <header className="bs-gf-posthead">
          <button
            type="button"
            className="bs-gf-authorbtn"
            onClick={() => openProfile(post.author)}
            aria-label={`View ${post.author} profile`}
          >
            <ProcImage kind="avatar" seed={post.author} alt="" className="bs-gh-avatar bs-gh-avatar--img" />
            <span className="bs-gh-persontext">
              <strong>{post.author}</strong>
              <span className="bs-gh-muted">
                {post.meta} · {post.time}
              </span>
            </span>
          </button>
        </header>
        <p className="bs-gf-text">{post.text}</p>
        <div className="bs-gf-actions">
          <button
            type="button"
            className={`bs-gh-pillbtn${isLiked ? ' is-on' : ''}`}
            onClick={() => toggleLike(post.id)}
            aria-pressed={isLiked}
          >
            <ThumbsUp size={14} aria-hidden /> {post.likes + (isLiked ? 1 : 0)}
          </button>
          <span className="bs-gh-pillbtn is-static">
            <MessageCircle size={14} aria-hidden /> {post.comments.length}
          </span>
        </div>
        {post.comments.map((comment, i) => (
          <p key={i} className="bs-gf-comment">
            <strong>{comment.author}</strong> {comment.text}
          </p>
        ))}
      </article>
    );
  };

  return (
    <div className={`bs-gh${mobile ? ' bs-gh--mobile' : ''}`}>
      <header className="bs-gh-head">
        <span className="bs-gh-logo">
          <LogotypeView id="general-social" kind="brand" name="Friends" palette={palette} />
        </span>
        <span className="bs-mail-search">
          <Search size={16} aria-hidden />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search posts and people"
            aria-label="Search posts and people"
          />
        </span>
      </header>

      <div className="bs-gh-body-grid">
        <aside className="bs-gh-side">
          <section className="bs-gh-card bs-gf-profile" aria-label="Your profile">
            <ProcImage kind="avatar" seed={ownName} alt="" className="bs-gh-avatar bs-gh-avatar--img bs-gh-avatar--lg" />
            <strong>{ownName}</strong>
            <span className="bs-gh-muted">{handleFor(account)}</span>
            <span className="bs-gh-muted">
              <Globe size={11} aria-hidden /> Profile public by default
            </span>
            <button
              type="button"
              className="bs-gh-pillbtn"
              style={{ marginTop: 8 }}
              onClick={() => openProfile(ownName)}
            >
              View profile
            </button>
          </section>

          <nav className="bs-gh-card" aria-label="Friends">
            <h3 className="bs-gh-h">Friends</h3>
            {friends.map((friend) => (
              <button
                key={friend.name}
                type="button"
                className="bs-gh-personrow bs-gf-friendbtn"
                onClick={() => openProfile(friend.name)}
                aria-label={`View ${friend.name} profile`}
              >
                <ProcImage kind="avatar" seed={friend.name} alt="" className="bs-gh-avatar bs-gh-avatar--img" />
                <span className="bs-gh-persontext">
                  <strong>{friend.name}</strong>
                  <span className="bs-gh-muted">{friend.note}</span>
                </span>
              </button>
            ))}
          </nav>
        </aside>

        {selectedProfile ? (
          <div className="bs-gh-feed">
            <button type="button" className="bs-mail-backlink" onClick={() => setProfileName(null)}>
              <ArrowLeft size={13} aria-hidden /> Back to feed
            </button>

            <article className="bs-gh-card bs-gf-profileview" aria-label={`${selectedProfile.name} profile`}>
              <div className="bs-gf-cover" aria-hidden>
                <ProcImage kind="place" seed={`cover:${selectedProfile.name}`} alt="" />
              </div>
              <div className="bs-gf-profilehead">
                <ProcImage kind="avatar" seed={selectedProfile.name} alt="" className="bs-gh-avatar bs-gh-avatar--img bs-gh-avatar--lg" />
                <span className="bs-gf-profilename">
                  <strong>{selectedProfile.name}</strong>
                  <span className="bs-gh-muted">
                    {selectedProfile.handle}
                    {selectedProfile.mine ? ' · this is you, publicly' : ''}
                  </span>
                </span>
              </div>
              <div className="bs-gf-profilebody">
                <p>{selectedProfile.bio}</p>
                <span className="bs-gh-muted">
                  <MapPin size={11} aria-hidden /> {selectedProfile.location}
                </span>
                <p className="bs-gf-profilestats" style={{ marginTop: 8 }}>
                  <span>
                    <strong>{selectedProfile.friends}</strong>
                  </span>
                  <span>
                    <strong>{profilePosts.length}</strong> public posts
                  </span>
                </p>
              </div>
            </article>

            <h3 className="bs-gh-h">Public posts</h3>
            {profilePosts.length === 0 ? (
              <p className="bs-gh-empty bs-gh-card">No public posts yet. The profile is visible anyway.</p>
            ) : (
              profilePosts.map(renderPost)
            )}
          </div>
        ) : (
          <div className="bs-gh-feed">
            <form
              className="bs-gh-card bs-gf-composer"
              onSubmit={(e) => {
                e.preventDefault();
                publish();
              }}
            >
              <label className="bs-gf-composerlabel" htmlFor="ghostface-compose">
                Share something with everyone you know
              </label>
              <textarea
                id="ghostface-compose"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                rows={3}
                disabled={postedToday}
                placeholder={postedToday ? 'You already posted today.' : 'What is happening, publicly?'}
              />
              <button type="submit" className="bs-gh-action" disabled={!draft.trim() || postedToday}>
                {postedToday ? 'Posted today' : 'Post publicly'}
              </button>
              {postedToday && (
                <p className="bs-gf-limit">
                  One post per day on Friends — yours is already public. Tomorrow, again, for everyone.
                </p>
              )}
            </form>

            {visible.length === 0 ? (
              <p className="bs-gh-empty bs-gh-card">No posts match “{query}”. Everyone is quiet, for once.</p>
            ) : (
              visible.map(renderPost)
            )}
          </div>
        )}
      </div>

      <button type="button" className="bs-mail-learnmore" onClick={onOpenSite}>
        Learn more about Friends — everyone you know. Knew.
      </button>
    </div>
  );
}
