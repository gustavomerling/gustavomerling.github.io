import { useGame } from '../../game/store';
import { LaptopStation } from './LaptopStation';
import { CoffeeStation } from './CoffeeStation';
import { BedSpot } from './BedSpot';
import { ClockTicker } from './ClockTicker';

// Daily routine points: notebooks, coffee machine, bed and clock.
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
