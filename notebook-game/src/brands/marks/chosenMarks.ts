// Icons chosen on /icons (12/21/2026) that replace the original bespoke marks.
// The drawings live in src/icons/alt (new concepts) and src/icons/refined (refined originals)
// and only take size, palette and label;
// these adapters give them the BespokeMarkProps shape the registries expect.
import { createElement, type ComponentType } from 'react';
import { InitialArt } from '../../icons/InitialArt';
import type { AltMarkProps } from '../../icons/alt/types';
import { FamilyTile } from '../../icons/tiles/FamilyTile';
import { houseFor, paletteFor } from '../palettes';
import { wordmarkFor } from '../wordmarks';
import type { BespokeMarkProps } from './types';

/** Wraps an option-C drawing as a brand mark (bare is ignored: the drawing always sits on its tile). */
export function altBrandMark(Alt: ComponentType<AltMarkProps>, brandId: string, name: string): ComponentType<BespokeMarkProps> {
  const Mark = ({ size = 68, palette, label }: BespokeMarkProps) =>
    createElement(Alt, { size, palette: palette ?? paletteFor(brandId), label: label ?? name });
  Mark.displayName = `${name.replace(/\s+/g, '')}ChosenMark`;
  return Mark;
}

/** Wraps an option-C drawing as a monopoly mark. */
export function altMonopolyMark(Alt: ComponentType<AltMarkProps>, monopolyId: string, name: string): ComponentType<BespokeMarkProps> {
  const Mark = ({ size = 72, palette, label }: BespokeMarkProps) =>
    createElement(Alt, { size, palette: palette ?? houseFor(monopolyId).colors, label: label ?? name });
  Mark.displayName = `${name.replace(/\s+/g, '')}ChosenMark`;
  return Mark;
}

/** Option B (detailed initial) as a brand mark, in the brand's own wordmark font. */
export function initialBrandMark(
  brandId: string,
  name: string,
  family: 'tech' | 'social' | 'transport' | 'finance' | 'media',
  initials: string,
): ComponentType<BespokeMarkProps> {
  const mark = wordmarkFor(brandId);
  const Mark = ({ size = 68, palette, label }: BespokeMarkProps) => {
    const colors = palette ?? paletteFor(brandId);
    const art = createElement(InitialArt, { family, palette: colors, initials, font: mark.stack, weight: Math.max(700, mark.weight) });
    return createElement(FamilyTile, { family, palette: colors, size, label: label ?? name, children: art });
  };
  Mark.displayName = `${name.replace(/\s+/g, '')}InitialMark`;
  return Mark;
}
