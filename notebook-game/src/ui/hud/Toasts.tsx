import { useEffect } from 'react';
import { Banknote, Info, Mail, Pin, Search, type LucideIcon } from 'lucide-react';
import type { Toast, ToastKind } from '../../game/slices/ui';
import { useGame } from '../../game/store';
import { usePaused } from '../../game/usePaused';

const ICONS: Record<ToastKind, LucideIcon> = { info: Info, pay: Banknote, clue: Search, pin: Pin, mail: Mail };
// Enough to read it, whatever its length.
const readingTime = (text: string) => 1800 + text.length * 55;

function ToastSlip({ toast }: { toast: Toast }) {
  const dropToast = useGame((s) => s.dropToast);
  const paused = usePaused();
  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => dropToast(toast.id), readingTime(toast.text));
    return () => clearTimeout(t);
  }, [toast, paused, dropToast]);
  const Icon = ICONS[toast.kind];
  return (
    <li className={`toast is-${toast.kind}`}>
      <Icon size={18} strokeWidth={2.4} aria-hidden /> {toast.text}
    </li>
  );
}

/** Short messages, printed like slips. They wait while the game is paused. */
export function Toasts() {
  const toasts = useGame((s) => s.toasts);
  return (
    <ul className="toasts" role="status">
      {toasts.map((t) => (
        <ToastSlip key={t.id} toast={t} />
      ))}
    </ul>
  );
}
