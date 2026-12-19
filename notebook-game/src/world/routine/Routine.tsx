import { useGame } from '../../game/store';
import { LaptopStation } from './LaptopStation';
import { CoffeeStation } from './CoffeeStation';
import { BedSpot } from './BedSpot';
import { ClockTicker } from './ClockTicker';

/** Pontos da rotina diária: notebooks, cafeteira, cama e o relógio. */
export function Routine() {
  const caseLaptop = useGame((s) => s.caseLaptop);
  return (
    <>
      <LaptopStation id="work" />
      {caseLaptop && <LaptopStation id="case" />}
      <CoffeeStation />
      <BedSpot />
      <ClockTicker />
    </>
  );
}
