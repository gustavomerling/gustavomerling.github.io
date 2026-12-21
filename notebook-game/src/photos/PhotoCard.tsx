import { useMemo } from 'react';
import { renderPhotoKind, type PhotoKind } from './render';

interface PhotoCardProps {
  seed: string;
  kind: PhotoKind;
  label: string;
  people?: string[];
}

export function PhotoCard({ seed, kind, label, people }: PhotoCardProps) {
  const peopleKey = people?.join('|') ?? '';
  const src = useMemo(
    () => renderPhotoKind(kind, seed, { people: peopleKey ? peopleKey.split('|') : undefined }),
    [seed, kind, peopleKey],
  );
  return (
    <figure className={`photo-card photo-card-${kind}`}>
      <img src={src} alt={`${kind} generated from seed ${seed}`} />
      <figcaption title={seed}>{label}</figcaption>
    </figure>
  );
}
