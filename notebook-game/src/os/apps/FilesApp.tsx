import { useEffect, useState } from 'react';
import { ChevronLeft, FileText, Folder } from 'lucide-react';
import { useGame } from '../../game/store';
import { FILE_SYSTEMS, findNode, folderPath, type FsFile, type FsFolder } from '../data/files';

/** Navegador de pastas simples. Clique em pasta entra; clique em arquivo abre nas Notas. */
export function FilesApp() {
  const profile = useGame((s) => s.osProfile);
  const openApp = useGame((s) => s.openApp);
  const root = FILE_SYSTEMS[profile];
  const [currentId, setCurrentId] = useState(root.id);
  const [selected, setSelected] = useState<string | null>(null);

  useEffect(() => {
    setCurrentId(root.id);
    setSelected(null);
  }, [root]);

  const current = findNode(root, currentId);
  const trail = folderPath(root, currentId) ?? [root];
  const folderNode: FsFolder = current?.kind === 'folder' ? current : root;
  const parent = trail.length > 1 ? trail[trail.length - 2] : null;

  const open = (node: FsFile | FsFolder) => {
    if (node.kind === 'folder') {
      setCurrentId(node.id);
      setSelected(null);
    } else {
      openApp('notes', { fileId: node.id });
    }
  };

  return (
    <div className="app-files">
      <div className="app-toolbar">
        <button
          type="button"
          className="icon-btn"
          disabled={!parent}
          onClick={() => parent && setCurrentId(parent.id)}
          title="Voltar"
        >
          <ChevronLeft size={14} />
        </button>
        <div className="app-crumbs">
          {trail.map((f, i) => (
            <span key={f.id}>
              {i > 0 && <span className="crumb-sep">/</span>}
              <button type="button" className="crumb" onClick={() => setCurrentId(f.id)}>
                {f.name}
              </button>
            </span>
          ))}
        </div>
      </div>
      <ul className="file-list">
        {folderNode.children.map((node) => (
          <li key={node.id}>
            <button
              type="button"
              className={`file-row ${selected === node.id ? 'selected' : ''}`}
              onClick={() => (selected === node.id ? open(node) : setSelected(node.id))}
              onDoubleClick={() => open(node)}
            >
              {node.kind === 'folder' ? <Folder size={15} /> : <FileText size={15} />}
              <span>{node.name}</span>
              <small>{node.kind === 'folder' ? `${node.children.length} itens` : 'texto'}</small>
            </button>
          </li>
        ))}
        {!folderNode.children.length && <li className="app-empty">Pasta vazia.</li>}
      </ul>
      <div className="app-statusbar">
        <span>{selected ? 'Clique de novo para abrir' : 'Um clique seleciona, o segundo abre'}</span>
        {selected && (
          <button
            type="button"
            className="text-btn"
            onClick={() => {
              const node = folderNode.children.find((c) => c.id === selected);
              if (node) open(node);
            }}
          >
            Abrir
          </button>
        )}
      </div>
    </div>
  );
}
