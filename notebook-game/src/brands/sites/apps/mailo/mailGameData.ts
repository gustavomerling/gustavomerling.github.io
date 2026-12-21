/**
 * Email-game scenarios (work minigame): each email asks for a decision and
 * one reply is the trivially right call, the other is the obvious mistake.
 * No datum-spotting (dates/values) — common sense is the answer key.
 * Mirrors the OS MailGameApp models.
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
    id: 'spam-prize',
    from: 'Prize Desk',
    subject: 'You have WON a prize!',
    body: 'Congratulations! You won a gift card. Reply with your full name, address and bank details within 24 hours to claim it.',
    correct: 'Delete it as spam — real prizes do not ask for bank details.',
    wrong: 'Reply quickly with my details so I do not miss the prize.',
  },
  {
    id: 'urgent-boss',
    from: 'Henrique Salles',
    subject: 'Can you cover the client call?',
    body: 'The client call moved up and I am stuck in traffic. Can you cover the first ten minutes and take notes?',
    correct: 'Of course — I will cover the call and send you the notes right after.',
    wrong: 'Sorry, that sounds like a you problem. Good luck.',
  },
  {
    id: 'suspicious-link',
    from: 'IT Support (unknown sender)',
    subject: 'Your password expires in 1 hour — act now!',
    body: 'Click the link below immediately to keep your account. The link goes to a page that is not our usual login.',
    correct: 'Do not click it — report it to IT through the usual channel instead.',
    wrong: 'Click fast and type my password before the account locks.',
  },
  {
    id: 'angry-client',
    from: 'Client — Vista Hotels',
    subject: 'Our delivery is late again',
    body: 'This is the second late delivery this month. We are losing bookings because of it.',
    correct: 'I am sorry — I will fix it today and confirm the new time by the end of the day.',
    wrong: 'Your team gave us the wrong address, so this one is on you.',
  },
  {
    id: 'meeting-clash',
    from: 'Office Manager',
    subject: 'Friday planning meeting',
    body: 'I scheduled the planning meeting for Friday morning. Let me know if that works for you.',
    correct: 'Friday morning clashes with a client visit — could we move it to the afternoon?',
    wrong: 'Ignore the invite and hope nobody notices I was not there.',
  },
  {
    id: 'attachment-share',
    from: 'Marina',
    subject: 'Quick favour',
    body: 'I sent you the contract draft. Could you check the last page before I send it to the client?',
    correct: 'Thanks — I will check the last page and reply before you send it.',
    wrong: 'Forward it to the whole company so everyone can check it.',
  },
  {
    id: 'handover',
    from: 'Project Lead',
    subject: 'Who covers while I am on leave?',
    body: 'I will be away next week. Please make sure anything urgent is covered while I am out.',
    correct: 'I will leave clear handover notes and cover the urgent items next week.',
    wrong: 'Delete your out-of-office replies and let everything pile up.',
  },
  {
    id: 'confidential',
    from: 'Finance Desk',
    subject: 'Salary spreadsheet — keep inside the team',
    body: 'Attached is the salary review for our team only. Please keep it inside the team.',
    correct: 'Understood — I will keep it inside the team and not forward it.',
    wrong: 'Share it in the general chat so everyone stays informed.',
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
