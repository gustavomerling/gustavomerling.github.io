import { useMemo, useState } from 'react';
import { ArrowLeft, ClipboardList, FilePlus2, MapPin, Search } from 'lucide-react';
import { LogotypeView } from '../../../logotypes/LogotypeView';
import {
  nextReportNumber,
  REPORTA_PRECINCTS,
  REPORTA_RECORDS,
  REPORTA_TYPES,
  reportStatusClass,
  type ReportRecord,
  type ReportStatus,
} from './reportaData';

interface ReportaAppProps {
  mobile: boolean;
  onOpenSite: () => void;
  palette: string[];
}

type Tab = 'records' | 'file';

/** Reporta web app: public police records and a simple report-filing form. No login. */
export function ReportaApp({ mobile, onOpenSite, palette }: ReportaAppProps) {
  const [records, setRecords] = useState<ReportRecord[]>(REPORTA_RECORDS);
  const [tab, setTab] = useState<Tab>('records');
  const [activeId, setActiveId] = useState<string | null>(null);
  const [query, setQuery] = useState('');

  // Filing form state.
  const [type, setType] = useState(REPORTA_TYPES[0]);
  const [date, setDate] = useState('03/15');
  const [time, setTime] = useState('10:00');
  const [precinct, setPrecinct] = useState(REPORTA_PRECINCTS[2]);
  const [location, setLocation] = useState('');
  const [reporter, setReporter] = useState('');
  const [narrative, setNarrative] = useState('');
  const [error, setError] = useState<string | null>(null);

  const term = query.trim().toLowerCase();
  const visible = useMemo(
    () =>
      records.filter(
        (r) =>
          !term ||
          `${r.id} ${r.type} ${r.location} ${r.precinct} ${r.status} ${r.reporter}`.toLowerCase().includes(term),
      ),
    [records, term],
  );
  const active = records.find((r) => r.id === activeId) ?? null;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (location.trim().length < 3) {
      setError('Enter the location of the occurrence.');
      return;
    }
    if (narrative.trim().length < 10) {
      setError('Describe what happened in at least a full sentence.');
      return;
    }
    setError(null);
    const record: ReportRecord = {
      id: nextReportNumber(records),
      type,
      status: 'Filed' as ReportStatus,
      date: date.trim() || 'today',
      time: time.trim() || '—',
      precinct,
      location: location.trim(),
      reporter: reporter.trim() || 'Anonymous',
      narrative: [narrative.trim()],
    };
    setRecords((prev) => [record, ...prev]);
    setActiveId(record.id);
    setTab('records');
    setQuery('');
    setLocation('');
    setReporter('');
    setNarrative('');
  };

  return (
    <div className={`bs-gh bs-rep${mobile ? ' bs-gh--mobile' : ''}`}>
      <header className="bs-gh-head">
        <span className="bs-gh-logo">
          <LogotypeView id="police-report" kind="brand" name="Reporta" palette={palette} />
        </span>
        <span className="bs-mail-search">
          <Search size={16} aria-hidden />
          <input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              if (activeId) setActiveId(null);
            }}
            placeholder="Search records by number, place or type"
            aria-label="Search records"
          />
        </span>
      </header>

      {active ? (
        <div className="bs-rep-detail">
          <button
            type="button"
            className="bs-plaza-back"
            onClick={() => setActiveId(null)}
          >
            <ArrowLeft size={14} aria-hidden /> Records
          </button>

          <div className="bs-rep-detail-head">
            <span className="bs-rep-num">{active.id}</span>
            <span className={`bs-rep-status is-${reportStatusClass(active.status)}`}>{active.status}</span>
          </div>
          <h2>{active.type}</h2>

          <dl className="bs-rep-info">
            <div>
              <dt>Date</dt>
              <dd>
                {active.date} · {active.time}
              </dd>
            </div>
            <div>
              <dt>Precinct</dt>
              <dd>{active.precinct}</dd>
            </div>
            <div>
              <dt>Location</dt>
              <dd>{active.location}</dd>
            </div>
            <div>
              <dt>Reported by</dt>
              <dd>{active.reporter}</dd>
            </div>
          </dl>

          <div className="bs-rep-narrative">
            {active.narrative.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
            {active.outcome && <p>{active.outcome}</p>}
          </div>
          <p className="bs-rep-note">
            Public copy. A signed copy stays at the precinct and is released only to the people named in the record.
          </p>
        </div>
      ) : (
        <>
          <div className="bs-rep-tabs" role="tablist" aria-label="Reporta">
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'records'}
              className={`bs-gh-pillbtn${tab === 'records' ? ' is-on' : ''}`}
              onClick={() => setTab('records')}
            >
              <ClipboardList size={14} aria-hidden /> Records ({records.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'file'}
              className={`bs-gh-pillbtn${tab === 'file' ? ' is-on' : ''}`}
              onClick={() => setTab('file')}
            >
              <FilePlus2 size={14} aria-hidden /> File a report
            </button>
          </div>

          {tab === 'records' ? (
            visible.length === 0 ? (
              <p className="bs-gh-empty bs-gh-card">No records match “{query}”.</p>
            ) : (
              <ul className="bs-rep-list">
                {visible.map((r) => (
                  <li key={r.id}>
                    <button type="button" className="bs-gh-card bs-rep-record" onClick={() => setActiveId(r.id)}>
                      <span className="bs-rep-record-top">
                        <span className="bs-rep-num">{r.id}</span>
                        <span className={`bs-rep-status is-${reportStatusClass(r.status)}`}>{r.status}</span>
                      </span>
                      <h3>{r.type}</h3>
                      <span className="bs-rep-loc">
                        <MapPin size={12} aria-hidden /> {r.location} · {r.date}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            )
          ) : (
            <form className="bs-gh-card bs-rep-form" onSubmit={submit} noValidate>
              <div className="bs-rep-form-row">
                <label className="bs-rep-field">
                  <span>Type of occurrence</span>
                  <select value={type} onChange={(e) => setType(e.target.value)}>
                    {REPORTA_TYPES.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="bs-rep-field">
                  <span>Precinct</span>
                  <select value={precinct} onChange={(e) => setPrecinct(e.target.value)}>
                    {REPORTA_PRECINCTS.map((p) => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <div className="bs-rep-form-row">
                <label className="bs-rep-field">
                  <span>Date</span>
                  <input type="text" value={date} onChange={(e) => setDate(e.target.value)} placeholder="MM/DD" />
                </label>
                <label className="bs-rep-field">
                  <span>Time</span>
                  <input type="text" value={time} onChange={(e) => setTime(e.target.value)} placeholder="HH:MM" />
                </label>
              </div>

              <label className="bs-rep-field">
                <span>Location</span>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Street, number or place"
                />
              </label>

              <label className="bs-rep-field">
                <span>Reported by</span>
                <input
                  type="text"
                  value={reporter}
                  onChange={(e) => setReporter(e.target.value)}
                  placeholder="Name, or leave blank for Anonymous"
                />
              </label>

              <label className="bs-rep-field">
                <span>What happened</span>
                <textarea
                  value={narrative}
                  onChange={(e) => setNarrative(e.target.value)}
                  rows={5}
                  placeholder="Write what you saw or what was taken, in your own words."
                />
              </label>

              {error && (
                <p className="bs-mail-error" role="alert">
                  {error}
                </p>
              )}

              <div className="bs-rep-actions">
                <button type="submit" className="bs-gh-action">
                  <FilePlus2 size={14} aria-hidden /> File report
                </button>
              </div>
              <p className="bs-rep-note">
                Reports filed here get a public record number at once. A signed copy stays at the precinct.
              </p>
            </form>
          )}
        </>
      )}

      <button type="button" className="bs-mail-learnmore" onClick={onOpenSite}>
        Learn more about Reporta — cases. Closed.
      </button>
    </div>
  );
}
