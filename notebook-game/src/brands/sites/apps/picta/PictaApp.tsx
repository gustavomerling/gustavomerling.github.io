import { useEffect, useMemo, useRef, useState } from 'react';
import { scrollInContainer } from '../../scrollWithinSite';
import { Bookmark, Heart, MapPin, Search, Send, X } from 'lucide-react';
import { ProcImage } from '../../../../photos/ProcImage';
import { LogotypeView } from '../../../logotypes/LogotypeView';
import { MonopolyLogin } from '../MonopolyLogin';
import { PICTA_POSTS, PICTA_STORIES, type PictaPost } from './pictaData';
import { usePublicItems } from '../../../../device/DeviceContext';
import { LIFE_PICTURES, LIFE_STORIES } from '../../../../device/publicLife';
import { AccountAvatar } from '../shared/AccountAvatar';
import { accountDisplayName } from '../shared/account';

interface PictaAppProps {
  mobile: boolean;
  /** Existing Glasshouse session skips the sign-in page (SSO). */
  sessionAccount: string | null;
  onSignIn: (email: string) => void;
  onOpenSite: () => void;
  palette: string[];
}

/** Exposure web app: stories row + photo feed with like/save behind the Glasshouse SSO. */
export function PictaApp({ mobile, sessionAccount, onSignIn, onOpenSite, palette }: PictaAppProps) {
  const [account, setAccount] = useState<string | null>(sessionAccount);
  const stories = usePublicItems(PICTA_STORIES, LIFE_STORIES);
  const [query, setQuery] = useState('');
  const [liked, setLiked] = useState<ReadonlySet<string>>(new Set());
  const [saved, setSaved] = useState<ReadonlySet<string>>(new Set());
  const [feedPosts, setFeedPosts] = useState<PictaPost[]>(usePublicItems(PICTA_POSTS, LIFE_PICTURES));
  const [viewingStory, setViewingStory] = useState<number | null>(null);
  const [commentDrafts, setCommentDrafts] = useState<Record<string, string>>({});
  const [captionDraft, setCaptionDraft] = useState('');
  const viewerRef = useRef<HTMLDivElement>(null);

  // The backdrop covers the whole app column: align the panel to the top
  // of the view on open (stories sit at the top, so this barely scrolls).
  useEffect(() => {
    if (viewingStory !== null) if (viewerRef.current) scrollInContainer(viewerRef.current, { block: 'start' });
  }, [viewingStory]);

  // Story timer: auto-advance after 5s; the last story closes instead of looping.
  useEffect(() => {
    if (viewingStory === null) return;
    const timer = setTimeout(() => {
      if (viewingStory >= stories.length - 1) setViewingStory(null);
      else setViewingStory(viewingStory + 1);
    }, 5000);
    return () => clearTimeout(timer);
  }, [viewingStory, stories.length]);

  const posts = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return feedPosts;
    return feedPosts.filter((p) => `${p.user} ${p.handle} ${p.location} ${p.caption}`.toLowerCase().includes(term));
  }, [query, feedPosts]);

  const ownName = account ? accountDisplayName(account) : 'You';
  const ownHandle = account ? `@${account.split('@')[0].trim().toLowerCase() || 'you'}` : '@you';

  const addComment = (postId: string) => {
    const text = (commentDrafts[postId] ?? '').trim();
    if (!text) return;
    setFeedPosts((prev) =>
      prev.map((p) => (p.id === postId ? { ...p, comments: [...p.comments, { user: ownHandle, text }] } : p)),
    );
    setCommentDrafts((prev) => ({ ...prev, [postId]: '' }));
  };

  const publishPhoto = () => {
    const caption = captionDraft.trim();
    if (!caption) return;
    const post: PictaPost = {
      id: `mine-${Date.now()}`,
      user: ownName,
      handle: ownHandle,
      location: 'Palm Street, corridor',
      caption,
      likes: 0,
      comments: [],
      gradient: ['#d946ef', '#86198f'],
      tag: 'You',
    };
    setFeedPosts((prev) => [post, ...prev]);
    setCaptionDraft('');
  };

  const stepStory = (delta: number) =>
    setViewingStory((current) =>
      current === null ? null : (current + delta + stories.length) % stories.length,
    );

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
        name="Exposure"
        title="Sign in to Exposure"
        subtitle="Your photographs live in your Glasshouse account. Public, like the house."
        learnMoreText="Learn more about Exposure — everyone wants it. Until it happens."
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
          <LogotypeView id="photo-social" kind="brand" name="Exposure" palette={palette} />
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
        {stories.map((story) => (
          <button
            key={story.user}
            type="button"
            className="bs-picta-story bs-picta-storybutton"
            onClick={() => setViewingStory(stories.indexOf(story))}
            aria-label={`View ${story.user}'s story`}
          >
            <span className="bs-picta-storyring" style={{ background: story.gradient }} aria-hidden>
              <ProcImage kind="avatar" seed={story.user} alt="" className="bs-gh-avatar bs-gh-avatar--img bs-picta-storyavatar" />
            </span>
            <span className="bs-picta-storyname">{story.user.split(' ')[0]}</span>
          </button>
        ))}
      </div>

      <form
        className="bs-gh-card bs-picta-composer"
        onSubmit={(e) => { e.preventDefault(); publishPhoto(); }}
      >
        <AccountAvatar seed={ownName} />
        <input
          type="text"
          value={captionDraft}
          onChange={(e) => setCaptionDraft(e.target.value)}
          placeholder="Post a photo — say something about it…"
          aria-label="Caption for your new photo post"
        />
        <button type="submit" className="bs-gh-action" disabled={!captionDraft.trim()}>
          Post photo
        </button>
      </form>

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
                  <ProcImage kind="avatar" seed={post.user} alt="" className="bs-gh-avatar bs-gh-avatar--img" />
                  <span className="bs-picta-who">
                    <strong>{post.handle}</strong>
                    <span className="bs-gh-muted">
                      <MapPin size={11} aria-hidden /> {post.location}
                    </span>
                  </span>
                </header>

                <div className="bs-picta-photo">
                  <ProcImage kind="photo" seed={post.id} alt={`Photo by ${post.user}: ${post.tag}`} />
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
                    <AccountAvatar seed={comment.user} className="bs-picta-commentavatar" />{' '}
                    <strong>{comment.user}</strong> {comment.text}
                  </p>
                ))}
                <form
                  className="bs-picta-commentform"
                  onSubmit={(e) => { e.preventDefault(); addComment(post.id); }}
                >
                  <input
                    type="text"
                    value={commentDrafts[post.id] ?? ''}
                    onChange={(e) => setCommentDrafts((prev) => ({ ...prev, [post.id]: e.target.value }))}
                    placeholder="Add a comment…"
                    aria-label={`Comment on ${post.user}'s photo`}
                  />
                  <button type="submit" className="bs-gh-iconbtn" disabled={!(commentDrafts[post.id] ?? '').trim()} aria-label="Post comment">
                    <Send size={15} aria-hidden />
                  </button>
                </form>
              </article>
            );
          })}
        </div>
      )}

      {viewingStory !== null && (
        <div
          className="bs-picta-viewer"
          role="dialog"
          aria-modal="true"
          aria-label={`${stories[viewingStory].user}'s story`}
          onClick={(e) => { if (e.target === e.currentTarget) setViewingStory(null); }}
        >
          <div className="bs-picta-viewerpanel" ref={viewerRef}>
            <div className="bs-picta-storymedia">
              <ProcImage kind="photo" seed={`story:${stories[viewingStory].user}`} alt={`${stories[viewingStory].user}'s story photo`} />
              <button type="button" className="bs-picta-tapzone is-left" onClick={() => stepStory(-1)} aria-label="Previous story" />
              <button type="button" className="bs-picta-tapzone is-right" onClick={() => stepStory(1)} aria-label="Next story" />
              <div className="bs-picta-storybars" aria-hidden>
                {stories.map((story, i) => (
                  <span key={story.user} className={`bs-picta-storybar${i < viewingStory ? ' is-done' : ''}${i === viewingStory ? ' is-current' : ''}`}>
                    {i === viewingStory && <i key={viewingStory} />}
                  </span>
                ))}
              </div>
              <header className="bs-picta-storyhead">
                <AccountAvatar seed={stories[viewingStory].user} className="bs-picta-commentavatar" />
                <strong>{stories[viewingStory].user}</strong>
                <span>5h</span>
                <button type="button" className="bs-picta-storyclose" onClick={() => setViewingStory(null)} aria-label="Close story">
                  <X size={18} aria-hidden />
                </button>
              </header>
              <p className="bs-picta-storyfoot">Seen by everyone, saved by nobody.</p>
            </div>
          </div>
        </div>
      )}

      <button type="button" className="bs-mail-learnmore" onClick={onOpenSite}>
        Learn more about Exposure — everyone wants it. Until it happens.
      </button>
    </div>
  );
}
