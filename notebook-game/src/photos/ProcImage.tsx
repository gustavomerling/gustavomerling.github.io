import { useMemo } from 'react';
import { renderPhotoKind, type PhotoKind } from './render';

interface ProcImageProps {
  kind: PhotoKind;
  seed: string;
  alt: string;
  className?: string;
}

/** Pixel image drawn from a seed (same generators as the /photos page). */
export function ProcImage({ kind, seed, alt, className }: ProcImageProps) {
  const src = useMemo(() => renderPhotoKind(kind, seed), [kind, seed]);
  return <img className={className} src={src} alt={alt} draggable={false} />;
}
