import { useMemo, useState } from 'react';
import { ArrowLeft, ClipboardList, FilePlus2, MapPin, NotebookPen, Search } from 'lucide-react';
import { LogotypeView } from '../../../logotypes/LogotypeView';
import { useDevice } from '../../../../device/DeviceContext';
import type { ReportDraft } from '../../../../game/report';
import { useGame } from '../../../../game/store';
import { ProcImage } from '../../../../photos/ProcImage';
import { AccountAvatar } from '../shared/AccountAvatar';
import { CaseNotes } from './CaseNotes';
import { ReportForm } from './ReportForm';
import { emptyDraft, toRecord } from './reportDraft';
import { nextReportNumber, REPORTA_RECORDS, reportStatusClass, type ReportLevel, type ReportRecord } from './reportaData';
import { useCaseRecords } from './useCaseRecords';

interface ReportaAppProps {
  mobile: boolean;
  onOpenSite: () => void;
  palette: string[];
}

type Tab = 'records' | 'file' | 'notes';

function playerDisplayName(): string {
  try {
    return localStorage.getItem('notebook-game-player-name') || 'You';
  } catch {
    return 'You';
  }
}

/** Report web app: public police records + the ELECTRONIC POLICE REPORT. In the game, filing it is how the case ends. */
export function ReportaApp({ mobile, onOpenSite, palette }: ReportaAppProps) {
  const inGame = useDevice() !== null;
  const [demoRecords, setDemoRecords] = useState<ReportRecord[]>(REPORTA_RECORDS);
  const caseRecords = useCaseRecords();
  const records = inGame ? caseRecords : demoRecords;
  const [tab, setTab] = useState<Tab>(inGame ? 'file' : 'records');
  const [activeId, setActiveId] = useState<string | null>(null);
  const [query, setQuery] = useState('');

  // Difficulty ladder mirrored from the game (Easy 2 / Normal 5 / Hard 9 / Master 14
  // blanks in generateBOContent). In-game the level is seeded from the story
  // difficulty; in /brands preview the chips override it.
  const storyDifficulty = useGame((s) => s.currentStory?.difficulty);
  const [levelOverride, setLevelOverride] = useState<ReportLevel | null>(null);
  const level: ReportLevel = levelOverride ?? storyDifficulty ?? 'normal';
  const story = useGame((s) => (inGame ? s.currentStory : null));

  // In the game the draft lives in the store: it survives the phone, the notebook and the nights.
  const savedDraft = useGame((s) => s.reportDraft);
  const saveDraft = useGame((s) => s.setReportDraft);
  const pending = useGame((s) => inGame && s.reportPending !== null);
  const [ownDraft, setOwnDraft] = useState<ReportDraft>(() => emptyDraft(playerDisplayName(), null));
  const draft = inGame ? savedDraft ?? emptyDraft(playerDisplayName(), story) : ownDraft;
  const setDraft = inGame ? saveDraft : setOwnDraft;

  const linked = useGame((s) => s.links.length > 0);
  const hint = !inGame ? undefined : linked ? 'The answers from your case board are already here.' : 'Connect notes to questions on the case board (Tab) and they show up here.';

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

  const submit = () => {
    if (inGame) {
      useGame.getState().fileReport(draft);
      return;
    }
    const record = toRecord(draft, level, nextReportNumber(records), 'Filed', 'today');
    setDemoRecords((prev) => [record, ...prev]);
    setActiveId(record.id);
    setTab('records');
    setQuery('');
    setOwnDraft(emptyDraft(playerDisplayName(), null));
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
            {inGame && (
              <button
                type="button"
                role="tab"
                aria-selected={tab === 'notes'}
                className={`bs-gh-pillbtn${tab === 'notes' ? ' is-on' : ''}`}
                onClick={() => setTab('notes')}
              >
                <NotebookPen size={14} aria-hidden /> Case notes
              </button>
            )}
          </div>

          {tab === 'notes' ? (
            <CaseNotes />
          ) : tab === 'file' && pending ? (
            <p className="bs-gh-empty bs-gh-card">Your report is with the precinct. The answer comes in the morning: get some sleep.</p>
          ) : tab === 'records' ? (
            visible.length === 0 ? (
              <p className="bs-gh-empty bs-gh-card">{term ? `No records match “${query}”.` : 'No reports filed yet.'}</p>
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
            <ReportForm draft={draft} onDraft={setDraft} level={level} onLevel={inGame ? undefined : setLevelOverride} onSubmit={submit} hint={hint} />
          )}
        </>
      )}

      <button type="button" className="bs-mail-learnmore" onClick={onOpenSite}>
        Learn more about Report — file it. Forget it.
      </button>
    </div>
  );
}
