import { useState } from 'react';
import { BadgeDollarSign, Clock, MapPin, Navigation, Search, ShieldCheck, Star } from 'lucide-react';
import { ProcImage } from '../../../../photos/ProcImage';
import { LogotypeView } from '../../../logotypes/LogotypeView';
import { RouteMap } from '../shared/RouteMap';
import { FARE_PICKUP, FINAL_FARE_DRIVERS, FINAL_FARE_HISTORY, FINAL_FARE_ROUTES, formatFare } from './finalfareData';

interface FinalFareAppProps {
  mobile: boolean;
  onOpenSite: () => void;
  palette: string[];
}

/** FinalFare web app: upfront fare, route map, driver offers and history. */
export function FinalFareApp({ mobile, onOpenSite, palette }: FinalFareAppProps) {
  const [query, setQuery] = useState('');
  const [routeId, setRouteId] = useState(FINAL_FARE_ROUTES[0].id);
  const [confirmed, setConfirmed] = useState(false);

  const route = FINAL_FARE_ROUTES.find((r) => r.id === routeId) ?? FINAL_FARE_ROUTES[0];
  const driver = FINAL_FARE_DRIVERS[routeId === 'palm' ? 0 : 1];
  const core = palette[2] ?? '#e09a12';
  const ink = palette[3] ?? '#2a241e';
  const term = query.trim().toLowerCase();

  const routes = FINAL_FARE_ROUTES.filter((r) => !term || `${r.from} ${r.to} ${r.note}`.toLowerCase().includes(term));
  const history = FINAL_FARE_HISTORY.filter((h) => !term || `${h.route} ${h.status} ${h.date}`.toLowerCase().includes(term));

  const serviceFee = 2.5;
  const total = route.fare + serviceFee;

  return (
    <div className={`bs-gh${mobile ? ' bs-gh--mobile' : ''}`}>
      <header className="bs-gh-head">
        <span className="bs-gh-logo">
          <LogotypeView id="ride-hailing-alt" kind="brand" name="FinalFare" palette={palette} />
        </span>
        <span className="bs-mail-search">
          <Search size={16} aria-hidden />
          <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search routes or fares" aria-label="Search" />
        </span>
      </header>

      <div className="bs-ride-layout">
        <div className="bs-ride-mapcol">
          <div className="bs-ride-mapcard bs-gh-card">
            <RouteMap
              from={FARE_PICKUP}
              to={route.point}
              route={route.route}
              progress={confirmed ? 0.28 : 0.6}
              accent={core}
              ink={ink}
              label={`Route to ${route.to}`}
            />
            <div className="bs-ride-mapmeta">
              <span><Clock size={13} aria-hidden /> {route.etaMin} min</span>
              <span><Navigation size={13} aria-hidden /> {route.distance}</span>
              <span className="bs-ride-mapmeta-to"><MapPin size={13} aria-hidden /> {route.to}</span>
            </div>
          </div>

          <div className="bs-gh-card bs-ride-driver">
            <div className="bs-ride-driver-top">
              <span className="bs-ride-driver-avatar" aria-hidden>
                <ProcImage kind="avatar" seed={driver.name} alt="" />
              </span>
              <div className="bs-ride-driver-id">
                <strong>{confirmed ? `${driver.name} is on the way` : 'Driver matched after confirm'}</strong>
                <span className="bs-gh-muted"><Star size={12} aria-hidden /> {driver.rating.toFixed(1)} · {driver.car} · {driver.plate}</span>
              </div>
              <span className={`bs-ride-status ${confirmed ? 'is-assigned' : ''}`}>{confirmed ? `${driver.etaMin} min away` : 'Upfront fare'}</span>
            </div>
            <div className="bs-ride-carphoto">
              <ProcImage kind="car" seed={`${driver.name}:${driver.car}:${route.id}`} alt={`${driver.car}, ${driver.plate}`} />
            </div>
            <div className="bs-ff-promise">
              <ShieldCheck size={14} aria-hidden />
              <span>Price locked before you ride. The meter is crossed out at zero.</span>
            </div>
          </div>
        </div>

        <div className="bs-ride-side">
          <section className="bs-gh-card" aria-label="Choose a route">
            <h3 className="bs-gh-h">Your route</h3>
            <div className="bs-ride-pickup">
              <span className="bs-ride-pickup-dot" aria-hidden />
              <span>Current location</span>
            </div>
            <div className="bs-ride-dests">
              {routes.map((r) => (
                <button key={r.id} type="button" className={`bs-ride-dest${r.id === routeId ? ' is-active' : ''}`} aria-pressed={r.id === routeId} onClick={() => { setRouteId(r.id); setConfirmed(false); }}>
                  <span className="bs-ride-dest-thumb" aria-hidden>
                    <ProcImage kind="place" seed={r.id} alt="" />
                  </span>
                  <span className="bs-ride-dest-text">
                    <strong>{r.to}</strong>
                    <span>{r.note} · {r.distance}</span>
                  </span>
                  <strong className="bs-ff-dest-fare">{formatFare(r.fare)}</strong>
                </button>
              ))}
            </div>
          </section>

          <section className="bs-gh-card" aria-label="Fare breakdown">
            <h3 className="bs-gh-h"><BadgeDollarSign size={17} aria-hidden /> Upfront fare</h3>
            <div className="bs-ff-breakdown">
              <p className="bs-gs-row"><span>Trip fare</span><span>{formatFare(route.fare)}</span></p>
              <p className="bs-gs-row"><span>Service fee</span><span>{formatFare(serviceFee)}</span></p>
              <p className="bs-gs-row bs-ff-total"><span>Total (locked)</span><strong>{formatFare(total)}</strong></p>
            </div>
            <button type="button" className="bs-gh-action bs-ride-cta" onClick={() => setConfirmed(true)} disabled={confirmed}>
              {confirmed ? `Ride confirmed · ${driver.name}` : `Confirm fare ${formatFare(total)}`}
            </button>
            <p className="bs-ride-paid"><span>Paid with Swipex •••• 4821</span></p>
          </section>
        </div>
      </div>

      <section className="bs-ride-history" aria-label="Fare history">
        <h3 className="bs-gh-h">Fare history</h3>
        {history.length === 0 ? <p className="bs-gh-empty bs-gh-card">No fares match “{query}”.</p> : (
          <div className="bs-ride-trips">
            {history.map((h) => (
              <article key={h.id} className="bs-gh-card bs-ride-trip">
                <span className="bs-ride-trip-thumb" aria-hidden>
                  <ProcImage kind="place" seed={h.id} alt="" />
                </span>
                <div className="bs-ride-trip-main">
                  <div className="bs-ride-trip-top">
                    <span className="bs-ride-trip-route"><strong>{h.route}</strong><span>{h.date}, {h.time}</span></span>
                    <strong className="bs-ride-trip-fare">{h.fare}</strong>
                  </div>
                  <div className="bs-ride-trip-meta">
                    <span className={`bs-ff-status is-${h.status.toLowerCase()}`}>{h.status}</span>
                    <span className="bs-ride-trip-stars" aria-label={h.rating ? `Rated ${h.rating} out of 5` : 'No rating'}>
                      {[1, 2, 3, 4, 5].map((n) => <Star key={n} size={12} aria-hidden className={n <= h.rating ? 'is-on' : ''} />)}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <button type="button" className="bs-mail-learnmore" onClick={onOpenSite}>
        Learn more about FinalFare — fares. Pay up.
      </button>
    </div>
  );
}
