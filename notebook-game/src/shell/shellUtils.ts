// Value of a pill slider under the pointer (vertical sliders grow upwards).
export function levelFromPointer(rect: DOMRect, x: number, y: number, vertical: boolean, min: number, max: number) {
  const t = vertical ? 1 - (y - rect.top) / rect.height : (x - rect.left) / rect.width;
  const clamped = Math.max(0, Math.min(1, t));
  return Math.round(min + clamped * (max - min));
}

// Greeting for the time of day (hour 0-23).
export function greeting(hour: number) {
  if (hour < 5) return 'Good night';
  if (hour < 12) return 'Good morning';
  if (hour < 18) return 'Good afternoon';
  return 'Good evening';
}
