interface OptionRowProps<T extends string | number | boolean> {
  label: string;
  hint?: string;
  value: T | null;
  options: readonly { value: T; label: string }[];
  onChange: (value: T) => void;
}

/** One option of the graphics screen: label on the left, choices on the right. */
export function OptionRow<T extends string | number | boolean>({ label, hint, value, options, onChange }: OptionRowProps<T>) {
  return (
    <div className="option-row" role="group" aria-label={label}>
      <div className="option-text">
        <strong>{label}</strong>
        {hint && <span>{hint}</span>}
      </div>
      <div className="option-choices">
        {options.map((o) => (
          <button key={String(o.value)} type="button" aria-pressed={o.value === value} onClick={() => onChange(o.value)}>
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}
