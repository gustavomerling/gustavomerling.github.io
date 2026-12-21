import type { ReactNode } from 'react';
import type { MonopolyId } from '../../brands/languages';
import { OblivionPlate } from '../../brands/marks/OblivionPlate';
import { PressTile } from '../../brands/marks/PressTile';
import { AsphaltTile } from './AsphaltTile';
import { GlassTile } from './GlassTile';
import { VaultTile } from './VaultTile';

interface FamilyTileProps {
  family: MonopolyId;
  /** [tint, light, core, deep, accent]. */
  palette: string[];
  size: number;
  label: string;
  children: ReactNode;
}

/** The tile shape of a monopoly family, filled with any glyph. */
export function FamilyTile({ family, palette, size, label, children }: FamilyTileProps) {
  const [tint, light, core, deep, accent] = palette;
  switch (family) {
    case 'tech':
      return <OblivionPlate tint={tint} size={size} bare={false} label={label}>{children}</OblivionPlate>;
    case 'social':
      return <GlassTile light={light} core={core} deep={deep} size={size} label={label}>{children}</GlassTile>;
    case 'transport':
      return <AsphaltTile edge={light} size={size} label={label}>{children}</AsphaltTile>;
    case 'finance':
      return <VaultTile deep={deep} brass={light} size={size} label={label}>{children}</VaultTile>;
    case 'media':
      return <PressTile base={core} deep={deep} fold={accent} size={size} bare={false} label={label}>{children}</PressTile>;
  }
}
