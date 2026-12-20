import { BrandLogo } from '../../brands/BrandLogo';
import { getBrandPalette } from '../../brands/brandLookup';
import { ProcImage } from '../../photos/ProcImage';

const SHOTS = [
  { id: '4821', label: 'Palm St.', date: '03/14', kind: 'place' },
  { id: '4820', label: 'Desk note', date: '03/14', kind: 'photo' },
  { id: '4819', label: 'Airport', date: '03/12', kind: 'place' },
  { id: '4818', label: 'Hotel', date: '03/12', kind: 'photo' },
  { id: '4817', label: 'Receipt', date: '03/10', kind: 'photo' },
  { id: '4816', label: 'Keys', date: '03/09', kind: 'photo' },
] as const;

// LastPic gallery app (Oblivion): thumbnail grid with metadata tags.
export function PhotosApp() {
  return (
    <div className="m-photos">
      <div className="m-photos-head">
        <BrandLogo brandId="photos" size={20} palette={getBrandPalette('photos')} />
        <div>
          <strong>LastPic</strong>
          <small>6 items · Recent album</small>
        </div>
      </div>
      <div className="m-photos-grid">
        {SHOTS.map((shot) => (
          <div key={shot.id} className="m-photo-tile">
            <ProcImage kind={shot.kind} seed={shot.id} alt={`${shot.label}, ${shot.date}`} />
            <small>{shot.date}</small>
            <span>{shot.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
