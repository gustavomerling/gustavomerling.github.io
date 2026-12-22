import { modeled } from '../models/modeled';

// Furniture that is only its Blender model (scripts/blender/furniture.py): name and the footprint it was drawn for.
// Back at -z, front at +z, except: deskChair and counter face -x or +x, lockers open to +x.
export const CoffeeTable = modeled('coffeeTable', 1.2, 0.7);
export const Desk = modeled('desk', 0.7, 1.8);
export const Table = modeled('table', 1.4, 0.6);
export const Chair = modeled('chair', 0.4, 0.4);
export const DeskChair = modeled('deskChair', 0.45, 0.45);
export const Bench = modeled('bench', 0.42, 1.25);
export const Toilet = modeled('toilet', 0.5, 0.4);
export const Shower = modeled('shower', 0.65, 0.9);
export const Counter = modeled('counter', 0.8, 2);
export const Lockers = modeled('lockers', 0.5, 3);
export const Wardrobe = modeled('wardrobe', 1.2, 0.52);
export const Bookcase = modeled('bookcase', 0.95, 0.3);
export const WallShelf = modeled('wallShelf', 1.2, 0.19);
export const ShoeBench = modeled('shoeBench', 0.78, 0.3);
export const CoatHooks = modeled('coatHooks', 0.66, 0.1);
export const Fridge = modeled('fridge', 0.39, 0.47);
export const AirConditioner = modeled('airConditioner', 0.85, 0.2);
export const DeskLamp = modeled('deskLamp', 0.16, 0.16);
export const PenCup = modeled('penCup', 0.24, 0.1);
export const CoffeeTray = modeled('coffeeTray', 0.34, 0.24);
export const Towel = modeled('towel', 0.5, 0.08);
export const SideTable = modeled('sideTable', 0.42, 0.42);
export const Sconce = modeled('sconce', 0.1, 0.12);
export const Pendant = modeled('pendant', 0.3, 0.3);
