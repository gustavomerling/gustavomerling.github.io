export interface Toast {
  id: number;
  text: string;
  tone: 'info' | 'good' | 'bad';
}

/** Notificações dos eventos do jogo (somem sozinhas). */
export function Toasts({ toasts }: { toasts: Toast[] }) {
  return (
    <div className="toasts" aria-live="polite">
      {toasts.map((t) => (
        <div key={t.id} className={`toast ${t.tone}`}>
          {t.text}
        </div>
      ))}
    </div>
  );
}
