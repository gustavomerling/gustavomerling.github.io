interface HomeIndicatorProps {
  onHome: () => void;
}

// Bottom bar: click goes home.
export function HomeIndicator({ onHome }: HomeIndicatorProps) {
  return <button type="button" className="m-home-indicator" onClick={onHome} aria-label="Home" />;
}
