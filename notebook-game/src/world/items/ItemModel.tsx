import type { ItemId } from '../../game/slices/items';
import { BoxModel } from '../box/BoxModel';
import { NoteModel } from './NoteModel';
import { CupModel } from './CupModel';
import { FoodModel } from './FoodModel';

// Model of any item that goes in the hand.
export function ItemModel({ id }: { id: ItemId }) {
  switch (id) {
    case 'box':
      return <BoxModel />;
    case 'note':
      return <NoteModel />;
    case 'coffee':
      return <CupModel />;
    case 'food':
      return <FoodModel />;
  }
}
