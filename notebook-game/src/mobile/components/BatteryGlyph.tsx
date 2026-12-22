// Battery outline with a fill bar for the level.
export function BatteryGlyph({ level }: { level: number }) {
  return (
    <span className="m-battery" aria-label={`Battery ${level}%`}>
      <span className="m-battery-fill" style={{ width: `${level}%` }} />
    </span>
  );
}
