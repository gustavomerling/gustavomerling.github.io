import { useEffect, useMemo, useRef, useState } from 'react';
import { scrollInContainer } from '../../scrollWithinSite';
import { ChevronLeft, ChevronRight, Image as ImageIcon, X } from 'lucide-react';
import { ProcImage } from '../../../../photos/ProcImage';
import { ClueGate } from '../../../../device/ClueGate';
import { useDeviceItems } from '../../../../device/DeviceContext';
import { AppBrandRow } from '../AppBrandRow';
import { FOLDERS, PHOTOS } from './lastpicData';

interface LastPicAppProps {
  mobile: boolean;
  palette: string[];
}

/** Gallery: folders, clean grid, photo modal with metadata. */
export function LastPicApp({ mobile, palette }: LastPicAppProps) {
  const photos = useDeviceItems('photos', PHOTOS);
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
    () => photos.filter((p) => folder === 'All' || p.folder === folder),
    [photos, folder],
  );
  const modalIndex = photos.findIndex((p) => p.id === modalId);
  const modalPhoto = modalIndex >= 0 ? photos[modalIndex] : null;

  const stepPhoto = (delta: number) => {
    if (modalIndex < 0) return;
    const next = (modalIndex + delta + photos.length) % photos.length;
    setModalId(photos[next].id);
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
            <ClueGate itemId={modalPhoto.id}>
              <p className="bs-lastpic-detail">{modalPhoto.detail}</p>
            </ClueGate>
          </div>
        </div>
      )}
    </div>
  );
}
