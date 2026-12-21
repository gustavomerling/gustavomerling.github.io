import { BrandLogo } from '../brands/BrandLogo';
import { MonopolyLogo } from '../brands/MonopolyLogo';
import type { MonopolyId } from '../brands/languages';
import { SystemIcon } from '../designSystem/SystemIcon';
import type { SystemIconId } from '../designSystem/tokens';
import { ALT_MARKS } from './alt/registry';
import { InitialArt } from './InitialArt';
import { REFINED_MARKS } from './refined/registry';
import type { IconEntry, IconOption } from './iconCatalog';
import { FamilyTile } from './tiles/FamilyTile';

interface IconVariantProps {
  entry: IconEntry;
  option: IconOption;
  size: number;
}

/** Draws one of the 3 options of an icon entry. */
export function IconVariant({ entry, option, size }: IconVariantProps) {
  if (option === 'A') {
    if (entry.kind === 'monopoly') return <MonopolyLogo monopolyId={entry.id as MonopolyId} size={size} />;
    if (entry.kind === 'system') return <SystemIcon id={entry.id as SystemIconId} size={size} />;
    return <BrandLogo brandId={entry.id} size={size} palette={entry.palette} />;
  }

  if (option === 'B') {
    return (
      <FamilyTile family={entry.family} palette={entry.palette} size={size} label={entry.name}>
        <InitialArt family={entry.family} palette={entry.palette} initials={entry.initials} font={entry.font} weight={entry.weight} />
      </FamilyTile>
    );
  }

  if (option === 'R') {
    const Refined = REFINED_MARKS[entry.key];
    if (!Refined) return <span className="icons-missing">none</span>;
    return <Refined size={size} palette={entry.palette} label={entry.name} />;
  }

  const Alt = ALT_MARKS[entry.key];
  if (!Alt) return <span className="icons-missing">soon</span>;
  return <Alt size={size} palette={entry.palette} label={entry.name} />;
}
