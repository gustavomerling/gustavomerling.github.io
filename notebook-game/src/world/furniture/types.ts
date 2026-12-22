// Footprint of the furniture in the world: width in x, depth in z (center is in the group).
export interface FootProps {
  w: number;
  d: number;
  // Variation of the piece: color, print or number (doorPlate).
  seed?: number;
}
