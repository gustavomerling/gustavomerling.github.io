// Maps app: mock map with places and search.
export function MapsApp() {
  return (
    <div className="m-maps">
      <div className="m-maps-view">
        <span className="m-maps-pin">Palm Street, 120</span>
      </div>
      <div className="m-maps-list">
        <div className="m-maps-item">
          <strong>Central Office</strong>
          <small>03/13 — 21:00</small>
        </div>
        <div className="m-maps-item">
          <strong>Hotel Baixa</strong>
          <small>03/12 — 22:10</small>
        </div>
        <div className="m-maps-item">
          <strong>International Airport</strong>
          <small>03/15 — 06:40</small>
        </div>
      </div>
    </div>
  );
}