const COLORS = ['#2f6fd0', '#2f9e62', '#d6249f', '#e0a800', '#7c3aed', '#c4170c', '#34a853', '#111111'];

/** App Fotos: grade de miniaturas mock. */
export function PhotosApp() {
  return (
    <div className="m-photos">
      <div className="m-photos-grid">
        {COLORS.map((c, i) => (
          <div key={i} className="m-photo-tile" style={{ background: c }} />
        ))}
      </div>
    </div>
  );
}