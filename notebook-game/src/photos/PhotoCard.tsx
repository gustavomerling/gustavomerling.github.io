import { useMemo } from 'react';
import { renderPhotoKind, type PhotoKind } from './render';

interface PhotoCardProps {
  seed: string;
  kind: PhotoKind;
  label: string;
}

export function PhotoCard({ seed, kind, label }: PhotoCardProps) {
  const src = useMemo(() => renderPhotoKind(kind, seed), [seed, kind]);
  return (
    <figure className={`photo-card photo-card-${kind}`}>
      <img src={src} alt={`${kind} generated from seed ${seed}`} />
      <figcaption title={seed}>{label}</figcaption>
    </figure>
  );
}
