import { useEffect, useMemo, useRef, useState } from 'react';
import { scrollInContainer } from '../../scrollWithinSite';
import { ChevronLeft, ChevronRight, Image as ImageIcon, X } from 'lucide-react';
import { ProcImage } from '../../../../photos/ProcImage';
import { AppBrandRow } from '../AppBrandRow';

interface LastPicAppProps {
  mobile: boolean;
  palette: string[];
}

interface Photo {
  id: string;
  name: string;
  folder: string;
  /** Procedural photo kind; null keeps the gradient screenshot tile. */
  kind: 'photo' | 'place' | null;
  hue: number;
  taken: string;
  location: string;
  device: string;
  size: string;
  detail: string;
}

const FOLDERS = ['All', 'Recent', 'Screenshots'] as const;

const PHOTOS: Photo[] = [
  { id: 'p1', name: 'IMG_4821.jpg', folder: 'Recent', kind: 'photo', hue: 320, taken: '03/14 — 23:14', location: 'GPS 40.7128, -74.0060', device: 'Legacy Mobile camera', size: '4.8 MB', detail: 'Last photo taken on this device.' },
  { id: 'p2', name: 'IMG_4820.jpg', folder: 'Recent', kind: 'photo', hue: 210, taken: '03/14 — 21:00', location: 'No GPS', device: 'Legacy Mobile camera', size: '4.1 MB', detail: 'Metadata: 21:00 · no GPS.' },
  { id: 'p3', name: 'IMG_4819.jpg', folder: 'Recent', kind: 'place', hue: 150, taken: '03/12 — 18:30', location: 'GPS 38.7223, -9.1393', device: 'Legacy Mobile camera', size: '5.2 MB', detail: 'Metadata: 18:30 · GPS 38.7223, -9.1393.' },
  { id: 'p4', name: 'IMG_4817.jpg', folder: 'Recent', kind: 'photo', hue: 190, taken: '03/10 — 08:02', location: 'No GPS', device: 'Legacy Mobile camera', size: '3.9 MB', detail: 'Metadata: 08:02 · no GPS.' },
  { id: 's1', name: 'Screenshot_0314.png', folder: 'Screenshots', kind: 'photo', hue: 270, taken: '03/14 — 23:14', location: '—', device: 'Legacy OS screen', size: '1.9 MB', detail: 'Chat conversation open.' },
  { id: 's2', name: 'Screenshot_0313.png', folder: 'Screenshots', kind: 'photo', hue: 30, taken: '03/13 — 18:07', location: '—', device: 'Legacy OS screen', size: '1.6 MB', detail: 'Estate Bank email open.' },
];

/** Gallery gallery: folders, clean grid, photo modal with metadata. */
export function LastPicApp({ mobile, palette }: LastPicAppProps) {
  const [folder, setFolder] = useState<(typeof FOLDERS)[number]>('All');
  const [modalId, setModalId] = useState<string | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  // The backdrop is absolute within the app column (which can be taller
  // than the modal viewport): bring the panel to the center of the modal
  // body whenever a photo opens, so it never lands off-screen.
  useEffect(() => {
    if (modalId) if (panelRef.current) scrollInContainer(panelRef.current, { block: 'center' });
  }, [modalId]);

  const visible = useMemo(
    () => PHOTOS.filter((p) => folder === 'All' || p.folder === folder),
    [folder],
  );
  const modalIndex = PHOTOS.findIndex((p) => p.id === modalId);
  const modalPhoto = modalIndex >= 0 ? PHOTOS[modalIndex] : null;

  const stepPhoto = (delta: number) => {
    if (modalIndex < 0) return;
    const next = (modalIndex + delta + PHOTOS.length) % PHOTOS.length;
    setModalId(PHOTOS[next].id);
  };

  return (
    <div className={`bs-native${mobile ? ' bs-native--mobile' : ''}`}>
      <AppBrandRow brandId="photos" name="Gallery" palette={palette} />

      <nav className="bs-mail-folders bs-lastpic-folders" aria-label="Photo folders">
        {FOLDERS.map((name) => (
          <button
            key={name}
            type="button"
            className={`bs-mail-folder${name === folder ? ' is-active' : ''}`}
            onClick={() => setFolder(name)}
            aria-current={name === folder ? 'true' : undefined}
          >
            {name}
          </button>
        ))}
      </nav>

      <ul className="bs-lastpic-grid">
        {visible.map((photo) => (
          <li key={photo.id}>
            <button
              type="button"
              className="bs-lastpic-thumb"
              onClick={() => setModalId(photo.id)}
              aria-label={`Open ${photo.name}`}
            >
              <span
                className={`bs-lastpic-swatch${photo.kind ? ' bs-lastpic-swatch--photo' : ''}`}
                style={photo.kind ? undefined : { background: `linear-gradient(140deg, hsl(${photo.hue} 55% 72%), hsl(${(photo.hue + 40) % 360} 60% 45%))` }}
              >
                {photo.kind ? (
                  <ProcImage kind={photo.kind} seed={photo.id} alt={`${photo.name}: ${photo.detail}`} />
                ) : (
                  <ImageIcon size={20} aria-hidden />
                )}
              </span>
              <span className="bs-lastpic-name">{photo.name}</span>
              <span className="bs-lastpic-meta">{photo.taken}</span>
            </button>
          </li>
        ))}
      </ul>

      {modalPhoto && (
        <div className="bs-lastpic-modal" role="dialog" aria-modal="true" aria-label={modalPhoto.name}>
          <div className="bs-lastpic-panel" ref={panelRef}>
            <button
              type="button"
              className="bs-lastpic-close"
              onClick={() => setModalId(null)}
              aria-label="Close photo"
            >
              <X size={16} aria-hidden />
            </button>
            <div className="bs-lastpic-imgwrap">
              {modalPhoto.kind ? (
                <div className="bs-lastpic-big bs-lastpic-big--photo">
                  <ProcImage kind={modalPhoto.kind} seed={modalPhoto.id} alt={`${modalPhoto.name}: ${modalPhoto.detail}`} />
                </div>
              ) : (
                <div
                  className="bs-lastpic-big"
                  style={{ background: `linear-gradient(140deg, hsl(${modalPhoto.hue} 55% 72%), hsl(${(modalPhoto.hue + 40) % 360} 60% 45%))` }}
                >
                  <ImageIcon size={44} aria-hidden />
                </div>
              )}
              <button
                type="button"
                className="bs-lastpic-nav bs-lastpic-prev"
                onClick={() => stepPhoto(-1)}
                aria-label="Previous photo"
              >
                <ChevronLeft size={18} aria-hidden />
              </button>
              <button
                type="button"
                className="bs-lastpic-nav bs-lastpic-next"
                onClick={() => stepPhoto(1)}
                aria-label="Next photo"
              >
                <ChevronRight size={18} aria-hidden />
              </button>
            </div>
            <h3>{modalPhoto.name}</h3>
            <dl className="bs-lastpic-info">
              <div>
                <dt>Folder</dt>
                <dd>{modalPhoto.folder}</dd>
              </div>
              <div>
                <dt>Taken</dt>
                <dd>{modalPhoto.taken}</dd>
              </div>
              <div>
                <dt>Location</dt>
                <dd>{modalPhoto.location}</dd>
              </div>
              <div>
                <dt>Device</dt>
                <dd>{modalPhoto.device}</dd>
              </div>
              <div>
                <dt>Size</dt>
                <dd>{modalPhoto.size}</dd>
              </div>
            </dl>
            <p className="bs-lastpic-detail">{modalPhoto.detail}</p>
          </div>
        </div>
      )}
    </div>
  );
}
