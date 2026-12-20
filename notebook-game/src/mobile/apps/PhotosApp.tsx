import { BrandLogo } from '../../brands/BrandLogo';
import { getBrandPalette } from '../../brands/brandLookup';

const SHOTS = [
  { id: '4821', label: 'Palm St.', date: '03/14', bg: 'linear-gradient(145deg, #1e293b, #475569)' },
  { id: '4820', label: 'Desk note', date: '03/14', bg: 'linear-gradient(145deg, #881337, #be123c)' },
  { id: '4819', label: 'Airport', date: '03/12', bg: 'linear-gradient(145deg, #1e3a8a, #3b82f6)' },
  { id: '4818', label: 'Hotel', date: '03/12', bg: 'linear-gradient(145deg, #713f12, #ca8a04)' },
  { id: '4817', label: 'Receipt', date: '03/10', bg: 'linear-gradient(145deg, #064e3b, #059669)' },
  { id: '4816', label: 'Keys', date: '03/09', bg: 'linear-gradient(145deg, #3b0764, #7e22ce)' },
];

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
          <div key={shot.id} className="m-photo-tile" style={{ background: shot.bg }}>
            <small>{shot.date}</small>
            <span>{shot.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
