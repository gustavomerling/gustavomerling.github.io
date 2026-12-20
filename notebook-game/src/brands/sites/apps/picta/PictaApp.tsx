import { useMemo, useState } from 'react';
import { Bookmark, Camera, Heart, MapPin, Search } from 'lucide-react';
import { LogotypeView } from '../../../logotypes/LogotypeView';
import { MonopolyLogin } from '../MonopolyLogin';
import { PICTA_POSTS, PICTA_STORIES } from './pictaData';

interface PictaAppProps {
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

/** Picta web app: stories row + photo feed with like/save behind the Glasshouse SSO. */
export function PictaApp({ mobile, sessionAccount, onSignIn, onOpenSite, palette }: PictaAppProps) {
  const [account, setAccount] = useState<string | null>(sessionAccount);
  const [query, setQuery] = useState('');
  const [liked, setLiked] = useState<ReadonlySet<string>>(new Set());
  const [saved, setSaved] = useState<ReadonlySet<string>>(new Set());

  const posts = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return PICTA_POSTS;
    return PICTA_POSTS.filter((p) => `${p.user} ${p.handle} ${p.location} ${p.caption}`.toLowerCase().includes(term));
  }, [query]);

  const toggle = (set: ReadonlySet<string>, id: string, apply: (next: ReadonlySet<string>) => void) => {
    const next = new Set(set);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    apply(next);
  };

  if (!account) {
    return (
      <MonopolyLogin
        brandId="photo-social"
        name="Picta"
        title="Sign in to Picta"
        subtitle="Your photographs live in your Glasshouse account. Public, like the house."
        learnMoreText="Learn more about Picta — filters. Hiding the truth."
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
          <LogotypeView id="photo-social" kind="brand" name="Picta" palette={palette} />
        </span>
        <span className="bs-mail-search">
          <Search size={16} aria-hidden />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search photos, people, places"
            aria-label="Search photos, people, places"
          />
        </span>
      </header>

      <div className="bs-picta-stories" aria-label="Stories">
        {PICTA_STORIES.map((story) => (
          <span key={story.user} className="bs-picta-story">
            <span className="bs-picta-storyring" style={{ background: story.gradient }} aria-hidden>
              <span className="bs-gh-avatar bs-picta-storyavatar">{initials(story.user)}</span>
            </span>
            <span className="bs-picta-storyname">{story.user.split(' ')[0]}</span>
          </span>
        ))}
      </div>

      {posts.length === 0 ? (
        <p className="bs-gh-empty bs-gh-card">No photos match “{query}”. The filters are hiding something.</p>
      ) : (
        <div className="bs-picta-feed">
          {posts.map((post) => {
            const isLiked = liked.has(post.id);
            const isSaved = saved.has(post.id);
            return (
              <article key={post.id} className="bs-picta-post bs-gh-card">
                <header className="bs-picta-posthead">
                  <span className="bs-gh-avatar" aria-hidden>
                    {initials(post.user)}
                  </span>
                  <span className="bs-picta-who">
                    <strong>{post.handle}</strong>
                    <span className="bs-gh-muted">
                      <MapPin size={11} aria-hidden /> {post.location}
                    </span>
                  </span>
                </header>

                <div
                  className="bs-picta-photo"
                  style={{ background: `linear-gradient(140deg, ${post.gradient[0]}, ${post.gradient[1]})` }}
                  role="img"
                  aria-label={`Photo by ${post.user}: ${post.tag}`}
                >
                  <Camera size={34} aria-hidden />
                  <span className="bs-picta-tag">{post.tag}</span>
                </div>

                <div className="bs-picta-actions">
                  <button
                    type="button"
                    className={`bs-gh-iconbtn bs-picta-like${isLiked ? ' is-liked' : ''}`}
                    onClick={() => toggle(liked, post.id, setLiked)}
                    aria-pressed={isLiked}
                    aria-label={isLiked ? `Unlike photo by ${post.user}` : `Like photo by ${post.user}`}
                  >
                    <Heart size={18} aria-hidden />
                  </button>
                  <button
                    type="button"
                    className={`bs-gh-iconbtn bs-picta-save${isSaved ? ' is-saved' : ''}`}
                    onClick={() => toggle(saved, post.id, setSaved)}
                    aria-pressed={isSaved}
                    aria-label={isSaved ? `Remove photo by ${post.user} from saved` : `Save photo by ${post.user}`}
                  >
                    <Bookmark size={18} aria-hidden />
                  </button>
                </div>

                <p className="bs-picta-likes">{post.likes + (isLiked ? 1 : 0)} likes</p>
                <p className="bs-picta-caption">
                  <strong>{post.handle}</strong> {post.caption}
                </p>
                {post.comments.map((comment, i) => (
                  <p key={i} className="bs-picta-comment">
                    <strong>{comment.user}</strong> {comment.text}
                  </p>
                ))}
              </article>
            );
          })}
        </div>
      )}

      <button type="button" className="bs-mail-learnmore" onClick={onOpenSite}>
        Learn more about Picta — filters. Hiding the truth.
      </button>
    </div>
  );
}
