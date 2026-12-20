import { useMemo, useState } from 'react';
import { ArrowLeft, Search, Send } from 'lucide-react';
import { LogotypeView } from '../../../logotypes/LogotypeView';
import { MonopolyLogin } from '../MonopolyLogin';
import { CHATTO_CONVERSATIONS, type Conversation } from './chattoData';

interface ChattoAppProps {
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

/** Chatto web app: conversation list + chat pane behind the Glasshouse SSO. */
export function ChattoApp({ mobile, sessionAccount, onSignIn, onOpenSite, palette }: ChattoAppProps) {
  const [account, setAccount] = useState<string | null>(sessionAccount);
  const [conversations, setConversations] = useState<Conversation[]>(CHATTO_CONVERSATIONS);
  const [activeId, setActiveId] = useState<string | null>(mobile ? null : CHATTO_CONVERSATIONS[0].id);
  const [query, setQuery] = useState('');
  const [draft, setDraft] = useState('');

  const visible = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return conversations;
    return conversations.filter((c) =>
      `${c.name} ${c.messages.map((m) => m.text).join(' ')}`.toLowerCase().includes(term),
    );
  }, [conversations, query]);

  const active = conversations.find((c) => c.id === activeId) ?? null;

  const open = (id: string) => {
    setActiveId(id);
    setConversations((prev) => prev.map((c) => (c.id === id ? { ...c, unread: 0 } : c)));
  };

  const send = () => {
    const text = draft.trim();
    if (!text || !active) return;
    setConversations((prev) =>
      prev.map((c) =>
        c.id === active.id
          ? { ...c, messages: [...c.messages, { from: 'me' as const, text, time: 'now' }] }
          : c,
      ),
    );
    setDraft('');
  };

  if (!account) {
    return (
      <MonopolyLogin
        brandId="messaging"
        name="Chatto"
        title="Sign in to Chatto"
        subtitle="Your conversations live in your Glasshouse account. Seen by everyone."
        learnMoreText="Learn more about Chatto — chatting. To nobody."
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

  const list = (
    <nav className="bs-chatto-list bs-gh-card" aria-label="Conversations">
      {visible.length === 0 ? (
        <p className="bs-gh-empty">No conversation matches “{query}”.</p>
      ) : (
        visible.map((conversation) => {
          const last = conversation.messages[conversation.messages.length - 1];
          return (
            <button
              key={conversation.id}
              type="button"
              className={`bs-chatto-row${conversation.id === activeId ? ' is-active' : ''}`}
              onClick={() => open(conversation.id)}
              aria-current={conversation.id === activeId ? 'true' : undefined}
            >
              <span className="bs-gh-avatar" aria-hidden>
                {initials(conversation.name)}
                {conversation.online && <span className="bs-chatto-dot" />}
              </span>
              <span className="bs-chatto-rowtext">
                <span className="bs-chatto-rowtop">
                  <strong>{conversation.name}</strong>
                  <span className="bs-chatto-time">{last?.time}</span>
                </span>
                <span className="bs-chatto-note">{conversation.note}</span>
                <span className="bs-chatto-last">{last?.text}</span>
              </span>
              {conversation.unread > 0 && <span className="bs-mail-badge">{conversation.unread}</span>}
            </button>
          );
        })
      )}
    </nav>
  );

  const pane = active ? (
    <section className="bs-chatto-pane bs-gh-card" aria-label={`Conversation with ${active.name}`}>
      <header className="bs-chatto-panehead">
        {mobile && (
          <button type="button" className="bs-gh-iconbtn" onClick={() => setActiveId(null)} aria-label="Back to conversations">
            <ArrowLeft size={16} aria-hidden />
          </button>
        )}
        <span>
          <strong>{active.name}</strong>
          <span className="bs-chatto-note">{active.note}</span>
        </span>
      </header>

      <div className="bs-chatto-messages">
        {active.messages.map((message, i) => (
          <div key={i} className={`bs-chatto-bubblewrap is-${message.from}`}>
            <p className="bs-chatto-bubble">{message.text}</p>
            <span className="bs-chatto-bubblemeta">
              {message.time}
              {message.from === 'me' ? ' · Seen by everyone' : ''}
            </span>
          </div>
        ))}
      </div>

      <form
        className="bs-chatto-composer"
        onSubmit={(e) => {
          e.preventDefault();
          send();
        }}
      >
        <input
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Message…"
          aria-label="Message"
        />
        <button type="submit" className="bs-chatto-send" disabled={!draft.trim()} aria-label="Send message">
          <Send size={16} aria-hidden />
        </button>
      </form>
    </section>
  ) : (
    <p className="bs-gh-empty bs-gh-card">Pick a conversation. The others can see you pick it.</p>
  );

  return (
    <div className={`bs-gh${mobile ? ' bs-gh--mobile-solo' : ''}`}>
      <header className="bs-gh-head">
        <span className="bs-gh-logo">
          <LogotypeView id="messaging" kind="brand" name="Chatto" palette={palette} />
        </span>
        <span className="bs-mail-search">
          <Search size={16} aria-hidden />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search conversations"
            aria-label="Search conversations"
          />
        </span>
      </header>

      {mobile ? (
        active ? pane : list
      ) : (
        <div className="bs-chatto-body">
          {list}
          {pane}
        </div>
      )}

      <button type="button" className="bs-mail-learnmore" onClick={onOpenSite}>
        Learn more about Chatto — chatting. To nobody.
      </button>
    </div>
  );
}
