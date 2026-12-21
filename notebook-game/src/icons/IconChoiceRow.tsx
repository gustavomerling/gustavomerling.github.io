import { OPTION_LABELS, ROUND1_DECIDED, roundTwoOptions, type IconEntry, type IconOption } from './iconCatalog';
import { IconVariant } from './IconVariant';

interface IconChoiceRowProps {
  entry: IconEntry;
  picked?: IconOption;
  onPick: (option: IconOption) => void;
}

/** One icon with its options side by side, each a radio (large preview + small size check). Decided icons show as chosen. */
export function IconChoiceRow({ entry, picked, onPick }: IconChoiceRowProps) {
  const options = roundTwoOptions(entry.key);
  const decided = ROUND1_DECIDED[entry.key];

  if (decided) {
    return (
      <li className="icons-row icons-row--decided">
        <div className="icons-row-head">
          <strong>{entry.name}</strong>
          <code>{entry.key}</code>
        </div>
        <div className="icons-row-options">
          <div className="icons-option icons-option--static">
            <span className="icons-option-preview">
              <IconVariant entry={entry} option="A" size={64} />
              <IconVariant entry={entry} option="A" size={28} />
            </span>
            <span className="icons-option-label">Chosen · {decided} {OPTION_LABELS[decided]}</span>
          </div>
        </div>
      </li>
    );
  }

  return (
    <li className={`icons-row${picked ? ' icons-row--done' : ''}`}>
      <div className="icons-row-head">
        <strong>{entry.name}</strong>
        <code>{entry.key}</code>
      </div>
      <div className="icons-row-options" role="radiogroup" aria-label={`${entry.name} icon`}>
        {options.map((option) => (
          <label key={option} className={`icons-option${picked === option ? ' icons-option--picked' : ''}`}>
            <input type="radio" name={entry.key} value={option} checked={picked === option} onChange={() => onPick(option)} />
            <span className="icons-option-preview">
              <IconVariant entry={entry} option={option} size={64} />
              <IconVariant entry={entry} option={option} size={28} />
            </span>
            <span className="icons-option-label">
              {option} · {OPTION_LABELS[option]}
            </span>
          </label>
        ))}
      </div>
    </li>
  );
}
