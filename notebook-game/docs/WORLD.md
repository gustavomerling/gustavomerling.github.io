# World and plans

Plans in the design document system: x to the right, z down (plan view), 1 unit = 1 m.
Each `PlanDef` (`src/world/plans/`) has `place` (origin, rotation, floor height), walls, doors, furniture and lights.

| Space | Origin (world) | Rotation | Floor (y) | Size |
|---|---|---|---|---|
| Apartment | (1.5; -5) | 0 | 9 (3rd floor) | 6 × 5 |
| Corridor | (0; 0) | 0 | 9 | 12 × 2 |
| Reception | (12; -0.5) | 90 | 0 (ground floor) | 6 × 6 |

- `rot: 90`: the north of the plan (negative z) points to the east of the world. Thus the reception elevator sits on the same vertical as the corridor.
- Elevator cabin: world x 12-14, z 0-2, door on the west face (z 0.3-1.7). `FLOOR_Y = { lobby: 0, apt: 9 }`. The doors close on their own when the player reaches the second corridor door (`unit-2`, x ≤ 9).
- Doors follow the drawing: `hinge`, `closed`, `open`. The opening in the wall is created on its own when the door sits on the wall (`buildWalls`). Adjacent double doors become a single opening.
- Furniture: `turn` aims the front (+z) in world quarter turns (0 south, 1 east, 2 north, 3 west), `lift` raises the base (tables, walls), `seed` picks the variation. `bands` are wall strips (wainscot, tiles, slats, paint).
- Windows: `openings` with `bottom`, `top` and `glass: true`. Baseboards end inside the door frame; an opening with another frame (the elevator) says its width in `frame`.
- `rooms` splits a plan in areas that a door closes (the bathroom), so they are not drawn when they cannot be seen.
- The top corridor wall between x 1.5 and 7.5 belongs to the apartment. The corridor has an opening there from x 1.41 to 7.59 (includes the corners, half thickness on each side) so the walls do not overlap (z-fighting). Shared walls: only one space draws them.
- Walls are 18 cm (`WALL_T`) and ceiling slabs 40 cm (grow upward): thick so light does not pass through. `BUILDING_MASS` touches the outer face of the walls (± `WALL_T / 2`) and the top of the neighboring units follows the 3rd floor ceiling (12.1). On top of everything there is the `ROOF` (x -0.69 to 14.78; z -5.78 to 2.78; y 12.08 to 12.5), a single slab with 0.6 m eaves that closes the elevator shaft and the slab joints.

## Changes from the document
- Units 2 and 3 moved to x 8-9 and 10-11, because the apartment (6 m) occupies x 1.5-7.5 on the top side of the corridor.
- Reception rotated 90° (see above).
- The first day's box sits at (2.5; 9; 0.55), in front of the door.
- Coffee machine and notebooks left the apartment plan: they are interactive and live in `world/routine`, with positions in `game/places.ts`.

## Routine points (`game/places.ts`)
| Point | World |
|---|---|
| Work / received notebook | (7.1; 9.74; -2.15) / (7.1; 9.74; -1.25), screen facing -x |
| Coffee machine | (4.05; 9; -4.55) |
| Bed (E target) | center (2.4; 9.28; -3.85), 1.4 × 1.9 |
| Takeout table (reception) | (9.5; 0.75; 4.1) |
| Wake up | (3.7; 9; -2.4), looking 30° |
| Apartment (`inApartment`) | x 1.5-7.5, z -5-0 |

## Outside (`world/outside/layout.ts`)
- The reception glass door (x = 6) opens west: sidewalk (x 2-6), grass strip (x -3-2), street (x -11 to -3, 12 cm lower, with curb, z -110 to 110) and the sidewalk on the other side, with the building fronts at about x -18.5.
- Floors 1 and 2 (y 2.8-8.8) and the neighboring units of the 3rd are a single volume (`BUILDING_MASS`). Under them, from x 0 to 6, is pilotis with pillars. The `ROOF` covers the whole top (including the elevator box) and casts shadow over the whole building.
- The ground, curbs, columns and lamps are in `layout.ts`; everything else is in `streetPlan.ts`: `PROPS` (trees, bushes, parked cars, street furniture, terrace), `BLOCKS` (modeled buildings: west across the street, north across a small park, east and south) and `SKYLINE` (far towers, boxes with a drawn facade). Models face +z; `turn` there is in degrees.
- The 2nd floor roof outside the apartment's west window (x 0-1.5, z -5-0, y 8.8) is a terrace with railing, outdoor unit and planter.
- `home.glb` holds the windows and moldings of the player's building in world coordinates: if `BUILDING_MASS` changes, change `home()` in `scripts/blender/buildings.py`.
- Windows, shops and lamps light up when it gets dark.
- Mirrors: elevator back wall (east) and above the bathroom sink. Each one only works while its area is seen.
- Traffic: two lanes (`LANES` in `layout.ts`), x -6.65 going north and x -9.4 going south, with the dashed line between them. Cars park only at the east curb: with both sides the traffic does not fit.
- Floors: wood (apartment), tile (bathroom, via `floorPatches`), concrete (corridor), porcelain (reception).