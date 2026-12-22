interface HomeIndicatorProps {
  onHome: () => void;
  onSwitcher: () => void;
}

// Bottom bar: tap goes home, double tap opens the app switcher.
export function HomeIndicator({ onHome, onSwitcher }: HomeIndicatorProps) {
  return (
    <button
      type="button"
      className="m-home-indicator"
      onClick={onHome}
      onDoubleClick={onSwitcher}
      aria-label="Home (double tap: switch apps)"
      title="Tap: home · Double tap: switch apps"
    >
      <span />
    </button>
  );
}
