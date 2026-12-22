/** Props of the work games. With `onDeliver` the round ends in a delivery (score 0 to 1), with no replay. */
export interface WorkGameProps {
  onDeliver?: (score: number) => void;
}
