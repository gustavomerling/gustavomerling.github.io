import { useMemo, useState } from 'react';
import { ArrowLeft, ClipboardList, FilePlus2, MapPin, Search } from 'lucide-react';
import { LogotypeView } from '../../../logotypes/LogotypeView';
import { useGame } from '../../../../game/store';
import { ProcImage } from '../../../../photos/ProcImage';
import { AccountAvatar } from '../shared/AccountAvatar';
import {
  nextReportNumber,
  REPORT_AUTOCOMPLETE,
  REPORT_LEVELS,
  REPORT_LEVEL_ORDER,
  REPORTA_PRECINCTS,
  REPORTA_RECORDS,
  reportStatusClass,
  type ReportLevel,
  type ReportRecord,
  type ReportStatus,
} from './reportaData';

interface ReportaAppProps {
  mobile: boolean;
  onOpenSite: () => void;
  palette: string[];
}

type Tab = 'records' | 'file';

function playerDisplayName(): string {
  try {
    return localStorage.getItem('notebook-game-player-name') || 'You';
  } catch {
    return 'You';
  }
}

interface DocLineProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options?: readonly string[];
  placeholder?: string;
  required?: boolean;
}

/** One underlined line of the ELECTRONIC POLICE REPORT, 100% autocomplete. */
function DocLine({ label, value, onChange, options, placeholder, required }: DocLineProps) {
  const listId = `rep-ac-${label.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
  return (
    <label className="bs-rep-docline">
      <span>
        {label}
        {required ? ' *' : ''}:
      </span>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        list={options ? listId : undefined}
        autoComplete="off"
      />
      {options && (
        <datalist id={listId}>
          {options.map((option) => (
            <option key={option} value={option} />
          ))}
        </datalist>
      )}
    </label>
  );
}

/** Report web app: public police records + the ELECTRONIC POLICE REPORT autocomplete form. */
export function ReportaApp({ mobile, onOpenSite, palette }: ReportaAppProps) {
  const [records, setRecords] = useState<ReportRecord[]>(REPORTA_RECORDS);
  const [tab, setTab] = useState<Tab>('records');
  const [activeId, setActiveId] = useState<string | null>(null);
  const [query, setQuery] = useState('');

  // Difficulty ladder mirrored from the game (Easy 2 / Normal 5 / Hard 9 / Master 14
  // blanks in generateBOContent). In-game the level is seeded from the story
  // difficulty; in /brands preview the chips override it.
  const storyDifficulty = useGame((s) => s.currentStory?.difficulty);
  const [levelOverride, setLevelOverride] = useState<ReportLevel | null>(null);
  const level: ReportLevel = levelOverride ?? storyDifficulty ?? 'normal';
  const levelInfo = REPORT_LEVELS[level];
  const tier = (need: ReportLevel) => REPORT_LEVEL_ORDER.indexOf(level) >= REPORT_LEVEL_ORDER.indexOf(need);

  // ELECTRONIC POLICE REPORT lines
  const [type, setType] = useState('');
  const [reporter, setReporter] = useState(() => playerDisplayName());
  const [subject, setSubject] = useState('');
  const [who, setWho] = useState('');
  const [what, setWhat] = useState('');
  const [reasons, setReasons] = useState('');
  const [responsible, setResponsible] = useState('');
  const [responsibleRole, setResponsibleRole] = useState('');
  const [date, setDate] = useState('');
  const [place, setPlace] = useState('');
  const [precinct, setPrecinct] = useState(REPORTA_PRECINCTS[2]);
  const [method, setMethod] = useState('');
  const [accomplice, setAccomplice] = useState('');
  const [accompliceRole, setAccompliceRole] = useState('');
  const [falseClue, setFalseClue] = useState('');
  const [currentLocation, setCurrentLocation] = useState('');
  const [proof, setProof] = useState('');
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
    const missing: string[] = [];
    if (type.trim().length < 3) missing.push('type of occurrence');
    if (who.trim().length < 2) missing.push('who the report is about');
    if (what.trim().length < 10) missing.push('what happened');
    if (responsible.trim().length < 2) missing.push('who is responsible');
    if (tier('normal') && reasons.trim().length < 3) missing.push('reasons');
    if (tier('hard') && date.trim().length < 3) missing.push('date');
    if (tier('hard') && place.trim().length < 3) missing.push('place');
    if (tier('hard') && method.trim().length < 3) missing.push('method');
    if (tier('hard') && accomplice.trim().length < 2) missing.push('accomplice');
    if (tier('master') && falseClue.trim().length < 5) missing.push('false clue');
    if (tier('master') && currentLocation.trim().length < 3) missing.push('current location');
    if (tier('master') && proof.trim().length < 5) missing.push('decisive proof');
    if (missing.length > 0) {
      setError(`On ${levelInfo.label}, fill in: ${missing.join(', ')}. Pick a suggestion or type your own.`);
      return;
    }
    setError(null);

    const lines: string[] = [`${who.trim()} ${what.trim()}.`];
    if (tier('normal') && reasons.trim()) lines.push(`Reasons: ${reasons.trim()}.`);
    lines.push(
      `Responsible: ${responsible.trim()}${tier('normal') && responsibleRole.trim() ? ` (${responsibleRole.trim()} of ${who.trim().split(' ')[0]})` : ''}.`,
    );
    if (tier('hard')) {
      lines.push(
        `Method: ${method.trim()}.`,
        `Accomplice: ${accomplice.trim()}${accompliceRole.trim() ? ` (${accompliceRole.trim()})` : ''}.`,
      );
    }
    if (tier('master')) {
      lines.push(
        `False clue: ${falseClue.trim()}.`,
        `Current location: ${currentLocation.trim()}.`,
        `Decisive proof: ${proof.trim()}.`,
      );
    }

    const record: ReportRecord = {
      id: nextReportNumber(records),
      type: type.trim(),
      status: 'Filed' as ReportStatus,
      date: tier('hard') ? date.trim() : 'today',
      time: 'now',
      precinct,
      location: place.trim() || subject.trim() || 'Not specified',
      reporter: reporter.trim() || 'Anonymous',
      narrative: lines,
    };
    setRecords((prev) => [record, ...prev]);
    setActiveId(record.id);
    setTab('records');
    setQuery('');
    setType('');
    setSubject('');
    setWho('');
    setWhat('');
    setReasons('');
    setResponsible('');
    setResponsibleRole('');
    setDate('');
    setPlace('');
    setMethod('');
    setAccomplice('');
    setAccompliceRole('');
    setFalseClue('');
    setCurrentLocation('');
    setProof('');
  };

  return (
    <div className={`bs-gh bs-rep${mobile ? ' bs-gh--mobile' : ''}`}>
      <header className="bs-gh-head">
        <span className="bs-gh-logo">
          <LogotypeView id="police-report" kind="brand" name="Report" palette={palette} />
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
          <button type="button" className="bs-plaza-back" onClick={() => setActiveId(null)}>
            <ArrowLeft size={14} aria-hidden /> Records
          </button>

          <div className="bs-rep-detail-head">
            <span className="bs-rep-num">{active.id}</span>
            <span className={`bs-rep-status is-${reportStatusClass(active.status)}`}>{active.status}</span>
          </div>
          <h2>{active.type}</h2>

          <figure className="bs-rep-placephoto">
            <ProcImage kind="place" seed={`place:${active.location}`} alt={`Photo of ${active.location}`} />
            <figcaption>{active.location} · {active.date}, {active.time}</figcaption>
          </figure>

          <dl className="bs-rep-info">
            <div>
              <dt>Date</dt>
              <dd>{active.date} · {active.time}</dd>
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
              <dd>
                {active.reporter !== 'Anonymous' && active.reporter !== 'Confidential' && (
                  <>
                    <AccountAvatar seed={active.reporter} className="bs-rep-reportavatar" />{' '}
                  </>
                )}
                {active.reporter}
              </dd>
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
          <div className="bs-rep-tabs" role="tablist" aria-label="Report">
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
            <form className="bs-gh-card bs-rep-form bs-rep-doc" onSubmit={submit} noValidate>
              <div className="bs-rep-levels" role="group" aria-label="Report level">
                {REPORT_LEVEL_ORDER.map((id) => (
                  <button
                    key={id}
                    type="button"
                    className={`bs-gh-pillbtn${level === id ? ' is-on' : ''}`}
                    onClick={() => setLevelOverride(id)}
                    aria-pressed={level === id}
                    title={`${REPORT_LEVELS[id].blanks} blanks`}
                  >
                    {REPORT_LEVELS[id].label} · {REPORT_LEVELS[id].blanks}
                  </button>
                ))}
                <span className="bs-gh-muted">Same blanks as the case summary, by level.</span>
              </div>

              <h3 className="bs-rep-doc-title">ELECTRONIC POLICE REPORT</h3>

              <DocLine label="Reporter" value={reporter} onChange={setReporter} options={[...new Set([playerDisplayName(), 'Anonymous', reporter])]} />
              <DocLine label="Subject" value={subject} onChange={setSubject} options={REPORT_AUTOCOMPLETE.subjects} placeholder="Disappearance of ..." />
              <DocLine label="Type" value={type} onChange={setType} options={levelInfo.types} required placeholder="Theft, Fraud..." />

              <p className="bs-rep-doc-section">CASE SUMMARY:</p>
              <p className="bs-rep-doc-sentence">
                <DocLine label="Who" value={who} onChange={setWho} options={REPORT_AUTOCOMPLETE.people} required placeholder="Andre" />{' '}
                <DocLine label="What happened" value={what} onChange={setWhat} options={REPORT_AUTOCOMPLETE.whatHappened} required placeholder="discovered a fraud and had to disappear" />
              </p>

              {tier('normal') && (
                <DocLine label="Reasons" value={reasons} onChange={setReasons} options={REPORT_AUTOCOMPLETE.reasons} required placeholder="blackmail, family secret" />
              )}
              <DocLine label="Responsible" value={responsible} onChange={setResponsible} options={REPORT_AUTOCOMPLETE.responsible} required placeholder="Leticia Nunes" />
              {tier('normal') && (
                <DocLine label="Responsible's role" value={responsibleRole} onChange={setResponsibleRole} options={REPORT_AUTOCOMPLETE.roles} placeholder="teacher of Andre" />
              )}

              {tier('hard') && (
                <>
                  <DocLine label="Date" value={date} onChange={setDate} options={REPORT_AUTOCOMPLETE.dates} required placeholder="June 30" />
                  <DocLine label="Place" value={place} onChange={setPlace} options={REPORT_AUTOCOMPLETE.places} required placeholder="at the office" />
                  <DocLine label="Method" value={method} onChange={setMethod} options={REPORT_AUTOCOMPLETE.methods} required placeholder="using a fake account" />
                  <DocLine label="Accomplice" value={accomplice} onChange={setAccomplice} options={REPORT_AUTOCOMPLETE.responsible} required placeholder="Henrique Salles" />
                  <DocLine label="Accomplice's role" value={accompliceRole} onChange={setAccompliceRole} options={REPORT_AUTOCOMPLETE.roles} placeholder="former partner" />
                </>
              )}

              {tier('master') && (
                <>
                  <DocLine label="False clue" value={falseClue} onChange={setFalseClue} options={REPORT_AUTOCOMPLETE.falseClues} required placeholder="a neighbor with strange behavior (suffered the same scam)" />
                  <DocLine label="Current location" value={currentLocation} onChange={setCurrentLocation} options={REPORT_AUTOCOMPLETE.currentLocations} required placeholder="southern Brazil" />
                  <DocLine label="Decisive proof" value={proof} onChange={setProof} options={REPORT_AUTOCOMPLETE.proofs} required placeholder="the deleted emails from the secondary account" />
                </>
              )}

              <DocLine label="Precinct" value={precinct} onChange={setPrecinct} options={REPORTA_PRECINCTS} />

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
        Learn more about Report — file it. Forget it.
      </button>
    </div>
  );
}
