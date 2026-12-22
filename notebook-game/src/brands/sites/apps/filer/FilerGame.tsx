import { useState } from 'react';
import {
  Archive,
  ArrowLeft,
  BookOpen,
  Code,
  FileText,
  Film,
  Folder,
  FolderOpen,
  Image as ImageIcon,
  Music,
  PenTool,
  Table,
} from 'lucide-react';
import { AppBrandRow } from '../AppBrandRow';
import { drawFilerGame, type FilerGameIcon } from './filerGameData';

interface FilerGameProps {
  mobile: boolean;
  palette: string[];
  onExitGame: () => void;
  /** Work task: hands the round over with a score from 0 to 1 instead of dealing a new one. */
  onDeliver?: (score: number) => void;
}

const KIND_ICON: Record<FilerGameIcon, typeof Folder> = {
  image: ImageIcon,
  text: FileText,
  music: Music,
  video: Film,
  sheet: Table,
  archive: Archive,
  code: Code,
  book: BookOpen,
  design: PenTool,
};

/**
 * Files sort game: drag (or click-and-click) each of the 9 loose files
 * into the folder it belongs to. Wrong folder costs a mistake, the file
 * stays loose. All 9 filed ends the round.
 */
export function FilerGame({ mobile, palette, onExitGame, onDeliver }: FilerGameProps) {
  const [round, setRound] = useState(drawFilerGame);
  const [placed, setPlaced] = useState<Record<string, string>>({});
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [overFolderId, setOverFolderId] = useState<string | null>(null);
  const [mistakes, setMistakes] = useState(0);
  const [message, setMessage] = useState<string | null>(null);

  const loose = round.files.filter((file) => !(file.id in placed));
  const finished = loose.length === 0;
  const activeId = draggingId ?? selectedId;
  const activeFile = round.files.find((file) => file.id === activeId) ?? null;

  const dropOnFolder = (folderId: string) => {
    const folder = round.folders.find((f) => f.id === folderId);
    if (!folder || finished) return;
    if (!activeFile) {
      setMessage('Pick up a file first — drag one, or click it and then click a folder.');
      return;
    }
    if (activeFile.folderId === folderId) {
      setPlaced((prev) => ({ ...prev, [activeFile.id]: folderId }));
      setSelectedId(null);
      setMessage(`${activeFile.name} filed in ${folder.label}.`);
    } else {
      setMistakes((n) => n + 1);
      setMessage(`Not ${folder.label} — ${activeFile.name} does not belong there.`);
    }
  };

  const restart = () => {
    setRound(drawFilerGame());
    setPlaced({});
    setSelectedId(null);
    setDraggingId(null);
    setOverFolderId(null);
    setMistakes(0);
    setMessage(null);
  };

  return (
    <div className={`bs-native bs-filergame${mobile ? ' bs-native--mobile' : ''}`}>
      <AppBrandRow brandId="files" name="Files" palette={palette}>
        {!onDeliver && (
          <button type="button" className="bs-mail-backlink" onClick={onExitGame}>
            <ArrowLeft size={13} aria-hidden /> Back to files
          </button>
        )}
      </AppBrandRow>

      <p className="bs-gridgame-sub">
        {onDeliver ? 'Click a loose file, then the folder it belongs to.' : 'Drag each loose file into the folder it belongs to — or click a file, then a folder.'} Look at the
        name, the extension, the icon.
      </p>
      <p className="bs-mailgame-progress" role="status">
        {finished
          ? `All 9 filed · ${mistakes} mistake${mistakes === 1 ? '' : 's'}`
          : `${Object.keys(placed).length} of 9 filed · ${mistakes} mistake${mistakes === 1 ? '' : 's'}`}
      </p>

      {loose.length > 0 && (
        <>
          <p className="bs-mailgame-progress">Loose files</p>
          <ul className="bs-sky-grid bs-filer-grid">
            {loose.map((file) => {
              const Icon = KIND_ICON[file.icon];
              return (
                <li key={file.id}>
                  <button
                    type="button"
                    draggable
                    className={`bs-sky-file${file.id === selectedId ? ' is-selected' : ''}${file.id === draggingId ? ' is-dragging' : ''}`}
                    aria-pressed={file.id === selectedId}
                    aria-label={`${file.name}, .${file.extension}`}
                    onClick={() => setSelectedId((prev) => (prev === file.id ? null : file.id))}
                    onDragStart={(e) => {
                      setDraggingId(file.id);
                      setSelectedId(file.id);
                      e.dataTransfer.setData('text/plain', file.id);
                      e.dataTransfer.effectAllowed = 'move';
                    }}
                    onDragEnd={() => {
                      setDraggingId(null);
                      setOverFolderId(null);
                    }}
                  >
                    <span className="bs-sky-file-icon">
                      <Icon size={22} aria-hidden />
                    </span>
                    <span className="bs-sky-file-name">{file.name}</span>
                    <span className="bs-sky-file-meta">.{file.extension}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </>
      )}

      <p className="bs-mailgame-progress">Folders</p>
      <div className="bs-filergame-folders">
        {round.folders.map((folder) => {
          const filed = round.files.filter((file) => placed[file.id] === folder.id);
          const FolderIcon = overFolderId === folder.id || (activeId !== null && filed.length === 0) ? FolderOpen : Folder;
          return (
            <button
              key={folder.id}
              type="button"
              className={`bs-filergame-folder${overFolderId === folder.id ? ' is-over' : ''}`}
              aria-label={`${folder.label} folder, ${filed.length} of 3 files filed`}
              onClick={() => dropOnFolder(folder.id)}
              onDragOver={(e) => {
                e.preventDefault();
                e.dataTransfer.dropEffect = 'move';
                setOverFolderId(folder.id);
              }}
              onDragLeave={() => setOverFolderId((prev) => (prev === folder.id ? null : prev))}
              onDrop={(e) => {
                e.preventDefault();
                setOverFolderId(null);
                dropOnFolder(folder.id);
                setDraggingId(null);
              }}
            >
              <FolderIcon size={26} aria-hidden />
              <span className="bs-sky-file-name">{folder.label}</span>
              <span className="bs-sky-file-meta">
                {filed.length} of 3 filed
              </span>
              {filed.length > 0 && (
                <span className="bs-filergame-placed">
                  {filed.map((file) => (
                    <span key={file.id}>{file.name}</span>
                  ))}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {message && !finished && (
        <p className="bs-gridgame-result" role="status">
          {message}
        </p>
      )}

      {finished && (
        <>
          <p className="bs-gridgame-result is-win" role="status">
            Every file in its folder. Files approves.
          </p>
          <div className="bs-gridgame-actions">
            <button
              type="button"
              className="bs-mail-signin"
              onClick={onDeliver ? () => onDeliver(Math.max(0.4, 1 - mistakes * 0.1)) : restart}
            >
              {onDeliver ? 'Deliver' : 'New files'}
            </button>
          </div>
        </>
      )}
    </div>
  );
}
