import { useRef } from 'react';

interface HomeIndicatorProps {
  onHome: () => void;
  onSwitcher: () => void;
}

// Bottom indicator: tap goes home, long press opens the app switcher.
export function HomeIndicator({ onHome, onSwitcher }: HomeIndicatorProps) {
  const timerRef = useRef<number | null>(null);
  const longPressed = useRef(false);

  const onDown = () => {
    longPressed.current = false;
    timerRef.current = window.setTimeout(() => {
      longPressed.current = true;
      onSwitcher();
      timerRef.current = null;
    }, 420);
  };

  const onUp = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    if (!longPressed.current) onHome();
  };

  const onCancel = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  return (
    <button
      type="button"
      className="m-home-indicator"
      onPointerDown={onDown}
      onPointerUp={onUp}
      onPointerCancel={onCancel}
      aria-label="Home"
    />
  );
}
