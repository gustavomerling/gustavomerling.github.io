import { useEffect, useMemo, useState } from 'react';
import { Clock, Eye, Lock, MessageSquare, Pin, Plus, Search } from 'lucide-react';
import { useDeviceItems } from '../../../../device/DeviceContext';
import { AccountAvatar } from '../shared/AccountAvatar';
import { accountDisplayName, rememberedAccountEmail } from '../shared/account';
import { LogotypeView } from '../../../logotypes/LogotypeView';
import { PlazaTopicView } from './PlazaTopicView';
import {
  PLAZA_CATEGORIES,
  PLAZA_PRESS_CODE,
  PLAZA_TOPICS,
  type PlazaCategory,
  type PlazaTopic,
} from './plazaData';

interface PlazaAppProps {
  mobile: boolean;
  onOpenSite: () => void;
  palette: string[];
  /** Deep link from Search Party: open this topic on mount / when the nonce changes. */
  initialTopicId?: string | null;
  initialPostNonce?: number | null;
}

/** Forum web app: Daily Leak's public forum. No login; locked posts open with the press code. */
export function PlazaApp({ mobile, onOpenSite, palette, initialTopicId, initialPostNonce }: PlazaAppProps) {
  const [topics, setTopics] = useState<PlazaTopic[]>(useDeviceItems('topics', PLAZA_TOPICS));
  const [unlocked, setUnlocked] = useState<ReadonlySet<string>>(new Set());
  const [activeId, setActiveId] = useState<string | null>(null);
  const [category, setCategory] = useState<'All' | PlazaCategory>('All');
  const [query, setQuery] = useState('');
  const [composing, setComposing] = useState(false);
  const [newCategory, setNewCategory] = useState<PlazaCategory>('City');
  const [newTitle, setNewTitle] = useState('');
  const [newBody, setNewBody] = useState('');
  const [newError, setNewError] = useState<string | null>(null);

  const term = query.trim().toLowerCase();
  const visible = useMemo(
    () =>
      topics.filter((t) => {
        const inCategory = category === 'All' || t.category === category;
        const inSearch =
          !term ||
          `${t.title} ${t.teaser} ${t.author} ${t.category} ${t.body.join(' ')}`
            .toLowerCase()
            .includes(term);
        return inCategory && inSearch;
      }),
    [topics, category, term],
  );

  useEffect(() => {
    if (initialPostNonce && initialTopicId) {
      setActiveId(initialTopicId);
      setCategory('All');
      setQuery('');
    }
  }, [initialPostNonce, initialTopicId]);

  const active = topics.find((t) => t.id === activeId) ?? null;

  const unlock = (topicId: string, code: string): boolean => {
    if (code.trim().toLowerCase() !== PLAZA_PRESS_CODE) return false;
    setUnlocked((prev) => new Set(prev).add(topicId));
    return true;
  };

  const guestName = (() => {
    try {
      const name = localStorage.getItem('notebook-game-player-name');
      return name ? accountDisplayName(rememberedAccountEmail('forum.leak')) : 'guest';
    } catch {
      return 'guest';
    }
  })();

  const reply = (topicId: string, body: string) => {
    setTopics((prev) =>
      prev.map((t) =>
        t.id === topicId
          ? { ...t, thread: [...t.thread, { id: `r${Date.now()}`, author: guestName, time: 'now', body, likes: 0 }] }
          : t,
      ),
    );
  };

  const submitTopic = (e: React.FormEvent) => {
    e.preventDefault();
    if (newTitle.trim().length < 4 || newBody.trim().length < 10) {
      setNewError('Give the topic a title (4+ characters) and a body (10+ characters).');
      return;
    }
    const topic: PlazaTopic = {
      id: `t-${Date.now()}`,
      category: newCategory,
      title: newTitle.trim(),
      author: guestName,
      time: 'now',
      views: 1,
      teaser: newBody.trim().split('\n')[0].slice(0, 90),
      body: [newBody.trim()],
      thread: [],
    };
    setTopics((prev) => [topic, ...prev]);
    setActiveId(topic.id);
    setComposing(false);
    setNewTitle('');
    setNewBody('');
    setNewError(null);
    setCategory('All');
    setQuery('');
  };

  return (
    <div className={`bs-gh bs-plaza${mobile ? ' bs-gh--mobile' : ''}`}>
      <header className="bs-gh-head">
        <span className="bs-gh-logo">
          <LogotypeView id="forum" kind="brand" name="Forum" palette={palette} />
        </span>
        <span className="bs-mail-search">
          <Search size={16} aria-hidden />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search topics"
            aria-label="Search topics"
          />
        </span>
      </header>

      {active ? (
        <PlazaTopicView
          topic={active}
          unlocked={unlocked.has(active.id)}
          onUnlock={unlock}
          onReply={reply}
          onBack={() => setActiveId(null)}
        />
      ) : (
        <>
          <p className="bs-plaza-tagline">The square belongs to readers. Anonymous. Supposedly.</p>

          <div className="bs-plaza-newrow">
            <button type="button" className="bs-gh-action" onClick={() => setComposing((v) => !v)}>
              <Plus size={14} aria-hidden /> New topic
            </button>
          </div>
          {composing && (
            <form className="bs-gh-card bs-plaza-compose bs-plaza-newtopic" onSubmit={submitTopic} noValidate>
              <label className="bs-rep-field">
                <span>Category</span>
                <select value={newCategory} onChange={(e) => setNewCategory(e.target.value as PlazaCategory)}>
                  {PLAZA_CATEGORIES.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </label>
              <label className="bs-rep-field">
                <span>Title</span>
                <input type="text" value={newTitle} onChange={(e) => setNewTitle(e.target.value)} placeholder="What should the square know?" />
              </label>
              <label className="bs-rep-field">
                <span>Body</span>
                <textarea value={newBody} onChange={(e) => setNewBody(e.target.value)} rows={4} placeholder="Write it like you mean it. The square is listening." />
              </label>
              {newError && <p className="bs-mail-error" role="alert">{newError}</p>}
              <div className="bs-plaza-compose-row">
                <button type="submit" className="bs-gh-action">Post topic</button>
              </div>
            </form>
          )}
          <div className="bs-plaza-chips" role="group" aria-label="Categories">
            {(['All', ...PLAZA_CATEGORIES] as const).map((c) => (
              <button
                key={c}
                type="button"
                className={`bs-gh-pillbtn${category === c ? ' is-on' : ''}`}
                onClick={() => setCategory(c)}
                aria-pressed={category === c}
              >
                {c}
              </button>
            ))}
          </div>

          {visible.length === 0 ? (
            <p className="bs-gh-empty bs-gh-card">No topics match “{query}”. Silence, briefly.</p>
          ) : (
            <div className="bs-plaza-list">
              {visible.map((t) => {
                const isLocked = !!t.locked && !unlocked.has(t.id);
                return (
                  <button
                    key={t.id}
                    type="button"
                    className="bs-gh-card bs-plaza-topic"
                    onClick={() => setActiveId(t.id)}
                    aria-label={`${t.title}${isLocked ? ', locked post' : ''}`}
                  >
                    <span className="bs-plaza-badges">
                      <span className="bs-plaza-cat">{t.category}</span>
                      {t.pinned && (
                        <span className="bs-plaza-flag">
                          <Pin size={11} aria-hidden /> Pinned
                        </span>
                      )}
                      {t.locked && (
                        <span className="bs-plaza-flag is-locked">
                          <Lock size={11} aria-hidden /> {isLocked ? 'Locked' : 'Unlocked'}
                        </span>
                      )}
                    </span>
                    <h3>{t.title}</h3>
                    <p className="bs-plaza-teaser">{t.teaser}</p>
                    <span className="bs-plaza-meta">
                      <AccountAvatar seed={t.author} className="bs-plaza-avatar" />
                      <span>{t.author}</span>
                      <span>
                        <Clock size={11} aria-hidden /> {t.time}
                      </span>
                      <span>
                        <MessageSquare size={11} aria-hidden /> {t.thread.length}
                      </span>
                      <span>
                        <Eye size={11} aria-hidden /> {t.views.toLocaleString('en-US')}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </>
      )}

      <button type="button" className="bs-mail-learnmore" onClick={onOpenSite}>
        Learn more about Forum — anonymous. Supposedly.
      </button>
    </div>
  );
}
