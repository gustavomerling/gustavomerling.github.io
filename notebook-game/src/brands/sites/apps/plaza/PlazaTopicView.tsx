import { useState } from 'react';
import { ArrowLeft, Clock, Eye, Lock, LockOpen, MessageSquare, Pin, Send, ThumbsUp } from 'lucide-react';
import { ClueGate } from '../../../../device/ClueGate';
import { ClueText } from '../../../../device/ClueText';
import { AccountAvatar } from '../shared/AccountAvatar';
import type { PlazaTopic } from './plazaData';

interface PlazaTopicViewProps {
  topic: PlazaTopic;
  unlocked: boolean;
  /** Opens the locked post when the code matches (handled in PlazaApp). */
  onUnlock: (topicId: string, code: string) => boolean;
  onReply: (topicId: string, body: string) => void;
  onBack: () => void;
}

/** One Forum topic: the opening post, its replies, the lock gate and the reply box. */
export function PlazaTopicView({ topic, unlocked, onUnlock, onReply, onBack }: PlazaTopicViewProps) {
  const [code, setCode] = useState('');
  const [codeError, setCodeError] = useState<string | null>(null);
  const [draft, setDraft] = useState('');
  const [liked, setLiked] = useState<ReadonlySet<string>>(new Set());

  const isLocked = !!topic.locked && !unlocked;

  const submitCode = (e: React.FormEvent) => {
    e.preventDefault();
    if (onUnlock(topic.id, code)) {
      setCode('');
      setCodeError(null);
    } else {
      setCodeError('Wrong code. Check the pinned notice at the top of Forum.');
    }
  };

  const submitReply = (e: React.FormEvent) => {
    e.preventDefault();
    const body = draft.trim();
    if (!body) return;
    onReply(topic.id, body);
    setDraft('');
  };

  const toggleLike = (id: string) =>
    setLiked((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const postMeta = (author: string, time: string) => (
    <span className="bs-plaza-post-head">
      <AccountAvatar seed={author} className="bs-plaza-avatar" />
      <span className="bs-plaza-post-author">{author}</span>
      {author === topic.author && <span className="bs-plaza-op">OP</span>}
      <span className="bs-plaza-meta">
        <span>
          <Clock size={11} aria-hidden /> {time}
        </span>
      </span>
    </span>
  );

  return (
    <div className="bs-plaza-topicview">
      <button type="button" className="bs-plaza-back" onClick={onBack}>
        <ArrowLeft size={14} aria-hidden /> Forum
      </button>

      <div className="bs-plaza-badges">
        <span className="bs-plaza-cat">{topic.category}</span>
        {topic.pinned && (
          <span className="bs-plaza-flag">
            <Pin size={11} aria-hidden /> Pinned
          </span>
        )}
        {topic.locked && (
          <span className="bs-plaza-flag is-locked">
            {unlocked ? <LockOpen size={11} aria-hidden /> : <Lock size={11} aria-hidden />}
            {unlocked ? 'Unlocked' : 'Locked post'}
          </span>
        )}
      </div>

      <article className="bs-gh-card bs-plaza-post">
        {postMeta(topic.author, topic.time)}
        <h2 className="bs-plaza-title">{topic.title}</h2>
        {isLocked ? (
          <div className="bs-plaza-gate">
            <p>{topic.teaser}</p>
            <p>
              <Lock size={13} aria-hidden /> This post is locked. Forum’s press desks open with the monthly press
              code.
            </p>
            <form className="bs-plaza-gate-row" onSubmit={submitCode}>
              <input
                type="text"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="Press code"
                aria-label="Press code"
                inputMode="numeric"
                autoComplete="off"
              />
              <button type="submit" className="bs-gh-action">
                Unlock
              </button>
            </form>
            {codeError && (
              <p className="bs-mail-error" role="alert">
                {codeError}
              </p>
            )}
            <p className="bs-plaza-gate-hint">
              Hint: the pinned notice at the top of Forum has this month’s code.
            </p>
          </div>
        ) : (
          <ClueGate itemId={topic.id}>
            {topic.body.map((paragraph, i) => <p key={i}><ClueText text={paragraph} /></p>)}
          </ClueGate>
        )}
      </article>

      {!isLocked && (
        <>
          <h3 className="bs-gh-h bs-plaza-replies-h">
            <MessageSquare size={15} aria-hidden /> Replies <span className="bs-gh-muted">({topic.thread.length})</span>
          </h3>
          <div className="bs-plaza-thread">
            {topic.thread.length === 0 ? (
              <p className="bs-gh-empty bs-gh-card">No replies yet. Nobody has taken the floor.</p>
            ) : (
              topic.thread.map((reply) => (
                <article key={reply.id} className="bs-gh-card bs-plaza-post">
                  {postMeta(reply.author, reply.time)}
                  <p>{reply.body}</p>
                  <button
                    type="button"
                    className={`bs-plaza-like${liked.has(reply.id) ? ' is-liked' : ''}`}
                    onClick={() => toggleLike(reply.id)}
                    aria-pressed={liked.has(reply.id)}
                    aria-label={`${liked.has(reply.id) ? 'Unlike' : 'Like'} reply by ${reply.author}`}
                  >
                    <ThumbsUp size={12} aria-hidden /> {(reply.likes ?? 0) + (liked.has(reply.id) ? 1 : 0)}
                  </button>
                </article>
              ))
            )}
          </div>

          <form className="bs-gh-card bs-plaza-compose" onSubmit={submitReply}>
            <textarea
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              rows={3}
              placeholder="Reply to this topic as a guest"
              aria-label="Reply to this topic"
            />
            <div className="bs-plaza-compose-row">
              <button type="submit" className="bs-gh-action" disabled={!draft.trim()}>
                <Send size={13} aria-hidden /> Post reply
              </button>
            </div>
          </form>
        </>
      )}

      <p className="bs-plaza-topicfoot bs-gh-muted">
        <Eye size={12} aria-hidden /> {topic.views.toLocaleString('en-US')} views
      </p>
    </div>
  );
}
