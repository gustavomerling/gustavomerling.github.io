import type { ReactNode } from 'react';

interface LabelRowProps {
  onClick: () => void;
  children: ReactNode;
  /** Right side of the row. */
  note?: ReactNode;
  primary?: boolean;
  autoFocus?: boolean;
}

/** One line of the label that is a button. */
export function LabelRow({ onClick, children, note, primary, autoFocus }: LabelRowProps) {
  return (
    <button type="button" className={`label-row${primary ? ' is-primary' : ''}`} onClick={onClick} autoFocus={autoFocus}>
      <span>{children}</span>
      {note && <small>{note}</small>}
    </button>
  );
}
