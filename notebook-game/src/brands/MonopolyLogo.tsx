import { BESPOKE_MONOPOLY_MARKS } from './marks/registry';
import { LANGUAGES, type MonopolyId } from './languages';
import { houseFor } from './palettes';

export function MonopolyLogo({ monopolyId, size = 72 }: { monopolyId: MonopolyId; size?: number }) {
  const lang = LANGUAGES[monopolyId];
  const house = houseFor(monopolyId).colors;
  const Bespoke = BESPOKE_MONOPOLY_MARKS[monopolyId];
  if (!Bespoke) return null;
  return <Bespoke size={size} palette={house} label={lang.label} />;
}
