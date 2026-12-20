interface HomeIndicatorProps {
  onHome: () => void;
  onSwitcher: () => void;
}

// Bottom indicator: tap goes home, long press opens the switcher.
export function HomeIndicator({ onHome, onSwitcher }: HomeIndicatorProps) {
  let timer: number | null = null;
  const start = () => {
    timer = window.setTimeout(() => {
      onSwitcher();
      timer = null;
    }, 450);
  };
  const cancel = () => {
    if (timer !== null) {
      window.clearTimeout(timer);
      timer = null;
      onHome();
    }
  };
  return (
    <div
      className="m-home-indicator"
      onPointerDown={start}
      onPointerUp={cancel}
      onPointerCancel={cancel}
      onPointerLeave={cancel}
      aria-label="Home"
    />
  );
}