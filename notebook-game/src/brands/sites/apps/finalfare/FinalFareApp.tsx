import { useMemo, useState } from 'react';
import { BadgeDollarSign, Clock, MapPin, Navigation, Search, ShieldCheck, Star, X } from 'lucide-react';
import { ProcImage } from '../../../../photos/ProcImage';
import { LogotypeView } from '../../../logotypes/LogotypeView';
import { RouteMap } from '../shared/RouteMap';
import { RidePrefs, ridePickupLabel, type RidePrefsValue } from '../shared/RidePrefs';
import { FARE_PICKUP, FINAL_FARE_DRIVERS, FINAL_FARE_HISTORY, FINAL_FARE_ROUTES, formatFare, type FinalFareEntry } from './finalfareData';

interface FinalFareAppProps {
  mobile: boolean;
  onOpenSite: () => void;
  palette: string[];
}

type Stage = 'pick' | 'enroute' | 'done';

/** Last Cab web app: upfront fare simulator, driver offers, route map and history. */
export function FinalFareApp({ mobile, onOpenSite, palette }: FinalFareAppProps) {
  const [query, setQuery] = useState('');
  const [routeId, setRouteId] = useState(FINAL_FARE_ROUTES[0].id);
  const [stage, setStage] = useState<Stage>('pick');
  const [driverId, setDriverId] = useState(FINAL_FARE_DRIVERS[2].name);
  const [traffic, setTraffic] = useState<'Light' | 'Heavy'>('Light');
  const [luggage, setLuggage] = useState(false);
  const [tip, setTip] = useState(0);
  const [prefs, setPrefs] = useState<RidePrefsValue>({ pickup: 'Current location', customPickup: '', payment: 'Debit •••• 4821' });
  const [customDest, setCustomDest] = useState('');
  const [draftDest, setDraftDest] = useState('');
  // Same rule as Last Ride: a new address only resets the request once the last trip is done.
  const applyDraft = () => {
    if (!draftDest.trim()) return;
    setCustomDest(draftDest.trim());
    setDraftDest('');
    setShowDraftDest(false);
    if (stage === 'done') setStage('pick');
  };
  const [showDraftDest, setShowDraftDest] = useState(false);
  const [history, setHistory] = useState<FinalFareEntry[]>(FINAL_FARE_HISTORY);
  const [tripRating, setTripRating] = useState(0);
  const [lastEntryId, setLastEntryId] = useState<string | null>(null);

  const baseRoute = FINAL_FARE_ROUTES.find((r) => r.id === routeId) ?? FINAL_FARE_ROUTES[0];
  const palmRoute = FINAL_FARE_ROUTES.find((r) => r.id === 'palm') ?? baseRoute;
  const route = customDest
    ? { ...palmRoute, id: 'custom', to: customDest, note: 'Custom address', etaMin: 14, fare: 22.5 }
    : baseRoute;
  const driver = FINAL_FARE_DRIVERS.find((d) => d.name === driverId) ?? FINAL_FARE_DRIVERS[0];
  const core = palette[2] ?? '#e09a12';
  const ink = palette[3] ?? '#2a241e';
  const term = query.trim().toLowerCase();
  const pickupLabel = ridePickupLabel(prefs);

  const routes = FINAL_FARE_ROUTES.filter((r) => !term || `${r.from} ${r.to} ${r.note}`.toLowerCase().includes(term));
  const visibleHistory = history.filter((h) => !term || `${h.route} ${h.status} ${h.date}`.toLowerCase().includes(term));

  const serviceFee = 2.5;
  const trafficMult = traffic === 'Heavy' ? 1.25 : 1;
  const tripFare = route.fare * trafficMult;
  const total = tripFare + serviceFee + (luggage ? 8 : 0) + tip;
  const meterEstimate = route.fare * 1.18;

  const progress = stage === 'enroute' ? 0.35 : stage === 'done' ? 1 : 0.6;

  const finishRide = () => {
    const entry: FinalFareEntry = {
      id: `h${Date.now()}`,
      route: `${pickupLabel} → ${route.to}`,
      date: 'Today',
      time: 'now',
      fare: formatFare(total),
      status: 'Completed',
      rating: 0,
    };
    setHistory((prev) => [entry, ...prev]);
    setLastEntryId(entry.id);
    setTripRating(0);
    setStage('done');
  };

  const cancelRide = () => {
    const entry: FinalFareEntry = {
      id: `h${Date.now()}`,
      route: `${pickupLabel} → ${route.to}`,
      date: 'Today',
      time: 'now',
      fare: formatFare(total),
      status: 'Canceled',
      rating: 0,
    };
    setHistory((prev) => [entry, ...prev]);
    setLastEntryId(entry.id);
    setStage('pick');
  };

  const rateTrip = (stars: number) => {
    setTripRating(stars);
    if (!lastEntryId) return;
    setHistory((prev) => prev.map((h) => (h.id === lastEntryId ? { ...h, rating: stars } : h)));
  };

  const searchResults = useMemo(
    () =>
      FINAL_FARE_DRIVERS.filter((d) => !term || `${d.name} ${d.car} ${d.plate}`.toLowerCase().includes(term)),
    [term],
  );

  return (
    <div className={`bs-gh${mobile ? ' bs-gh--mobile' : ''}`}>
      <header className="bs-gh-head">
        <span className="bs-gh-logo">
          <LogotypeView id="ride-hailing-alt" kind="brand" name="Last Cab" palette={palette} />
        </span>
        <span className="bs-mail-search">
          <Search size={16} aria-hidden />
          <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search routes, fares or drivers" aria-label="Search" />
        </span>
      </header>

      <div className="bs-ride-layout">
        <div className="bs-ride-mapcol">
          <div className="bs-ride-mapcard bs-gh-card">
            <RouteMap
              from={FARE_PICKUP}
              to={route.point}
              route={route.route}
              progress={progress}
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
            <h3 className="bs-gh-h">Driver offers {stage !== 'pick' && `· ${driver.name} selected`}</h3>
            <div className="bs-ff-offers">
              {searchResults.map((offer) => (
                <button
                  key={offer.name}
                  type="button"
                  className={`bs-ff-offer${offer.name === driverId ? ' is-active' : ''}`}
                  onClick={() => setDriverId(offer.name)}
                  disabled={stage === 'enroute'}
                  aria-pressed={offer.name === driverId}
                  aria-label={`Choose driver ${offer.name}, ${offer.etaMin} minutes away`}
                >
                  <span className="bs-ride-driver-avatar" aria-hidden>
                    <ProcImage kind="avatar" seed={offer.name} alt="" />
                  </span>
                  <span className="bs-ride-driver-id">
                    <strong>{offer.name}</strong>
                    <span className="bs-gh-muted"><Star size={12} aria-hidden /> {offer.rating.toFixed(1)} · {offer.car} · {offer.plate}</span>
                  </span>
                  <span className={`bs-ride-status ${offer.name === driverId && stage !== 'pick' ? 'is-assigned' : ''}`}>
                    {offer.name === driverId && stage === 'enroute' ? `${offer.etaMin} min away` : `${offer.etaMin} min`}
                  </span>
                </button>
              ))}
              {searchResults.length === 0 && <p className="bs-gh-muted">No drivers match “{query}”.</p>}
            </div>
            <div className="bs-ride-carphoto">
              <ProcImage kind="car" seed={`${driver.name}:${driver.car}:${route.id}`} plate={driver.plate} alt={`${driver.car}, ${driver.plate}`} />
            </div>
            {stage === 'enroute' && (
              <div className="bs-ff-actions">
                <button type="button" className="bs-gh-action" onClick={finishRide}>Complete ride · {driver.name}</button>
                <button type="button" className="bs-gh-action is-outline" onClick={cancelRide}>Cancel ride</button>
              </div>
            )}
            {stage === 'done' && (
              <>
                <div className="bs-ride-rate">
                  <span>Rate your trip</span>
                  <div className="bs-ride-stars" aria-label="Rate your trip">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <button key={n} type="button" className={`bs-ride-star${tripRating >= n ? ' is-on' : ''}`} onClick={() => rateTrip(n)} aria-label={`${n} star${n > 1 ? 's' : ''}`}>
                        <Star size={16} aria-hidden />
                      </button>
                    ))}
                  </div>
                </div>
                <button type="button" className="bs-gh-action bs-ride-cta" onClick={() => setStage('pick')}>Book another ride</button>
              </>
            )}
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
              <span>{pickupLabel}</span>
            </div>
            <div className="bs-ride-dests">
              {routes.map((r) => (
                <button key={r.id} type="button" className={`bs-ride-dest${!customDest && r.id === routeId ? ' is-active' : ''}`} aria-pressed={!customDest && r.id === routeId} onClick={() => { setRouteId(r.id); setCustomDest(''); setStage('pick'); }}>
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
              {customDest ? (
                <div className={`bs-ride-dest is-active bs-ff-customdest`}>
                  <span className="bs-ride-dest-thumb" aria-hidden>
                    <ProcImage kind="place" seed={`custom:${customDest}`} alt="" />
                  </span>
                  <span className="bs-ride-dest-text">
                    <strong>{customDest}</strong>
                    <span>Custom address</span>
                  </span>
                  <button type="button" className="bs-gh-iconbtn" onClick={() => setCustomDest('')} aria-label="Remove custom destination">
                    <X size={14} aria-hidden />
                  </button>
                </div>
              ) : showDraftDest ? (
                <span className="bs-ff-draftdest">
                  <input
                    type="text"
                    value={draftDest}
                    onChange={(e) => setDraftDest(e.target.value)}
                    placeholder="Street and number"
                    aria-label="Custom destination address"
                    autoFocus
                    onKeyDown={(e) => e.key === 'Enter' && applyDraft()}
                  />
                  <button
                    type="button"
                    className="bs-gh-action"
                    disabled={!draftDest.trim()}
                    onClick={applyDraft}
                  >
                    Use address
                  </button>
                </span>
              ) : (
                <button type="button" className="bs-ride-dest" onClick={() => setShowDraftDest(true)}>
                  <span className="bs-ride-dest-text"><strong>Other address…</strong><span>Type a destination</span></span>
                </button>
              )}
            </div>
          </section>

          <section className="bs-gh-card" aria-label="Fare breakdown">
            <h3 className="bs-gh-h"><BadgeDollarSign size={17} aria-hidden /> Upfront fare</h3>
            <RidePrefs value={prefs} onChange={setPrefs} />
            <div className="bs-ff-sim">
              <label className="bs-rep-field">
                <span>Traffic</span>
                <select value={traffic} onChange={(e) => setTraffic(e.target.value as 'Light' | 'Heavy')}>
                  <option>Light</option>
                  <option>Heavy</option>
                </select>
              </label>
              <label className="bs-rep-field">
                <span>Tip</span>
                <select value={String(tip)} onChange={(e) => setTip(Number(e.target.value))}>
                  <option value="0">No tip</option>
                  <option value="5">R$ 5,00</option>
                  <option value="10">R$ 10,00</option>
                </select>
              </label>
              <label className="bs-ff-luggage">
                <input type="checkbox" checked={luggage} onChange={(e) => setLuggage(e.target.checked)} />
                <span>Luggage (+R$ 8,00)</span>
              </label>
            </div>
            <div className="bs-ff-breakdown">
              <p className="bs-gs-row"><span>Trip fare ({traffic.toLowerCase()} traffic)</span><span>{formatFare(tripFare)}</span></p>
              <p className="bs-gs-row"><span>Service fee</span><span>{formatFare(serviceFee)}</span></p>
              {luggage && <p className="bs-gs-row"><span>Luggage</span><span>{formatFare(8)}</span></p>}
              {tip > 0 && <p className="bs-gs-row"><span>Tip to {driver.name}</span><span>{formatFare(tip)}</span></p>}
              <p className="bs-gs-row bs-ff-total"><span>Total (locked)</span><strong>{formatFare(total)}</strong></p>
              <p className="bs-gs-row bs-gh-muted"><span>Last Ride meter estimate</span><span>{formatFare(meterEstimate)}</span></p>
            </div>
            <button type="button" className="bs-gh-action bs-ride-cta" onClick={() => setStage('enroute')} disabled={stage !== 'pick'}>
              {stage === 'enroute' ? `Driver on the way · ${driver.name}` : stage === 'done' ? 'Ride completed' : `Confirm fare ${formatFare(total)}`}
            </button>
            <p className="bs-ride-paid"><span>Paid with {prefs.payment}</span></p>
          </section>
        </div>
      </div>

      <section className="bs-ride-history" aria-label="Fare history">
        <h3 className="bs-gh-h">Fare history</h3>
        {visibleHistory.length === 0 ? <p className="bs-gh-empty bs-gh-card">No fares match “{query}”.</p> : (
          <div className="bs-ride-trips">
            {visibleHistory.map((h) => (
              <article key={h.id} className={`bs-gh-card bs-ride-trip${h.id === lastEntryId ? ' is-latest' : ''}`}>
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
        Learn more about Last Cab — fares. Pay up.
      </button>
    </div>
  );
}
