/** App Mapas: mapa mock com locais e busca. */
export function MapsApp() {
  return (
    <div className="m-maps">
      <div className="m-maps-view">
        <span className="m-maps-pin">Rua das Palmeiras, 120</span>
      </div>
      <div className="m-maps-list">
        <div className="m-maps-item">
          <strong>Escritório Central</strong>
          <small>13/03 — 21:00</small>
        </div>
        <div className="m-maps-item">
          <strong>Hotel Baixa</strong>
          <small>12/03 — 22:10</small>
        </div>
        <div className="m-maps-item">
          <strong>Aeroporto Internacional</strong>
          <small>15/03 — 06:40</small>
        </div>
      </div>
    </div>
  );
}