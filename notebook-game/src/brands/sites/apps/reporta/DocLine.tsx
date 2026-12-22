interface DocLineProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options?: readonly string[];
  placeholder?: string;
  required?: boolean;
  /** Takes several suggestions, separated by commas. */
  multiple?: boolean;
  open: boolean;
  onOpen: (open: boolean) => void;
}

const parts = (value: string) => value.split(',').map((p) => p.trim()).filter(Boolean);

/** One underlined line of the ELECTRONIC POLICE REPORT, with the suggestions listed right below it. */
export function DocLine({ label, value, onChange, options, placeholder, required, multiple, open, onOpen }: DocLineProps) {
  const chosen = multiple ? parts(value) : [value.trim()];
  // While typing, the last piece filters; a complete choice lists everything again.
  const typed = (multiple ? value.split(',').pop() ?? '' : value).trim().toLowerCase();
  const complete = options?.some((o) => o.toLowerCase() === typed);
  const visible = options?.filter((o) => !typed || complete || o.toLowerCase().includes(typed)) ?? [];

  const choose = (option: string) => {
    if (!multiple) {
      onChange(option);
      onOpen(false);
      return;
    }
    const known = chosen.filter((c) => options?.includes(c));
    onChange((known.includes(option) ? known.filter((c) => c !== option) : [...known, option]).join(', '));
  };

  return (
    <div className="bs-rep-field-wrap" data-docline>
      <div className="bs-rep-docline">
        <span>
          {label}
          {required ? ' *' : ''}:
        </span>
        <input
          type="text"
          value={value}
          onChange={(e) => {
            onChange(e.target.value);
            onOpen(true);
          }}
          onFocus={() => onOpen(true)}
          onClick={() => onOpen(true)}
          placeholder={placeholder}
          aria-label={label}
          autoComplete="off"
        />
      </div>
      {open && visible.length > 0 && (
        <div className="bs-rep-options" role="listbox" aria-label={`${label}: suggestions`}>
          {visible.map((option) => (
            <button key={option} type="button" role="option" aria-selected={chosen.includes(option)} onClick={() => choose(option)}>
              {option}
            </button>
          ))}
          {multiple && (
            <button type="button" className="is-done" onClick={() => onOpen(false)}>
              Done
            </button>
          )}
        </div>
      )}
    </div>
  );
}
