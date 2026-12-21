/**
 * Headlines (Daily Leak) news portal content: today's edition, sections and
 * articles. The edition date (03/14) is also the Forum press code hint.
 */

export type BeaconSection = 'City' | 'Crime' | 'Obituaries' | 'Business';

export const BEACON_SECTIONS: BeaconSection[] = ['City', 'Crime', 'Obituaries', 'Business'];

/** Masthead date of today's edition. */
export const BEACON_EDITION = '03/14';

export interface BeaconArticle {
  id: string;
  section: BeaconSection;
  title: string;
  dek: string;
  byline: string;
  time: string;
  body: string[];
}

export const BEACON_ARTICLES: BeaconArticle[] = [
  {
    id: 'a-inquiry',
    section: 'City',
    title: 'City opens inquiry into missing records',
    dek: 'The records desk has not answered a request since February. The city wants to know why.',
    byline: 'Helena Prado',
    time: '07:10',
    body: [
      'The city opened a formal inquiry this morning into the records desk after three requests for occurrence files went unanswered for more than a month. The order names the Public Records Office and asks for every request log since February.',
      'A clerk who spoke on condition of anonymity said files were “moved, not lost” — taken from the public shelves and kept at a private office for review. The city says the difference matters: a record that is moved without notice is a record nobody can find.',
      'The records desk has until Friday to deliver the log. A spokesperson said the office will cooperate “in print, and in full.”',
    ],
  },
  {
    id: 'a-palm',
    section: 'Crime',
    title: 'Car seen on Palm Street the night a resident vanished',
    dek: 'Two neighbours heard a car at 23:40. One of them wrote down part of the plate.',
    byline: 'Rui Tavares',
    time: '08:05',
    body: [
      'A resident of Palm Street did not return home after 22:00 on 03/14. Neighbours told the Headlines that a car stopped in front of number 120 at 23:40 with its lights off and left again after two minutes.',
      'One neighbour wrote down part of the plate and handed the note to the responding officer. The report was filed as a noise complaint; the missing person record, BO-2026-0412, is listed as under review.',
      'Police asked anyone with photos or ride receipts from that night to bring them to Precinct 4 — and to keep a copy.',
    ],
  },
  {
    id: 'a-blotter',
    section: 'Crime',
    title: 'Police blotter, week of 03/09',
    dek: 'Missing person, an office theft and a disputed transfer that is waiting on the bank.',
    byline: 'Blotter desk',
    time: '06:00',
    body: [
      'BO-2026-0412 — Missing person, Palm Street, 120. Under review. A vehicle seen at 23:40 on 03/14; plate note attached to the file.',
      'BO-2026-0407 — Theft, Central Office, 5th floor. Filed. Laptop and paper files taken after hours; no forced entry.',
      'BO-2026-0398 — Fraud, Estate branch, main hall. Awaiting records. An instant transfer of R$ 15,400.00 is disputed and the statement has been requested.',
    ],
  },
  {
    id: 'a-bus',
    section: 'City',
    title: 'Bus line 42 ends night runs',
    dek: 'The last bus now leaves the terminal at 22:40.',
    byline: 'Marta Lins',
    time: '09:20',
    body: [
      'Line 42 stopped running after 23h this week. The transit office says ridership after dark no longer pays for the shift.',
      'Workers leaving the central office after 23h now walk or call a ride. The office said a night route “may return next quarter” — without a date.',
    ],
  },
  {
    id: 'a-obituaries',
    section: 'Obituaries',
    title: 'Obituaries, 03/14',
    dek: 'Notices and funeral times for the edition of 03/14.',
    byline: 'Obituaries desk',
    time: '05:30',
    body: [
      'Odete Braga, 78, retired seamstress. Kept the recipe box every neighbour borrowed from. Service at 15:00 at the square chapel.',
      'Joaquim Reis, 64, night watchman at the old print works. His gate logs are requested by the harbour office. Burial at 10:00.',
      'Notices are received by the obituaries desk until 20:00 for the next edition.',
    ],
  },
  {
    id: 'a-vault',
    section: 'Business',
    title: 'Estate reports flat quarter, raises custody fees',
    dek: 'Estate Bank sends the statements, Debit authorizes the swipes, and the ledger keeps both.',
    byline: 'Financial desk',
    time: '10:00',
    body: [
      'Estate reported a flat quarter for its Estate Bank and Debit operations. Deposits rose slightly; withdrawals, the group says, “are processed in ledger order.”',
      'The group raised monthly custody fees on savings accounts above R$ 10,000.00 and said the ledger “does not summarize money; it testifies about it.”',
      'Every statement lists who sent and who received each amount — a policy the group has asked customers to read closely.',
    ],
  },
];
