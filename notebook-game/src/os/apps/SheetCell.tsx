export type SheetCellState = 'idle' | 'ok' | 'bad';

interface SheetCellProps {
  cellId: string;
  label: string;
  value: string;
  state: SheetCellState;
  disabled?: boolean;
  onChange: (value: string) => void;
  onEnter: () => void;
}

/** Célula de total editável da planilha (número inteiro), com marcação de acerto/erro depois de Conferir. */
export function SheetCell({ cellId, label, value, state, disabled, onChange, onEnter }: SheetCellProps) {
  return (
    <td className="sheet-total">
      <input
        className={`sheet-input ${state === 'idle' ? '' : state}`}
        data-cell={cellId}
        aria-label={label}
        inputMode="numeric"
        placeholder="0"
        maxLength={8}
        value={value}
        disabled={disabled}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter') {
            e.preventDefault();
            onEnter();
          }
        }}
      />
    </td>
  );
}
