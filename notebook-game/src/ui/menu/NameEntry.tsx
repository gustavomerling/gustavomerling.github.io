import { useState } from 'react';
import { useGame } from '../../game/store';

export function NameEntry() {
  const [name, setName] = useState('');
  const setPlayerName = useGame((s) => s.setPlayerName);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (trimmed.length > 0) {
      setPlayerName(trimmed);
    }
  };

  return (
    <div className="menu-screen name-entry">
      <h1 className="menu-title">Box with no sender</h1>
      <form className="name-entry-form" onSubmit={handleSubmit}>
        <label htmlFor="player-name" className="name-entry-label">
          What is your name?
        </label>
        <input
          id="player-name"
          type="text"
          className="name-entry-input"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Type your name"
          autoFocus
          maxLength={30}
        />
        <button type="submit" className="menu-btn" disabled={name.trim().length === 0}>
          Start
        </button>
      </form>
    </div>
  );
}
