import { useMemo, useState } from 'react';
import { Car, Clock, MapPin, Navigation, Search, Star, User } from 'lucide-react';
import { LogotypeView } from '../../../logotypes/LogotypeView';
import { RouteMap } from '../shared/RouteMap';
import {
  fareFor,
  LAST_RIDE_DRIVERS,
  LAST_RIDE_PICKUP,
  LAST_RIDE_STOPS,
  LAST_RIDE_TRIPS,
  RIDE_OPTIONS,
} from './lastrideData';

interface LastRideAppProps {
  mobile: boolean;
  onOpenSite: () => void;
  palette: string[];
}

type Stage = 'pick' | 'assigned' | 'done';

/** LastRide web app: map, ride options, driver assignment and trip history. */
export function LastRideApp({ mobile, onOpenSite, palette }: LastRideAppProps) {
  const [query, setQuery] = useState('');
  const [stopId, setStopId] = useState(LAST_RIDE_STOPS[0].id);
  const [optionId, setOptionId] = useState(RIDE_OPTIONS[0].id);
  const [stage, setStage] = useState<Stage>('pick');
  const [tripRating, setTripRating] = useState(0);

  const stop = LAST_RIDE_STOPS.find((s) => s.id === stopId) ?? LAST_RIDE_STOPS[0];
  const option = RIDE_OPTIONS.find((o) => o.id === optionId) ?? RIDE_OPTIONS[0];
  const driver = LAST_RIDE_DRIVERS[stopId === 'palm' ? 1 : 0];
  const core = palette[2] ?? '#e36a2c';
  const ink = palette[3] ?? '#2a241e';

  const term = query.trim().toLowerCase();
  const filteredStops = useMemo(
    () => LAST_RIDE_STOPS.filter((s) => !term || `${s.label} ${s.note}`.toLowerCase().includes(term)),
    [term],
  );
  const trips = useMemo(
    () => LAST_RIDE_TRIPS.filter((t) => !term || `${t.from} ${t.to} ${t.driver} ${t.date}`.toLowerCase().includes(term)),
    [term],
  );

  const requestRide = () => {
    setStage('assigned');
    setTripRating(0);
  };

  return (
    <div className={`bs-gh${mobile ? ' bs-gh--mobile' : ''}`}>
      <header className="bs-gh-head">
        <span className="bs-gh-logo">
          <LogotypeView id="ride-hailing" kind="brand" name="LastRide" palette={palette} />
        </span>
        <span className="bs-mail-search">
          <Search size={16} aria-hidden />
          <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search destination or trip" aria-label="Search" />
        </span>
      </header>

      <div className="bs-ride-layout">
        <div className="bs-ride-mapcol">
          <div className="bs-ride-mapcard bs-gh-card">
            <RouteMap
              from={LAST_RIDE_PICKUP}
              to={stop.point}
              route={stop.route}
              progress={stage === 'assigned' ? 0.35 : 0.72}
              accent={core}
              ink={ink}
              label={`Route to ${stop.label}`}
            />
            <div className="bs-ride-mapmeta">
              <span><Clock size={13} aria-hidden /> {stop.etaMin} min</span>
              <span><Navigation size={13} aria-hidden /> {stop.distance}</span>
              <span className="bs-ride-mapmeta-to"><MapPin size={13} aria-hidden /> {stop.label}</span>
            </div>
          </div>

          {stage !== 'pick' && (
            <div className="bs-gh-card bs-ride-driver">
              <div className="bs-ride-driver-top">
                <span className="bs-ride-driver-avatar" aria-hidden><User size={22} /></span>
                <div className="bs-ride-driver-id">
                  <strong>{driver.name}</strong>
                  <span className="bs-gh-muted"><Star size={12} aria-hidden /> {driver.rating.toFixed(1)} · {driver.trips.toLocaleString()} trips</span>
                </div>
                <span className={`bs-ride-status is-${stage}`}>{stage === 'assigned' ? 'Arriving in 4 min' : 'Trip finished'}</span>
              </div>
              <div className="bs-ride-driver-car">
                <span><Car size={14} aria-hidden /> {driver.car} · {driver.color}</span>
                <strong className="bs-ride-plate">{driver.plate}</strong>
              </div>
              {stage === 'assigned' ? (
                <button type="button" className="bs-gh-action is-outline" onClick={() => setStage('done')}>End trip (demo)</button>
              ) : (
                <div className="bs-ride-rate">
                  <span>Rate your trip</span>
                  <div className="bs-ride-stars" aria-label="Rate your trip">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <button key={n} type="button" className={`bs-ride-star${tripRating >= n ? ' is-on' : ''}`} aria-label={`${n} star${n > 1 ? 's' : ''}`} onClick={() => setTripRating(n)}>
                        <Star size={16} aria-hidden />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        <div className="bs-ride-side">
          <section className="bs-gh-card" aria-label="Choose a ride">
            <h3 className="bs-gh-h">Where to?</h3>
            <div className="bs-ride-pickup">
              <span className="bs-ride-pickup-dot" aria-hidden />
              <span>Current location</span>
            </div>
            <div className="bs-ride-dests">
              {filteredStops.map((s) => (
                <button key={s.id} type="button" className={`bs-ride-dest${s.id === stopId ? ' is-active' : ''}`} aria-pressed={s.id === stopId} onClick={() => { setStopId(s.id); if (stage === 'done') setStage('pick'); }}>
                  <MapPin size={14} aria-hidden />
                  <span className="bs-ride-dest-text">
                    <strong>{s.label}</strong>
                    <span>{s.note}</span>
                  </span>
                  <span className="bs-ride-dest-km">{s.distance}</span>
                </button>
              ))}
            </div>
          </section>

          <section className="bs-gh-card" aria-label="Ride options">
            <h3 className="bs-gh-h">Choose a ride</h3>
            <div className="bs-ride-options">
              {RIDE_OPTIONS.map((o) => (
                <button key={o.id} type="button" className={`bs-ride-option${o.id === optionId ? ' is-active' : ''}`} aria-pressed={o.id === optionId} onClick={() => setOptionId(o.id)}>
                  <span className="bs-ride-option-icon" aria-hidden><Car size={18} /></span>
                  <span className="bs-ride-option-main">
                    <strong>{o.name} <span className="bs-ride-seats"><User size={11} aria-hidden />{o.seats}</span></strong>
                    <span>{o.desc} · {o.etaMin} min away</span>
                  </span>
                  <strong className="bs-ride-option-price">{fareFor(stop, o)}</strong>
                </button>
              ))}
            </div>
            <button type="button" className="bs-gh-action bs-ride-cta" onClick={requestRide} disabled={stage === 'assigned'}>
              {stage === 'assigned' ? `Driver assigned · ${driver.name}` : `Request ${option.name}`}
            </button>
            <p className="bs-ride-paid"><span>Paid with Swipex •••• 4821</span></p>
          </section>
        </div>
      </div>

      <section className="bs-ride-history" aria-label="Past trips">
        <h3 className="bs-gh-h">Past trips</h3>
        {trips.length === 0 ? <p className="bs-gh-empty bs-gh-card">No trips match “{query}”.</p> : (
          <div className="bs-ride-trips">
            {trips.map((t) => (
              <article key={t.id} className="bs-gh-card bs-ride-trip">
                <div className="bs-ride-trip-top">
                  <span className="bs-ride-trip-route"><strong>{t.to}</strong><span>{t.date}, {t.time} · {t.driver}</span></span>
                  <strong className="bs-ride-trip-fare">{t.fare}</strong>
                </div>
                <div className="bs-ride-trip-meta">
                  <span className="bs-gh-muted">From {t.from}</span>
                  <span className="bs-ride-trip-stars" aria-label={`Rated ${t.rating} out of 5`}>
                    {[1, 2, 3, 4, 5].map((n) => <Star key={n} size={12} aria-hidden className={n <= t.rating ? 'is-on' : ''} />)}
                  </span>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <button type="button" className="bs-mail-learnmore" onClick={onOpenSite}>
        Learn more about LastRide — trips. Your final trip.
      </button>
    </div>
  );
}
