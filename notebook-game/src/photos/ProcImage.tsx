import { useMemo } from 'react';
import { renderPhotoKind, type PhotoKind } from './render';

interface ProcImageProps {
  kind: PhotoKind;
  seed: string;
  alt: string;
  className?: string;
  /** Photo only: names of the people in it (same name, same look as their avatar). */
  people?: string[];
  /** Car only: plate text, shown on the bumper (car faces the camera). */
  plate?: string;
  /** Car only: color name such as "Dark gray". */
  color?: string;
}

/** Pixel image drawn from a seed (same generators as the /photos page). */
export function ProcImage({ kind, seed, alt, className, people, plate, color }: ProcImageProps) {
  const peopleKey = people?.join('|') ?? '';
  const src = useMemo(
    () => renderPhotoKind(kind, seed, { people: peopleKey ? peopleKey.split('|') : undefined, plate, color }),
    [kind, seed, peopleKey, plate, color],
  );
  return <img className={className} src={src} alt={alt} draggable={false} />;
}
