import type { MouseEvent } from 'react';
import { Search } from 'lucide-react';
import { BrandLogo } from '../../brands/BrandLogo';
import { getBrandPalette } from '../../brands/brandLookup';
import { useGame } from '../../game/store';
import { Dock } from './Dock';
import { TrayIsland } from './TrayIsland';

interface ShelfProps {
  realClock: boolean;
  quickOpen: boolean;
  onQuick: () => void;
}

// Bottom shelf: three floating glass islands (launcher + search, dock, tray).
export function Shelf({ realClock, quickOpen, onQuick }: ShelfProps) {
  const startOpen = useGame((s) => s.osStartOpen);
  const toggleStart = useGame((s) => s.toggleStart);

  // The search pill opens the launcher with the cursor already in its search field.
  const openSearch = (e: MouseEvent<HTMLButtonElement>) => {
    const screen = e.currentTarget.closest('.os-screen');
    toggleStart(true);
    requestAnimationFrame(() => screen?.querySelector<HTMLInputElement>('.os-launcher-search input')?.focus());
  };

  return (
    <footer className="os-shelf">
      <div className="os-island os-start">
        <button
          type="button"
          className={`os-start-btn ${startOpen ? 'open' : ''}`}
          onClick={() => toggleStart()}
          title="Launcher"
          aria-label="Open launcher"
        >
          <BrandLogo brandId="computer-os" size={24} palette={getBrandPalette('computer-os')} />
        </button>
        <button type="button" className="os-search-pill" onClick={openSearch} aria-label="Search apps">
          <Search size={12} strokeWidth={2.4} />
          <span>Search</span>
        </button>
      </div>
      <Dock />
      <TrayIsland realClock={realClock} quickOpen={quickOpen} onQuick={onQuick} />
    </footer>
  );
}
