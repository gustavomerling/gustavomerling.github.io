// The player's money: pay for the shift, dinner and the night it buys.

export const START_BALANCE = 40;

// The shift pays a fixed part plus each delivered task, by score.
export const BASE_PAY = 60;
export const TASK_PAY = 40;

/** Pay of one delivered task. `score` goes from 0 to 1. */
export function taskPay(score: number) {
  return Math.round(TASK_PAY * Math.max(0, Math.min(1, score)));
}

// A better dinner keeps the player awake longer: extra minutes after midnight.
const MAX_NIGHT_BONUS = 90;
export function nightBonus(dinnerTotal: number) {
  return Math.min(MAX_NIGHT_BONUS, Math.round(dinnerTotal / 5) * 5);
}

export function formatMoney(value: number) {
  return `R$ ${value.toFixed(2)}`;
}
