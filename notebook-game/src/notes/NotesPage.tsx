import { useEffect, useState } from 'react';

// Route /notes: viewer for physical notes/photos/letters (mock).
export function NotesPage() {
  const [items, setItems] = useState<string[]>([]);

  useEffect(() => {
    // Mock data: items from box contents
    const mock = [
      'Handwritten note — found in the box',
      'Printed photo — date: 03/14, GPS: 40.7128, -74.0060',
      'Box letter — villain description',
      'Receipt — proof of purchase',
    ];
    setItems(mock);
  }, []);

  return (
    <div className="notes-page">
      <h2>Notes and documents</h2>
      <ul>
        {items.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
    </div>
  );
}