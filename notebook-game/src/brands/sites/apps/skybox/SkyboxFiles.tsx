import { useEffect, useMemo, useRef, useState } from 'react';
import { scrollInContainer } from '../../scrollWithinSite';
import { Archive, ChevronRight, FileText, FileType2, Folder, Image as ImageIcon, Lock, Search, Users, X } from 'lucide-react';
import { LogotypeView } from '../../../logotypes/LogotypeView';
import { ClueGate } from '../../../../device/ClueGate';
import { ClueText } from '../../../../device/ClueText';
import { useDeviceItems } from '../../../../device/DeviceContext';
import { useClueLocked } from '../../../../device/useClue';
import { SKY_ITEMS, type SkyItem } from './skyboxData';
import { ProcImage } from '../../../../photos/ProcImage';

interface SkyboxFilesProps {
  mobile: boolean;
  palette: string[];
}

type View =
  | { kind: 'path'; path: string }
  | { kind: 'all' }
  | { kind: 'shared' }
  | { kind: 'restricted' };

const KIND_ICON = {
  folder: Folder,
  text: FileText,
  pdf: FileType2,
  archive: Archive,
  image: ImageIcon,
} as const;

/** Legacy Cloud file browser: folders, file cards, preview and locked files. */
export function SkyboxFiles({ mobile, palette }: SkyboxFilesProps) {
  const all = useDeviceItems('cloud', SKY_ITEMS);
  const clueLocked = useClueLocked();
  const [view, setView] = useState<View>({ kind: 'path', path: '' });
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [unlocked, setUnlocked] = useState<ReadonlySet<string>>(new Set());
  const [unlockDraft, setUnlockDraft] = useState('');
  const [unlockError, setUnlockError] = useState<string | null>(null);
  const panelRef = useRef<HTMLElement>(null);

  // Bring the modal panel to the top of the view when a file opens.
  useEffect(() => {
    if (selectedId) if (panelRef.current) scrollInContainer(panelRef.current, { block: 'start' });
  }, [selectedId]);

  const items = useMemo(() => {
    const base = (() => {
      switch (view.kind) {
        case 'path':
          return all.filter((item) => item.path === view.path);
        case 'all':
          return all.filter((item) => item.kind !== 'folder');
        case 'shared':
          return all.filter((item) => item.sharedBy);
        case 'restricted':
          return all.filter((item) => item.locked || clueLocked(item.id));
      }
    })();
    const term = query.trim().toLowerCase();
    // Searching looks across the whole account, not just the current folder.
    return term
      ? all.filter((item) => item.kind !== 'folder' && item.name.toLowerCase().includes(term))
      : base;
  }, [all, view, query, clueLocked]);

  const selected = all.find((item) => item.id === selectedId) ?? null;
  const restrictedCount = all.filter((item) => item.locked || clueLocked(item.id)).length;

  const openFolder = (item: SkyItem) => {
    const path = item.path === '' ? item.name : `${item.path}/${item.name}`;
    setView({ kind: 'path', path });
    setSelectedId(null);
  };

  const openItem = (item: SkyItem) => {
    if (item.kind === 'folder') {
      openFolder(item);
      return;
    }
    setSelectedId(item.id);
    setUnlockDraft('');
    setUnlockError(null);
  };

  const tryUnlock = () => {
    if (!selected) return;
    if (unlockDraft.trim().length < 4) {
      setUnlockError('Enter the file password (at least 4 characters).');
      return;
    }
    setUnlockError(null);
    setUnlocked((prev) => new Set(prev).add(selected.id));
  };

  const crumbs =
    view.kind === 'path' && view.path !== ''
      ? view.path.split('/')
      : [];

  const navButton = (label: string, active: boolean, onClick: () => void, badge?: number) => (
    <button
      key={label}
      type="button"
      className={`bs-sky-navbtn${active ? ' is-active' : ''}`}
      onClick={onClick}
      aria-current={active ? 'true' : undefined}
    >
      <span>{label}</span>
      {badge !== undefined && <span className="bs-mail-badge">{badge}</span>}
    </button>
  );

  return (
    <div className={`bs-sky${mobile ? ' bs-sky--mobile' : ''}`}>
      <header className="bs-sky-head">
        <span className="bs-sky-brand">
          <span className="bs-sky-logo">
            <LogotypeView id="cloud" kind="brand" name="Legacy Cloud" palette={palette} />
          </span>
        </span>
        <span className="bs-mail-search">
          <Search size={16} aria-hidden />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search files"
            aria-label="Search files"
          />
        </span>
        <span className="bs-sky-crumb" aria-label="Current folder">
          {crumbs.map((segment, i) => (
            <span key={i} className="bs-sky-crumbpart">
              <ChevronRight size={12} aria-hidden />
              <button
                type="button"
                className="bs-sky-crumbbtn"
                onClick={() => {
                  setView({ kind: 'path', path: crumbs.slice(0, i + 1).join('/') });
                  setSelectedId(null);
                }}
              >
                {segment}
              </button>
            </span>
          ))}
        </span>
      </header>

      <div className="bs-sky-body">
        <nav className="bs-sky-nav" aria-label="Legacy Cloud views">
          {navButton('Files', view.kind === 'path' && view.path === '', () => {
            setView({ kind: 'path', path: '' });
            setSelectedId(null);
          })}
          {navButton('All files', view.kind === 'all', () => {
            setView({ kind: 'all' });
            setSelectedId(null);
          })}
          {navButton('Shared with me', view.kind === 'shared', () => {
            setView({ kind: 'shared' });
            setSelectedId(null);
          })}
          {navButton('Restricted', view.kind === 'restricted', () => {
            setView({ kind: 'restricted' });
            setSelectedId(null);
          }, restrictedCount)}
        </nav>

        <div className="bs-sky-main">
          {items.length === 0 ? (
            <p className="bs-sky-empty">
              {query.trim() ? `No files match “${query.trim()}”.` : 'This folder is empty — or already forgotten.'}
            </p>
          ) : (
            <ul className="bs-sky-grid">
              {items.map((item) => {
                const Icon = KIND_ICON[item.kind];
                const isLocked = clueLocked(item.id) || (item.locked && !unlocked.has(item.id));
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      className={`bs-sky-file${item.id === selectedId ? ' is-selected' : ''}`}
                      onClick={() => openItem(item)}
                      aria-label={isLocked ? `${item.name}, locked` : item.name}
                    >
                      {item.kind === 'image' && !isLocked ? (
                        <span className="bs-sky-thumb" aria-hidden>
                          <ProcImage kind="photo" seed={item.id} alt="" />
                        </span>
                      ) : (
                        <span className="bs-sky-file-icon">
                          <Icon size={22} aria-hidden />
                        </span>
                      )}
                      <span className="bs-sky-file-name">{item.name}</span>
                      <span className="bs-sky-file-meta">
                        {item.size} · {item.modified}
                        {item.sharedBy && (
                          <>
                            {' · '}
                            <Users size={11} aria-hidden /> {item.sharedBy}
                          </>
                        )}
                      </span>
                      {isLocked && (
                        <span className="bs-sky-lockbadge">
                          <Lock size={11} aria-hidden /> Locked
                        </span>
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
          )}

          {selected && (
            <div
              className="bs-file-modal"
              role="dialog"
              aria-modal="true"
              aria-label={`${selected.name} preview`}
              onClick={(e) => { if (e.target === e.currentTarget) setSelectedId(null); }}
            >
            <section ref={panelRef} className="bs-sky-preview bs-file-modalpanel" aria-live="polite">
              <button type="button" className="bs-file-close" onClick={() => setSelectedId(null)} aria-label="Close preview">
                <X size={16} aria-hidden />
              </button>
              <h3>{selected.name}</h3>
              <p className="bs-sky-preview-meta">
                {selected.size} · modified {selected.modified}
                {selected.sharedBy && ` · shared by ${selected.sharedBy}`}
              </p>
              {selected.locked && !unlocked.has(selected.id) ? (
                <div className="bs-sky-unlock">
                  <p>
                    <Lock size={14} aria-hidden /> This file requires a password to open.
                  </p>
                  <div className="bs-sky-unlockrow">
                    <input
                      type="password"
                      value={unlockDraft}
                      onChange={(e) => setUnlockDraft(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && tryUnlock()}
                      placeholder="File password"
                      aria-label="File password"
                    />
                    <button type="button" onClick={tryUnlock}>
                      Unlock
                    </button>
                  </div>
                  {unlockError && (
                    <p className="bs-mail-error" role="alert">
                      {unlockError}
                    </p>
                  )}
                </div>
              ) : selected.kind === 'archive' ? (
                <ul className="bs-sky-contents">
                  {selected.contents?.map((line) => <li key={line}>{line}</li>)}
                </ul>
              ) : selected.kind === 'image' ? (
                <div className="bs-sky-image">
                  <ProcImage kind="photo" seed={selected.id} alt={`Preview of ${selected.name}`} />
                </div>
              ) : null}
              {(!selected.locked || unlocked.has(selected.id)) && (
                <ClueGate key={selected.id} itemId={selected.id}>
                  {selected.body?.map((paragraph, i) => <p key={i}><ClueText text={paragraph} /></p>)}
                </ClueGate>
              )}
            </section>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
