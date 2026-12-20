// Rides app: request a ride and history.
export function RidesApp() {
  return (
    <div className="m-rides">
      <div className="m-rides-card">
        <strong>Request a ride</strong>
        <div className="m-rides-field">From: Current location</div>
        <div className="m-rides-field">To: Departure Terminal</div>
        <button type="button" className="m-rides-btn">Request ride</button>
      </div>
      <div className="m-rides-history">
        <h4>History</h4>
        <div className="m-rides-item">03/14, 23:52 — Airport → Terminal — R$ 47.20</div>
        <div className="m-rides-item">03/12, 22:10 — Office → Palm Street — R$ 18.90</div>
      </div>
    </div>
  );
}