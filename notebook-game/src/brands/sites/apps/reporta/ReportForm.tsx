import { useState, type FormEvent } from 'react';
import { FilePlus2 } from 'lucide-react';
import { DocLine } from './DocLine';
import type { ReportBlank, ReportDraft } from '../../../../game/report';
import { hasTier, missingBlanks } from './reportDraft';
import { REPORT_LEVEL_ORDER, REPORT_LEVELS, REPORTA_PRECINCTS, type ReportLevel } from './reportaData';
import { REPORT_OPTIONS } from './reportOptions';

interface ReportFormProps {
  draft: ReportDraft;
  onDraft: (draft: ReportDraft) => void;
  level: ReportLevel;
  /** Level chips of the preview. In the game the level is the story's. */
  onLevel?: (level: ReportLevel) => void;
  onSubmit: () => void;
  /** Said above the form. */
  hint?: string;
}

/** ELECTRONIC POLICE REPORT form: the blanks grow with the level. */
export function ReportForm({ draft, onDraft, level, onLevel, onSubmit, hint }: ReportFormProps) {
  const [openLine, setOpenLine] = useState<ReportBlank | null>(null);
  const [error, setError] = useState<string | null>(null);
  const info = REPORT_LEVELS[level];
  const tier = (need: ReportLevel) => hasTier(level, need);

  const line = (key: ReportBlank, label: string, options: readonly string[], placeholder?: string, multiple?: boolean) => (
    <DocLine
      label={label}
      value={draft[key]}
      onChange={(value) => onDraft({ ...draft, [key]: value })}
      options={options}
      placeholder={placeholder}
      required={!['reporter', 'subject', 'precinct'].includes(key)}
      multiple={multiple}
      open={openLine === key}
      onOpen={(open) => setOpenLine(open ? key : null)}
    />
  );

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const missing = missingBlanks(draft, level);
    if (missing.length) {
      setError(`Fill in: ${missing.join(', ')}. Pick a suggestion or type your own.`);
      return;
    }
    setError(null);
    onSubmit();
  };

  return (
    <form
      className="bs-gh-card bs-rep-form bs-rep-doc"
      onSubmit={submit}
      onPointerDown={(e) => {
        if (!(e.target as Element).closest('[data-docline]')) setOpenLine(null);
      }}
      noValidate
    >
      {onLevel && (
        <div className="bs-rep-levels" role="group" aria-label="Report level">
          {REPORT_LEVEL_ORDER.map((id) => (
            <button
              key={id}
              type="button"
              className={`bs-gh-pillbtn${level === id ? ' is-on' : ''}`}
              onClick={() => onLevel(id)}
              aria-pressed={level === id}
              title={`${REPORT_LEVELS[id].blanks} blanks`}
            >
              {REPORT_LEVELS[id].label} · {REPORT_LEVELS[id].blanks}
            </button>
          ))}
          <span className="bs-gh-muted">Same blanks as the case summary, by level.</span>
        </div>
      )}

      {hint && <p className="bs-rep-hint">{hint}</p>}
      <h3 className="bs-rep-doc-title">ELECTRONIC POLICE REPORT</h3>
      {line('reporter', 'Reporter', [...new Set([draft.reporter, 'Anonymous'])].filter(Boolean))}
      {line('subject', 'Subject', REPORT_OPTIONS.subjects, 'Disappearance of ...')}
      {line('type', 'Type', [...new Set([...info.types, 'Missing person'])], 'Theft, Fraud...')}

      <p className="bs-rep-doc-section">CASE SUMMARY:</p>
      {line('who', 'Who', REPORT_OPTIONS.people, 'First name')}
      {line('what', 'What happened', REPORT_OPTIONS.whatHappened, 'What the person did, or had to do')}
      {tier('normal') && line('reasons', 'Reasons', REPORT_OPTIONS.reasons, 'All of them', true)}
      {line('responsible', 'Responsible', REPORT_OPTIONS.responsible, 'Full name')}
      {tier('normal') && line('responsibleRole', "Responsible's role", REPORT_OPTIONS.roles, 'Who they were to the person')}
      {tier('hard') && (
        <>
          {line('date', 'Date', REPORT_OPTIONS.dates, 'Month and day')}
          {line('place', 'Place', REPORT_OPTIONS.places, 'Where it happened')}
          {line('method', 'Method', REPORT_OPTIONS.methods, 'How it was done')}
          {line('accomplice', 'Accomplice', REPORT_OPTIONS.responsible, 'Full name')}
          {line('accompliceRole', "Accomplice's role", REPORT_OPTIONS.roles, 'What they do')}
        </>
      )}
      {tier('master') && (
        <>
          {line('falseClue', 'False clue', REPORT_OPTIONS.falseClues, 'Who everyone suspected, and why not')}
          {line('currentLocation', 'Current location', REPORT_OPTIONS.currentLocations, 'Where the person is now')}
          {line('proof', 'Decisive proof', REPORT_OPTIONS.proofs, 'What closes the case')}
        </>
      )}
      {line('precinct', 'Precinct', REPORTA_PRECINCTS)}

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
      <p className="bs-rep-note">Reports filed here get a public record number at once. A signed copy stays at the precinct.</p>
    </form>
  );
}
