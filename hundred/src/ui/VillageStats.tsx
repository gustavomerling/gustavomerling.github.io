import { Bird, Egg, Sprout } from 'lucide-react';
import type { VillageInfo } from '../game/config';
import { tr } from '../i18n';

/** Roça (canteiros e quantos estão maduros), galinhas no cercado e ovos esperando. Some enquanto não há nada. */
export function VillageStats({ v }: { v: VillageInfo }) {
  if (!v.plots && !v.chickens) return null;
  return (
    <div className="village">
      {v.plots > 0 && (
        <span title={tr(`Canteiros da roça (${v.ripe} maduros)`, `Farm plots (${v.ripe} ripe)`)}>
          <Sprout size={15} /> {v.ripe}/{v.plots}
        </span>
      )}
      {v.chickens > 0 && (
        <span title={tr('Galinhas nos cercados', 'Chickens in pens')}>
          <Bird size={15} /> {v.chickens}
        </span>
      )}
      {v.chickens > 0 && (
        <span title={tr('Ovos esperando nos cercados', 'Eggs waiting in pens')}>
          <Egg size={15} /> {v.eggs}
        </span>
      )}
    </div>
  );
}
