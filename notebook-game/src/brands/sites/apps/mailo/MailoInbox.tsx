import { useMemo, useState } from 'react';
import { ArrowLeft, Search } from 'lucide-react';
import { LogotypeView } from '../../../logotypes/LogotypeView';
import { MAIL_FOLDERS, MAIL_MESSAGES, type MailFolderId } from './mailoData';

interface MailoInboxProps {
  mobile: boolean;
  palette: string[];
}

/** Mailo inbox: folders, searchable message list and reading pane. */
export function MailoInbox({ mobile, palette }: MailoInboxProps) {
  const [folderId, setFolderId] = useState<MailFolderId>('inbox');
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [readIds, setReadIds] = useState<ReadonlySet<string>>(new Set());

  const unreadIn = (folder: MailFolderId) =>
    MAIL_MESSAGES.filter((m) => m.folder === folder && m.unread && !readIds.has(m.id)).length;

  const visible = useMemo(() => {
    const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
    return MAIL_MESSAGES.filter((m) => {
      if (m.folder !== folderId) return false;
      if (terms.length === 0) return true;
      const hay = `${m.from} ${m.subject} ${m.body.join(' ')}`.toLowerCase();
      return terms.some((t) => hay.includes(t));
    });
  }, [folderId, query]);

  const selected = MAIL_MESSAGES.find((m) => m.id === selectedId) ?? null;

  const open = (id: string) => {
    setSelectedId(id);
    setReadIds((prev) => new Set(prev).add(id));
  };

  return (
    <div className={`bs-mail${mobile ? ' bs-mail--mobile' : ''}`}>
      <header className="bs-mail-head">
        <span className="bs-mail-logo">
          <LogotypeView id="email" kind="brand" name="Mailo" palette={palette} />
        </span>
        <span className="bs-mail-search">
          <Search size={16} aria-hidden />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search mail"
            aria-label="Search mail"
          />
        </span>
      </header>

      {selected ? (
        <article className="bs-mail-read">
          <button type="button" className="bs-mail-backlink" onClick={() => setSelectedId(null)}>
            <ArrowLeft size={13} aria-hidden /> All mail
          </button>
          <h2>{selected.subject}</h2>
          <p className="bs-mail-read-meta">
            From <strong>{selected.from}</strong> · {selected.time}
          </p>
          {selected.body.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </article>
      ) : (
        <>
          <div className="bs-mail-body">
            <nav className="bs-mail-folders" aria-label="Mail folders">
              {MAIL_FOLDERS.map((folder) => {
                const unread = unreadIn(folder.id);
                return (
                  <button
                    key={folder.id}
                    type="button"
                    className={`bs-mail-folder${folder.id === folderId ? ' is-active' : ''}`}
                    onClick={() => setFolderId(folder.id)}
                    aria-current={folder.id === folderId ? 'true' : undefined}
                  >
                    <span>{folder.label}</span>
                    {unread > 0 && <span className="bs-mail-badge">{unread}</span>}
                  </button>
                );
              })}
            </nav>

            {visible.length === 0 ? (
              <p className="bs-mail-empty">No mail matches “{query}” in this folder.</p>
            ) : (
              <ul className="bs-mail-list">
                {visible.map((message) => {
                  const unread = message.unread && !readIds.has(message.id);
                  return (
                    <li key={message.id}>
                      <button
                        type="button"
                        className={`bs-mail-row${unread ? ' is-unread' : ''}`}
                        onClick={() => open(message.id)}
                      >
                        <span className="bs-mail-row-top">
                          <span className="bs-mail-from">{message.from}</span>
                          <span className="bs-mail-time">{message.time}</span>
                        </span>
                        <span className="bs-mail-subject">{message.subject}</span>
                        <span className="bs-mail-preview">{message.body[0]}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </>
      )}
    </div>
  );
}
