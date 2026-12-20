import { useGame } from '../../game/store';
import { DeliveryBox } from '../box/DeliveryBox';
import { PlacedNote } from './PlacedNote';
import { PlacedFood } from './PlacedFood';

// Loose items in the world: box, note and iFood.
export function PlacedItems() {
  const note = useGame((s) => s.placed.note);
  const food = useGame((s) => s.placed.food);
  return (
    <>
      <DeliveryBox />
      {note && <PlacedNote key={note.pos.join(',')} at={note} />}
      {food && <PlacedFood key={food.pos.join(',')} at={food} />}
    </>
  );
}
