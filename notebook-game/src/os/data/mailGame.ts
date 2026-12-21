// Email game (work minigame): 3 emails, each asking for a decision. Pick the
// trivially right reply. No datum-spotting — common sense is the answer key.

export interface MailQuestion {
  id: string;
  from: string;
  subject: string;
  time: string;
  body: string;
  options: [string, string];
  answer: 0 | 1;
}

export const MAIL_GAME_ROUND = 3;

interface ScenarioDraft {
  from: string;
  subject: string;
  time: string;
  body: string;
  right: string;
  wrong: string;
}

const SCENARIOS: ScenarioDraft[] = [
  {
    from: 'Prize Desk',
    subject: 'You have WON a gift card!',
    time: '08:14',
    body: 'Congratulations! Reply with your full name, address and bank details within 24 hours to claim your prize.',
    right: 'Delete it as spam — real prizes do not ask for bank details.',
    wrong: 'Reply quickly with my details so I do not miss the prize.',
  },
  {
    from: 'Henrique Salles',
    subject: 'Can you cover the client call?',
    time: '09:02',
    body: 'The client call moved up and I am stuck in traffic. Can you cover the first ten minutes and take notes?',
    right: 'Of course — I will cover the call and send you the notes right after.',
    wrong: 'Sorry, that sounds like a you problem. Good luck.',
  },
  {
    from: 'IT Support (unknown sender)',
    subject: 'Your password expires in 1 hour!',
    time: '09:47',
    body: 'Click the link immediately to keep your account. The link does not go to our usual login page.',
    right: 'Do not click it — report it to IT through the usual channel instead.',
    wrong: 'Click fast and type my password before the account locks.',
  },
  {
    from: 'Client — Vista Hotels',
    subject: 'Our delivery is late again',
    time: '10:21',
    body: 'This is the second late delivery this month. We are losing bookings because of it.',
    right: 'I am sorry — I will fix it today and confirm the new time by the end of the day.',
    wrong: 'Your team gave us the wrong address, so this one is on you.',
  },
  {
    from: 'Office Manager',
    subject: 'Friday planning meeting',
    time: '11:05',
    body: 'I scheduled the planning meeting for Friday morning. Let me know if that works for you.',
    right: 'Friday morning clashes with a client visit — could we move it to the afternoon?',
    wrong: 'Ignore the invite and hope nobody notices I was not there.',
  },
  {
    from: 'Marina',
    subject: 'Quick favour',
    time: '13:32',
    body: 'I sent you the contract draft. Could you check the last page before I send it to the client?',
    right: 'Thanks — I will check the last page and reply before you send it.',
    wrong: 'Forward it to the whole company so everyone can check it.',
  },
  {
    from: 'Project Lead',
    subject: 'Who covers while I am on leave?',
    time: '14:18',
    body: 'I will be away next week. Please make sure anything urgent is covered while I am out.',
    right: 'I will leave clear handover notes and cover the urgent items next week.',
    wrong: 'Delete your out-of-office replies and let everything pile up.',
  },
  {
    from: 'Finance Desk',
    subject: 'Salary spreadsheet — keep inside the team',
    time: '15:40',
    body: 'Attached is the salary review for our team only. Please keep it inside the team.',
    right: 'Understood — I will keep it inside the team and not forward it.',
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

/** Draws a new round: 3 distinct scenarios with the two replies in random order. */
export function makeMailGame(rand: () => number = Math.random): MailQuestion[] {
  // Math.random-driven shuffle keeps the existing signature for callers/tests.
  void rand;
  return shuffled(SCENARIOS)
    .slice(0, MAIL_GAME_ROUND)
    .map((s, i) => {
      const swap = Math.random() < 0.5;
      return {
        id: `mail-${i}`,
        from: s.from,
        subject: s.subject,
        time: s.time,
        body: s.body,
        options: swap ? [s.wrong, s.right] : [s.right, s.wrong],
        answer: (swap ? 1 : 0) as 0 | 1,
      };
    });
}
