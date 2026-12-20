import { useEffect, useMemo, useState } from 'react';
import { RefreshCw, Shuffle } from 'lucide-react';
import { PhotoCard } from './PhotoCard';
import type { PhotoKind } from './render';

const DEFAULT_SEED = 'box-001';

function randomSeed(): string {
  return `photo-${Math.floor(Math.random() * 0xffffff)
    .toString(16)
    .padStart(6, '0')}`;
}

interface Section {
  kind: PhotoKind;
  title: string;
  count: number;
}

const SECTIONS: Section[] = [
  { kind: 'avatar', title: 'Avatars — 64 x 64', count: 12 },
  { kind: 'photo', title: 'Photos — 160 x 90', count: 6 },
  { kind: 'car', title: 'Cars — 160 x 90', count: 6 },
  { kind: 'food', title: 'Food — 160 x 90', count: 8 },
  { kind: 'place', title: 'Places — 160 x 90', count: 6 },
];

// Route /photos: preview of the procedural avatars, photos, cars, food and places.
export function PhotosPage() {
  const [seed, setSeed] = useState(DEFAULT_SEED);
  const [draft, setDraft] = useState(DEFAULT_SEED);

  const seeds = useMemo(
    () =>
      SECTIONS.map((s) => ({
        ...s,
        seeds: Array.from({ length: s.count }, (_, i) => `${seed}:${s.kind}:${i}`),
      })),
    [seed],
  );

  useEffect(() => {
    const prev = document.title;
    document.title = 'Photos — procedural';
    return () => {
      document.title = prev;
    };
  }, []);

  const applySeed = (value: string) => {
    const next = value.trim() || DEFAULT_SEED;
    setDraft(next);
    setSeed(next);
  };

  return (
    <div className="photos-page">
      <header className="photos-head">
        <h1>Procedural photos</h1>
        <form
          className="photos-form"
          onSubmit={(e) => {
            e.preventDefault();
            applySeed(draft);
          }}
        >
          <input
            className="photos-input"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Seed"
            aria-label="Seed"
          />
          <button type="submit" className="photos-btn">
            <RefreshCw size={14} />
            Generate
          </button>
          <button type="button" className="photos-btn" onClick={() => applySeed(randomSeed())}>
            <Shuffle size={14} />
            Random seed
          </button>
        </form>
      </header>

      {seeds.map((section) => (
        <section key={section.kind} className="photos-section">
          <h2>
            {section.title}
            <span>{section.count} results</span>
          </h2>
          <div className={`photos-grid photos-grid-${section.kind}`}>
            {section.seeds.map((s, i) => (
              <PhotoCard
                key={s}
                seed={s}
                kind={section.kind}
                label={section.kind === 'avatar' ? `#${i + 1}` : `${seed} #${i + 1}`}
              />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
