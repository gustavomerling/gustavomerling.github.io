import { useMemo, useState } from 'react';
import { Clock, Eye, Lock, MessageSquare, Pin, Search } from 'lucide-react';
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
}

/** Plaza web app: Daily Leak's public forum. No login; locked posts open with the press code. */
export function PlazaApp({ mobile, onOpenSite, palette }: PlazaAppProps) {
  const [topics, setTopics] = useState<PlazaTopic[]>(PLAZA_TOPICS);
  const [unlocked, setUnlocked] = useState<ReadonlySet<string>>(new Set());
  const [activeId, setActiveId] = useState<string | null>(null);
  const [category, setCategory] = useState<'All' | PlazaCategory>('All');
  const [query, setQuery] = useState('');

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

  const active = topics.find((t) => t.id === activeId) ?? null;

  const unlock = (topicId: string, code: string): boolean => {
    if (code.trim().toLowerCase() !== PLAZA_PRESS_CODE) return false;
    setUnlocked((prev) => new Set(prev).add(topicId));
    return true;
  };

  const reply = (topicId: string, body: string) => {
    setTopics((prev) =>
      prev.map((t) =>
        t.id === topicId
          ? { ...t, thread: [...t.thread, { id: `r${Date.now()}`, author: 'guest', time: 'now', body }] }
          : t,
      ),
    );
  };

  return (
    <div className={`bs-gh bs-plaza${mobile ? ' bs-gh--mobile' : ''}`}>
      <header className="bs-gh-head">
        <span className="bs-gh-logo">
          <LogotypeView id="forum" kind="brand" name="Plaza" palette={palette} />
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
          <p className="bs-plaza-tagline">The square belongs to readers. Posts. Ignored.</p>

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
        Learn more about Plaza — posts. Ignored.
      </button>
    </div>
  );
}
