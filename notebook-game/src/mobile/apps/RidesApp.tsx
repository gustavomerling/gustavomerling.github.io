/** App Corridas: solicitar corrida e histórico. */
export function RidesApp() {
  return (
    <div className="m-rides">
      <div className="m-rides-card">
        <strong>Solicitar corrida</strong>
        <div className="m-rides-field">De: Local atual</div>
        <div className="m-rides-field">Para: Terminal de Embarque</div>
        <button type="button" className="m-rides-btn">Pedir corrida</button>
      </div>
      <div className="m-rides-history">
        <h4>Histórico</h4>
        <div className="m-rides-item">14/03, 23:52 — Aeroporto → Terminal — R$ 47,20</div>
        <div className="m-rides-item">12/03, 22:10 — Escritório → Rua das Palmeiras — R$ 18,90</div>
      </div>
    </div>
  );
}