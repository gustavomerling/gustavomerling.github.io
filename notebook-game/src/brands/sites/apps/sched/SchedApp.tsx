import { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Clock, MapPin } from 'lucide-react';
import { LogotypeView } from '../../../logotypes/LogotypeView';
import { MonopolyLogin } from '../MonopolyLogin';
import { useDeviceItems } from '../../../../device/DeviceContext';
import { isoOf, monthGrid, SCHED_EVENTS, SCHED_TODAY, WEEKDAYS } from './schedData';

interface SchedAppProps {
  mobile: boolean;
  /** Existing monopoly session skips the sign-in page. */
  sessionAccount: string | null;
  onSignIn: (email: string) => void;
  onOpenSite: () => void;
  palette: string[];
}

const MONTH_FMT = new Intl.DateTimeFormat('en-US', { month: 'long', year: 'numeric' });
const DAY_FMT = new Intl.DateTimeFormat('en-US', { weekday: 'long', month: 'long', day: 'numeric' });

/** Deadlines web app: month grid with events, day panel below. */
export function SchedApp({ mobile, sessionAccount, onSignIn, onOpenSite, palette }: SchedAppProps) {
  const [account, setAccount] = useState<string | null>(sessionAccount);
  const [year, setYear] = useState(2026);
  const [month, setMonth] = useState(2); // March 2026 (demo present)
  const [selectedIso, setSelectedIso] = useState(SCHED_TODAY);

  const events = useDeviceItems('events', SCHED_EVENTS);
  const eventsOn = (iso: string) => events.filter((e) => e.date === iso);
  const weeks = useMemo(() => monthGrid(year, month), [year, month]);
  const dayEvents = eventsOn(selectedIso);

  const stepMonth = (delta: number) => {
    const next = new Date(year, month + delta, 1);
    setYear(next.getFullYear());
    setMonth(next.getMonth());
  };

  const selectedDate = useMemo(() => {
    const [y, m, d] = selectedIso.split('-').map(Number);
    return new Date(y, m - 1, d);
  }, [selectedIso]);

  if (!account) {
    return (
      <MonopolyLogin
        brandId="calendar"
        name="Deadlines"
        title="Sign in to Deadlines"
        subtitle="Your calendar lives in your Legacy account."
        learnMoreText="Learn more about Deadlines — every line ends somewhere."
        palette={palette}
        onOpenSite={onOpenSite}
        onSignIn={(email) => {
          setAccount(email);
          onSignIn(email);
        }}
      />
    );
  }

  return (
    <div className={`bs-sched${mobile ? ' bs-sched--mobile' : ''}`}>
      <header className="bs-sched-head">
        <span className="bs-sched-brand">
          <span className="bs-sched-logo">
            <LogotypeView id="calendar" kind="brand" name="Deadlines" palette={palette} />
          </span>
        </span>
        <span className="bs-sched-monthnav">
          <button type="button" onClick={() => stepMonth(-1)} aria-label="Previous month">
            <ChevronLeft size={16} aria-hidden />
          </button>
          <strong>{MONTH_FMT.format(new Date(year, month, 1))}</strong>
          <button type="button" onClick={() => stepMonth(1)} aria-label="Next month">
            <ChevronRight size={16} aria-hidden />
          </button>
        </span>
      </header>

      <div className="bs-sched-grid" role="grid" aria-label="Calendar month">
        {WEEKDAYS.map((day) => (
          <span key={day} className="bs-sched-weekday">
            {day}
          </span>
        ))}
        {weeks.flat().map((day, i) => {
          if (day === null) return <span key={`pad-${i}`} className="bs-sched-cell is-empty" />;
          const iso = isoOf(year, month, day);
          const hasEvents = eventsOn(iso).length > 0;
          return (
            <button
              key={iso}
              type="button"
              className={`bs-sched-cell${iso === selectedIso ? ' is-selected' : ''}${iso === SCHED_TODAY ? ' is-today' : ''}`}
              onClick={() => setSelectedIso(iso)}
              aria-pressed={iso === selectedIso}
              aria-label={iso}
            >
              <span>{day}</span>
              {hasEvents && <span className="bs-sched-dot" aria-label="Has events" />}
            </button>
          );
        })}
      </div>

      <section className="bs-sched-day" aria-live="polite">
        <h2>{DAY_FMT.format(selectedDate)}</h2>
        {dayEvents.length === 0 ? (
          <p className="bs-sched-none">No events this day.</p>
        ) : (
          <ul className="bs-sched-events">
            {dayEvents.map((event) => (
              <li key={event.id} className="bs-sched-event">
                <strong>{event.title}</strong>
                <span className="bs-sched-event-meta">
                  <Clock size={13} aria-hidden /> {event.time}
                  {event.place && (
                    <>
                      {' · '}
                      <MapPin size={13} aria-hidden /> {event.place}
                    </>
                  )}
                </span>
                {event.note && <p>{event.note}</p>}
              </li>
            ))}
          </ul>
        )}
      </section>

      <button type="button" className="bs-sched-learnmore" onClick={onOpenSite}>
        Learn more about Deadlines — every line ends somewhere.
      </button>
    </div>
  );
}
