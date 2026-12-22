import { useMemo, useState } from 'react';
import { Archive, ArrowLeft, Download, MailOpen, Paperclip, Reply, Search, Send, ShieldAlert } from 'lucide-react';
import { LogotypeView } from '../../../logotypes/LogotypeView';
import { ProcImage } from '../../../../photos/ProcImage';
import { ClueGate } from '../../../../device/ClueGate';
import { ClueText } from '../../../../device/ClueText';
import { useDeviceItems } from '../../../../device/DeviceContext';
import { AccountAvatar } from '../shared/AccountAvatar';
import { accountDisplayName } from '../shared/account';
import { MAIL_FOLDERS, MAIL_MESSAGES, type MailFolderId, type MailMessage } from './mailoData';

interface MailoInboxProps {
  mobile: boolean;
  palette: string[];
  /** Signed-in account email; replies are sent from its display name. */
  account?: string | null;
}

/** LeMail inbox: folders, searchable message list, reading pane with attachment preview, reply/archive actions. */
export function MailoInbox({ mobile, palette, account }: MailoInboxProps) {
  const [messages, setMessages] = useState<MailMessage[]>(useDeviceItems('mail', MAIL_MESSAGES));
  const [folderId, setFolderId] = useState<MailFolderId>('inbox');
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [readIds, setReadIds] = useState<ReadonlySet<string>>(new Set());
  const [replying, setReplying] = useState(false);
  const [replyDraft, setReplyDraft] = useState('');
  const [downloaded, setDownloaded] = useState<ReadonlySet<string>>(new Set());
  const [notice, setNotice] = useState<string | null>(null);

  const ownName = account ? accountDisplayName(account) : 'You';

  const unreadIn = (folder: MailFolderId) =>
    messages.filter((m) => m.folder === folder && m.unread && !readIds.has(m.id)).length;

  const visible = useMemo(() => {
    const term = query.toLowerCase();
    return messages.filter((m) => {
      if (m.folder !== folderId) return false;
      if (!term) return true;
      const hay = `${m.from} ${m.subject} ${m.body.join(' ')} ${m.attachment ?? ''}`.toLowerCase();
      return hay.includes(term);
    });
  }, [messages, folderId, query]);

  const selected = messages.find((m) => m.id === selectedId) ?? null;

  const open = (id: string) => {
    setSelectedId(id);
    setReadIds((prev) => new Set(prev).add(id));
    setReplying(false);
    setReplyDraft('');
    setNotice(null);
  };

  const moveTo = (id: string, folder: MailFolderId, message: string) => {
    setMessages((prev) => prev.map((m) => (m.id === id ? { ...m, folder } : m)));
    setSelectedId(null);
    setNotice(message);
  };

  const markUnread = (id: string) => {
    setReadIds((prev) => {
      const next = new Set(prev);
      next.delete(id);
      return next;
    });
    setMessages((prev) => prev.map((m) => (m.id === id ? { ...m, unread: true } : m)));
    setSelectedId(null);
  };

  const sendReply = () => {
    const text = replyDraft.trim();
    if (!text || !selected) return;
    setMessages((prev) => [
      {
        id: `sent-${Date.now()}`,
        folder: 'sent',
        from: ownName,
        subject: selected.subject.startsWith('Re:') ? selected.subject : `Re: ${selected.subject}`,
        time: 'now',
        body: [text],
      },
      ...prev,
    ]);
    setReplying(false);
    setReplyDraft('');
    setNotice(`Reply sent to ${selected.from}.`);
    setSelectedId(null);
    setFolderId('sent');
  };

  return (
    <div className={`bs-mail${mobile ? ' bs-mail--mobile' : ''}`}>
      <header className="bs-mail-head">
        <span className="bs-mail-logo">
          <LogotypeView id="email" kind="brand" name="LeMail" palette={palette} />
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

      {notice && !selected && (
        <p className="bs-mail-notice" role="status">{notice}</p>
      )}

      {selected ? (
        <article className="bs-mail-read">
          <button type="button" className="bs-mail-backlink" onClick={() => setSelectedId(null)}>
            <ArrowLeft size={14} aria-hidden /> All mail
          </button>
          <h2>{selected.subject}</h2>
          <p className="bs-mail-read-meta">
            <AccountAvatar seed={selected.from} className="bs-mail-senderavatar" /> From <strong>{selected.from}</strong> · {selected.time}
          </p>
          <ClueGate itemId={selected.id}>
            {selected.body.map((paragraph, i) => (
              <p key={i}><ClueText text={paragraph} /></p>
            ))}
          </ClueGate>

          {selected.attachment && (
            <div className="bs-mail-attachment">
              <span className="bs-mail-attachmentthumb" aria-hidden>
                <ProcImage kind="photo" seed={`attachment:${selected.id}`} alt="" />
              </span>
              <span className="bs-mail-attachmentmeta">
                <strong><Paperclip size={13} aria-hidden /> {selected.attachment}</strong>
                <span>Attached document preview</span>
              </span>
              <button
                type="button"
                className="bs-gh-action is-outline"
                disabled={downloaded.has(selected.id)}
                onClick={() => setDownloaded((prev) => new Set(prev).add(selected.id))}
              >
                <Download size={14} aria-hidden /> {downloaded.has(selected.id) ? 'Downloaded' : 'Download'}
              </button>
            </div>
          )}

          <div className="bs-mail-actions">
            <button type="button" className="bs-gh-action" onClick={() => setReplying((v) => !v)}>
              <Reply size={14} aria-hidden /> Reply
            </button>
            <button type="button" className="bs-gh-action is-outline" onClick={() => moveTo(selected.id, 'archive', 'Archived. It will keep outliving the inbox.')}>
              <Archive size={14} aria-hidden /> Archive
            </button>
            <button type="button" className="bs-gh-action is-outline" onClick={() => markUnread(selected.id)}>
              <MailOpen size={14} aria-hidden /> Mark unread
            </button>
            {selected.folder === 'inbox' && (
              <button type="button" className="bs-gh-action is-outline" onClick={() => moveTo(selected.id, 'spam', 'Reported as spam and moved to Spam.')}>
                <ShieldAlert size={14} aria-hidden /> Report spam
              </button>
            )}
          </div>

          {replying && (
            <form
              className="bs-mail-replybox"
              onSubmit={(e) => { e.preventDefault(); sendReply(); }}
            >
              <label className="bs-rep-field">
                <span>Reply to {selected.from} as {ownName}</span>
                <textarea
                  value={replyDraft}
                  onChange={(e) => setReplyDraft(e.target.value)}
                  rows={3}
                  placeholder="Write the reply…"
                  autoFocus
                />
              </label>
              <button type="submit" className="bs-gh-action" disabled={!replyDraft.trim()}>
                <Send size={14} aria-hidden /> Send reply
              </button>
            </form>
          )}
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

            <div className="bs-mail-list">
              {visible.length === 0 ? (
                <p className="bs-mail-empty">{query ? `No mail matches “${query}” in this folder.` : 'Nothing in this folder.'}</p>
              ) : (
                visible.map((message) => {
                  const unread = message.unread && !readIds.has(message.id);
                  return (
                    <button
                      key={message.id}
                      type="button"
                      className={`bs-mail-row${unread ? ' is-unread' : ''}`}
                      onClick={() => open(message.id)}
                    >
                      <span className="bs-mail-row-top">
                        <AccountAvatar seed={message.from} className="bs-mail-senderavatar" />
                        <span className="bs-mail-from">{message.from}</span>
                        {message.attachment && <Paperclip size={12} aria-hidden className="bs-mail-clip" />}
                        <span className="bs-mail-time">{message.time}</span>
                      </span>
                      <span className="bs-mail-subject">{message.subject}</span>
                      <span className="bs-mail-preview">{message.body[0]}</span>
                    </button>
                  );
                })
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
