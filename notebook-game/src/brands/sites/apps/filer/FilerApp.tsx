import { useEffect, useMemo, useRef, useState } from 'react';
import { scrollInContainer } from '../../scrollWithinSite';
import { Archive, ChevronLeft, ChevronRight, FileText, Folder, Image as ImageIcon, LayoutGrid, List, Search, X } from 'lucide-react';
import { AppBrandRow } from '../AppBrandRow';
import { dateValue, itemsInFolder, sizeValue, type FilerItem } from './filerData';
import { FilerGame } from './FilerGame';
import { ProcImage } from '../../../../photos/ProcImage';

interface FilerAppProps {
  mobile: boolean;
  /** Landed here from the /brands card Game button. */
  startInGame?: boolean;
  palette: string[];
}

type SortMode = 'name' | 'newest' | 'size';
type ViewMode = 'grid' | 'list';

const KIND_ICON = {
  folder: Folder,
  text: FileText,
  image: ImageIcon,
  archive: Archive,
} as const;

/** Files preview: navigation bar, breadcrumbs, sorting, grid/list, subfolders. */
export function FilerApp({ mobile, startInGame, palette }: FilerAppProps) {
  const [playing, setPlaying] = useState(Boolean(startInGame));
  const [path, setPath] = useState('');
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState<SortMode>('name');
  const [viewMode, setViewMode] = useState<ViewMode>('list');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const panelRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (selectedId) if (panelRef.current) scrollInContainer(panelRef.current, { block: 'start' });
  }, [selectedId]);

  const segments = path === '' ? [] : path.split('/');
  const parentPath = segments.length <= 1 ? '' : segments.slice(0, -1).join('/');

  const items = useMemo(() => {
    const term = query.trim().toLowerCase();
    const base = itemsInFolder(path).filter((item) => !term || item.name.toLowerCase().includes(term));
    const byName = (a: FilerItem, b: FilerItem) => a.name.localeCompare(b.name);
    const sorted = [...base].sort((a, b) => {
      if (sort === 'name') {
        if (a.kind === 'folder' && b.kind !== 'folder') return -1;
        if (b.kind === 'folder' && a.kind !== 'folder') return 1;
        return byName(a, b);
      }
      if (sort === 'newest') return dateValue(b.modified) - dateValue(a.modified);
      return sizeValue(b.size) - sizeValue(a.size);
    });
    return sorted;
  }, [path, query, sort]);

  const selected = items.find((item) => item.id === selectedId) ?? null;

  const goTo = (next: string) => {
    setPath(next);
    setQuery('');
    setSelectedId(null);
  };

  const open = (item: FilerItem) => {
    if (item.kind === 'folder') {
      goTo(item.path === '' ? item.name : `${item.path}/${item.name}`);
    } else {
      setSelectedId(item.id);
    }
  };

  if (playing) {
    return <FilerGame mobile={mobile} palette={palette} onExitGame={() => setPlaying(false)} />;
  }

  return (
    <div className={`bs-native${mobile ? ' bs-native--mobile' : ''}`}>
      <AppBrandRow brandId="files" name="Files" palette={palette} />

      <div className="bs-filer-nav">
        <button
          type="button"
          className="bs-filer-back"
          disabled={path === ''}
          onClick={() => goTo(parentPath)}
          aria-label="Back to parent folder"
        >
          <ChevronLeft size={16} aria-hidden />
        </button>
        <nav className="bs-filer-crumbs" aria-label="Breadcrumb">
          <button type="button" className="bs-sky-crumbbtn" onClick={() => goTo('')}>
            Files
          </button>
          {segments.map((segment, i) => (
            <span key={i} className="bs-sky-crumbpart">
              <ChevronRight size={12} aria-hidden />
              <button
                type="button"
                className="bs-sky-crumbbtn"
                onClick={() => goTo(segments.slice(0, i + 1).join('/'))}
              >
                {segment}
              </button>
            </span>
          ))}
        </nav>
        <span className="bs-mail-search bs-filer-search">
          <Search size={15} aria-hidden />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search here"
            aria-label="Search in this folder"
          />
        </span>
      </div>

      <div className="bs-filer-toolbar">
        <span className="bs-filer-count">
          {items.length} item{items.length === 1 ? '' : 's'}
        </span>
        <span className="bs-filer-tools">
          <select
            className="bs-filer-sort"
            value={sort}
            onChange={(e) => setSort(e.target.value as SortMode)}
            aria-label="Sort files by"
          >
            <option value="name">Name</option>
            <option value="newest">Newest</option>
            <option value="size">Size</option>
          </select>
          <button
            type="button"
            className={`bs-filer-viewbtn${viewMode === 'grid' ? ' is-active' : ''}`}
            onClick={() => setViewMode('grid')}
            aria-label="Grid view"
            aria-pressed={viewMode === 'grid'}
          >
            <LayoutGrid size={15} aria-hidden />
          </button>
          <button
            type="button"
            className={`bs-filer-viewbtn${viewMode === 'list' ? ' is-active' : ''}`}
            onClick={() => setViewMode('list')}
            aria-label="List view"
            aria-pressed={viewMode === 'list'}
          >
            <List size={15} aria-hidden />
          </button>
        </span>
      </div>

      {items.length === 0 ? (
        <p className="bs-sky-empty">
          {query.trim() ? `No files match “${query.trim()}” here.` : 'This folder is empty.'}
        </p>
      ) : viewMode === 'grid' ? (
        <ul className="bs-sky-grid bs-filer-grid">
          {items.map((item) => {
            const Icon = KIND_ICON[item.kind];
            return (
              <li key={item.id}>
                <button
                  type="button"
                  className={`bs-sky-file${item.id === selectedId ? ' is-selected' : ''}`}
                  onClick={() => open(item)}
                  aria-label={item.name}
                >
                  {item.kind === 'image' ? (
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
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      ) : (
        <ul className="bs-mail-list">
          {items.map((item) => {
            const Icon = KIND_ICON[item.kind];
            return (
              <li key={item.id}>
                <button
                  type="button"
                  className={`bs-mail-row${item.id === selectedId ? ' is-selected-row' : ''}`}
                  onClick={() => open(item)}
                  aria-label={item.name}
                >
                  <span className="bs-mail-row-top">
                    <span className="bs-mail-from">
                      <Icon size={14} aria-hidden /> {item.name}
                    </span>
                    <span className="bs-mail-time">{item.modified}</span>
                  </span>
                  <span className="bs-mail-preview">
                    {item.kind === 'folder' ? 'Folder' : item.body[0]}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      )}

      {selected && selected.kind !== 'folder' && (
        <div
          className="bs-file-modal"
          role="dialog"
          aria-modal="true"
          aria-label={`${selected.name} preview`}
          onClick={(e) => { if (e.target === e.currentTarget) setSelectedId(null); }}
        >
        <article ref={panelRef} className="bs-filer-preview bs-file-modalpanel" aria-live="polite">
          <button type="button" className="bs-file-close" onClick={() => setSelectedId(null)} aria-label="Close preview">
            <X size={16} aria-hidden />
          </button>
          <h3>{selected.name}</h3>
          <p className="bs-mail-read-meta">
            {selected.path || 'Files'} · {selected.size} · {selected.modified}
          </p>
          {selected.kind === 'image' && (
            <span className="bs-filer-previewimg">
              <ProcImage kind="photo" seed={selected.id} alt={`Preview of ${selected.name}`} />
            </span>
          )}
          {selected.body.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </article>
        </div>
      )}
    </div>
  );
}
