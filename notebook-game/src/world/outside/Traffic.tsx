import { useFrame } from '@react-three/fiber';
import { isPaused } from '../../game/usePaused';
import { useGame } from '../../game/store';
import { CARS, stepTraffic } from './trafficSim';
import { TrafficCar } from './TrafficCar';

/** The cars driving down the street. The street stops with the game. */
export function Traffic() {
  useFrame((_, dt) => {
    const s = useGame.getState();
    if (!isPaused(s)) stepTraffic(Math.min(dt, 0.1), s.minutes);
  });
  return (
    <>
      {CARS.map((car, i) => (
        <TrafficCar key={i} car={car} />
      ))}
    </>
  );
}
