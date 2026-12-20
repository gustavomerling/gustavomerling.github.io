/**
 * Email-game scenarios (work minigame): each email has two candidate
 * replies; one is right, the other swaps a single datum (date, value,
 * extension…). Mirrors the OS MailGameApp models.
 */

export interface MailGameScenario {
  id: string;
  from: string;
  subject: string;
  body: string;
  correct: string;
  wrong: string;
}

export const MAIL_GAME_SCENARIOS: MailGameScenario[] = [
  {
    id: 'meeting',
    from: 'Henrique Salles',
    subject: 'Meeting moved',
    body: 'The meeting moves from Tuesday at 10:00 to Thursday at 14:00. Bring the signed contract — paper only.',
    correct: 'Thursday at 14:00 works. I will bring the signed paper contract.',
    wrong: 'Tuesday at 10:00 works. I will bring the signed paper contract.',
  },
  {
    id: 'attachment',
    from: 'Finance Desk',
    subject: 'Q3 report attached',
    body: 'The Q3 report is attached as Q3_final.xlsx. Please check tab 4 before the review.',
    correct: 'Received Q3_final.xlsx — checking tab 4 now.',
    wrong: 'Received Q2_final.xlsx — checking tab 4 now.',
  },
  {
    id: 'purchase',
    from: 'Office Manager',
    subject: 'Chairs purchase',
    body: 'Please approve 40 chairs for the annex wing. Budget line is R$ 1,200.',
    correct: 'Approved: 40 chairs within the R$ 1,200 budget line.',
    wrong: 'Approved: 14 chairs within the R$ 1,200 budget line.',
  },
  {
    id: 'invoice',
    from: 'Supplies Co.',
    subject: 'Invoice #4821 due 03/20',
    body: 'Invoice #4821, R$ 850.00, is due on 03/20. Late payment adds a 2% fee.',
    correct: 'Noted: invoice #4821, R$ 850.00, due 03/20.',
    wrong: 'Noted: invoice #4821, R$ 850.00, due 03/12.',
  },
  {
    id: 'extension',
    from: 'IT Support',
    subject: 'Your extension changed',
    body: 'Your phone extension changed to 4512. The old extension 4152 is retired.',
    correct: 'Understood — my extension is now 4512.',
    wrong: 'Understood — my extension is now 4152.',
  },
  {
    id: 'refund',
    from: 'Billing',
    subject: 'Refund processed',
    body: 'A refund of R$ 230.00 was sent back to the card ending 4821. It lands in 3–5 business days.',
    correct: 'Thanks — expecting R$ 230.00 back on the card ending 4821.',
    wrong: 'Thanks — expecting R$ 320.00 back on the card ending 4821.',
  },
  {
    id: 'pickup',
    from: 'Reception',
    subject: 'Package waiting',
    body: 'A parcel for you is at reception until 18:00 today. Bring an ID.',
    correct: 'I will pick it up before 18:00 with ID in hand.',
    wrong: 'I will pick it up before 16:00 with ID in hand.',
  },
  {
    id: 'deadline',
    from: 'Project Lead',
    subject: 'Delivery deadline',
    body: 'Final delivery is due Friday at 12:00 sharp. No extensions this time.',
    correct: 'Confirmed: final delivery Friday at 12:00 sharp.',
    wrong: 'Confirmed: final delivery Thursday at 12:00 sharp.',
  },
];

function shuffled<T>(arr: readonly T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export interface MailGameRound extends MailGameScenario {
  options: { text: string; correct: boolean }[];
}

/** Draws 3 scenarios with shuffled reply order. */
export function drawMailGame(count = 3): MailGameRound[] {
  return shuffled(MAIL_GAME_SCENARIOS)
    .slice(0, count)
    .map((scenario) => ({
      ...scenario,
      options: shuffled([
        { text: scenario.correct, correct: true },
        { text: scenario.wrong, correct: false },
      ]),
    }));
}
