import type { MonopolyId } from '../languages';
import type { CardItem, StatItem } from './siteTypes';

/**
 * Hand-written lore for each monopoly's institutional site: the story the
 * company tells about itself, its doctrine cards, its facts and its FAQ.
 * Product lists are NOT here — monopolySite.ts builds them from
 * SELECTED_BRANDS so they can never drift from the brand system.
 */

export interface MonopolyLore {
  /** Short line under the name, e.g. in the footer. */
  kicker: string;
  heroSubtitle: string;
  /** Label for the computed product-count stat. */
  productStatLabel: string;
  /** Three lore stats; the builder prepends the product count. */
  stats: StatItem[];
  doctrine: {
    heading: string;
    intro: string;
    cards: CardItem[];
  };
  story: {
    title: string;
    paragraphs: string[];
  };
  quote: {
    text: string;
    attribution: string;
  };
  faq: { question: string; answer: string }[];
  cta: { title: string; body: string };
}

export const MONOPOLY_LORE: Record<MonopolyId, MonopolyLore> = {
  tech: {
    kicker: 'Technology group · One account since the first screen',
    heroSubtitle:
      'Legacy makes the screens — and everything that lives on them. The computer, the phone in your pocket and the tools between them all sign in with the same account, because your data should outlive every device you ever kept it on.',
    productStatLabel: 'products, one sign-in',
    stats: [
      { value: '2 screens', label: 'Desk and pocket, in sync' },
      { value: '0', label: 'Extra accounts to remember' },
      { value: '1', label: 'Family behind every product' },
    ],
    doctrine: {
      heading: 'The house doctrine',
      intro: 'Four rules, kept since the first Legacy OS shipped. Everything Legacy makes is measured against them.',
      cards: [
        {
          icon: 'layers',
          title: 'One account, every product',
          body: 'Start something on Legacy OS, finish it on Legacy Mobile. Sign-in, settings and support follow the account — the family never asks who you are twice.',
          badge: 'Legacy',
        },
        {
          icon: 'shield',
          title: 'Your data outlives you',
          body: 'Files, photos and mail live in the account, not in the device. Deleting the app never deletes your copy; deleting the device only frees a screen.',
        },
        {
          icon: 'zap',
          title: 'Quiet by default',
          body: 'No popups competing with your work, no dialogs begging for attention. The important thing is big; everything else waits its turn.',
        },
        {
          icon: 'sparkles',
          title: 'Default, not chosen',
          body: 'Legacy OS ships on the notebook. Legacy Browser is the browser. Legacy products arrive first because they were already there — most days, that is enough.',
        },
      ],
    },
    story: {
      title: 'How the screens learned to share one name',
      paragraphs: [
        'Legacy did not begin as a family of products. It began as one operating system on one notebook, and an observation nobody in the industry wanted to hear: people do not buy computers, phones and mailboxes — they keep a life in them, and carry that life from screen to screen. The company grew by absorbing the tools around that life one by one — the browser that opened it, the mailbox that held it, the calendar that scheduled it — until leaving Legacy meant leaving all of them at once.',
        'That arrangement is not hidden; it is the pitch. Every Legacy product expects the others. Legacy Browser knows your LeMail account, Legacy OS backs up to Legacy Cloud before you ask, and Legacy Maps remembers where every other product last saw you. Choose Legacy once and the choice is made for every screen you will own. "Your data outlives you. Probably" is only the slogan. The keeping is policy.',
      ],
    },
    quote: {
      text: 'I stopped choosing software years ago. Legacy had already chosen, and honestly it chooses fine.',
      attribution: 'A customer since the first account — which is to say, since account one',
    },
    faq: [
      {
        question: 'Is Legacy one product, or many?',
        answer:
          'Many products, one account. The operating systems, browser, mail, maps, calendar, cloud and the small tools between them are separate programs with a single sign-in — which is precisely why driving away from the family is a bigger decision than it looks.',
      },
      {
        question: 'What happens to my files if I stop using a device?',
        answer:
          'Nothing. Your files live in the account, not on the hardware. Legacy Cloud keeps its copy no matter what happens to the notebook or the phone, and the next Legacy screen you sign into already has everything.',
      },
      {
        question: 'Can I use another company’s browser or mail?',
        answer:
          'Of course. Legacy OS will not stop you. It will simply ask, once, politely, whether you are sure — and remember your answer the way Legacy remembers everything else.',
      },
    ],
    cta: {
      title: 'Meet the whole family',
      body: 'Fourteen doors, one key. Pick any product below; the account you already have is already inside.',
    },
  },

  social: {
    kicker: 'Social group · Seen by everyone, kept by Glasshouse',
    heroSubtitle:
      'Glasshouse builds the rooms where modern life is lived in public: messages, photos, profiles and the quiet professional lives behind them. Everything here is visible by design. The glass is the product.',
    productStatLabel: 'services under glass',
    stats: [
      { value: '100%', label: 'Public by default' },
      { value: '0', label: 'Private rooms guaranteed' },
      { value: '1', label: 'Audience for every post' },
    ],
    doctrine: {
      heading: 'The house rules of the glass',
      intro: 'Glasshouse has never sold privacy. It sells an audience — and it is honest about that in a way its competitors are not.',
      cards: [
        {
          icon: 'eye',
          title: 'Visibility is the feature',
          body: 'Posts, photos and presence are public until you argue otherwise. A profile nobody can see describes nobody, and Glasshouse is in the describing business.',
          badge: 'Default on',
        },
        {
          icon: 'users',
          title: 'Everyone you know, one tap away',
          body: 'Friends holds the graph of your friendships so the other services do not have to guess. Your people are already here. They usually arrive before you do.',
        },
        {
          icon: 'lock',
          title: 'Private means pending',
          body: 'Locked conversations stay between you, the other person, and our safety systems — escrowed, searchable by warrant, and kept exactly as long as safety requires.',
        },
        {
          icon: 'sparkles',
          title: 'A face for every room',
          body: 'Exposure for the photographs, Posts for the half-second thoughts, Careers for the serious face. Same person, better lighting in each room.',
        },
      ],
    },
    story: {
      title: 'Built from glass, on purpose',
      paragraphs: [
        'Glasshouse began with a photograph-sharing app and a marketing idea its rivals called reckless: promise nothing private. Every post would be public, every wall transparent, every life lived at the front of the house. Users came anyway — people have always preferred an audience to a locked room — and the company grew window by window into the group it is today.',
        'Each service is another room in the same house. Chat carries the conversations through the glass; Exposure shows the pictures; Friends keeps everyone you know in one long corridor; Posts lets the whole house hear a thought before it is finished; Careers displays the career; Singles handles the romance. Nobody can see out, as the slogan says. But take a moment in any room, and everyone inside can see in.',
      ],
    },
    quote: {
      text: 'Here, privacy is a setting. Visibility is the default — and the default is what everyone keeps.',
      attribution: 'Glasshouse, in every introductory tour, verbatim',
    },
    faq: [
      {
        question: 'Is anything on Glasshouse actually private?',
        answer:
          'Locked messages are private between the participants and our safety systems. Everything else is public by design. We have never hidden this: read the room and you will see the glass.',
      },
      {
        question: 'Can I delete my account?',
        answer:
          'You can request deletion at any time. Copies needed for safety, legal and statistical purposes are retained in closed storage — inside the house, out of sight, exactly where the slogan says they are.',
      },
      {
        question: 'Why so many profiles if I already have one?',
        answer:
          'Because a person is several rooms, not one. The résumé, the photograph, the three-word post and the love life were never the same audience — Glasshouse simply built each of them a window.',
      },
    ],
    cta: {
      title: 'Step inside',
      body: 'The house is already lit. Choose a room below — the others can see you arrive, and honestly, that is the point.',
    },
  },

  transport: {
    kicker: 'Transport & delivery group · The night shift',
    heroSubtitle:
      'Last Mile moves people and dinners through the hours nobody else wants to work. Rides, fares and food arrive while the city sleeps — usually.',
    productStatLabel: 'services on shift',
    stats: [
      { value: '24/7', label: 'Rides at 3 a.m. count too' },
      { value: '1', label: 'Final destination, recorded' },
      { value: '0', label: 'Reasons given for cold food' },
    ],
    doctrine: {
      heading: 'Working the night shift',
      intro: 'Daytime transport is a commodity. Last Mile built its name on the hours between midnight and dawn — and never quite clocked out.',
      cards: [
        {
          icon: 'moon',
          title: 'The night is the product',
          body: 'Every service in the group runs its best hours after dark: fares metered while the city sleeps, kitchens firing at 2 a.m., drivers who know the empty streets by heart.',
          badge: 'Open all night',
        },
        {
          icon: 'zap',
          title: 'Fast until the address is wrong',
          body: 'Upfront estimates, live tracking, headlights already turning the corner. Speed is promised; precision is the customer’s contribution.',
        },
        {
          icon: 'shield',
          title: 'Every trip is on the record',
          body: 'Routes, receipts and final destinations are kept exactly as they happened. If a journey matters later — and journeys have a way of mattering — the record is already filed.',
        },
        {
          icon: 'check',
          title: 'From curb to door, tracked',
          body: 'Rides end where they end and dinners arrive as dinners do. The tracking never blinks, so neither, in the end, do we.',
        },
      ],
    },
    story: {
      title: 'The company that works while the city sleeps',
      paragraphs: [
        'Last Mile began as a night-taxi cooperative: a handful of drivers, one dispatch radio, and the airport runs nobody else would take. The name was a joke at first. Then came the second car, the third, the food couriers who borrowed the same radio — and the joke became the largest night operation in the city, because the night, it turned out, had been underserved all along.',
        'Today the group moves more people after midnight than most fleets move all day. Last Ride takes them where they are going, Last Cab prices the trip before it starts, and Takeout brings dinner to whoever is still awake to eat it. The headlights are still on. Delivering while you sleep — or do not.',
      ],
    },
    quote: {
      text: 'Ordered at midnight, delivered eventually. The grave part is branding.',
      attribution: 'A late-night customer, reviewing with feeling',
    },
    faq: [
      {
        question: 'Why is my food cold?',
        answer:
          'Takeout couriers ride with the order from the moment the kitchen seals it; traffic, distance and the city’s own pace do the rest. Cold is a journey, and every journey on the shift is tracked to the minute.',
      },
      {
        question: 'Why did my trip end at the departure terminal?',
        answer:
          'Because that is where the trip ended. Last Ride records origin, route and final destination for every ride — receipts included — so the answer is always in your history, even when the answer is the airport.',
      },
      {
        question: 'Who is actually driving?',
        answer:
          'Vetted contractors of the shift, metered and tracked from pickup to drop-off. Last Cab prices the ride up front, and the meter — crossed out at zero in our logo — is a promise, not a suggestion.',
      },
    ],
    cta: {
      title: 'Clock in',
      body: 'The shift is already moving. Choose a service below — it will be there before the streetlights warm up.',
    },
  },

  finance: {
    kicker: 'Financial group · Brass, navy and the ledger',
    heroSubtitle:
      'Estate is the bank and the rails it runs on. Estate Bank holds the money and Debit moves it; between the two, every transaction is weighed, stamped and kept.',
    productStatLabel: 'services, one ledger',
    stats: [
      { value: '1 ledger', label: 'Every movement written down' },
      { value: '0', label: 'Transfers that leave quietly' },
      { value: '2×', label: 'Stamped before it swipes' },
    ],
    doctrine: {
      heading: 'Kept, not lost',
      intro: 'Other banks talk about growth. Estate talks about custody. The difference is the whole company.',
      cards: [
        {
          icon: 'landmark',
          title: 'The ledger never forgets',
          body: 'Every deposit, debit and swipe is written down with a name attached. Statements do not summarize your money; they testify about it.',
          badge: 'Since the vault',
        },
        {
          icon: 'lock',
          title: 'Money in. Money stays in.',
          body: 'Deposits enter under brass plate and navy seal and are protected accordingly. Withdrawals are processed carefully, in the order the ledger prefers.',
        },
        {
          icon: 'eye',
          title: 'Every expense has an author',
          body: 'A statement that only shows amounts is half a story. Estate Bank shows who sent, who received and when — because money that moved is money that meant something.',
        },
        {
          icon: 'check',
          title: 'Stamped twice, swiped once',
          body: 'Debit authorizes, Estate Bank settles, and the two stamps agree before the card leaves the reader. Declined is a word we use rarely and precisely.',
        },
      ],
    },
    story: {
      title: 'A bank built like a vault, run like a ledger',
      paragraphs: [
        'Estate began as a place to keep what people leave behind: a vault for wills and inheritances, with a bank attached for decoration that slowly became the business. The brass plate and the double frame were never just a logo — they were the operating principle, and they still are. Money rests inside the frame. What leaves, leaves in writing.',
        'Debit grew out of the same building: the card network that moves Estate money between Estate Bank accounts and every counter that accepts the swipe. Inside the group, a payment is a short walk down a corridor — instant, named, and remembered on both ends. Money in. Money stays in. The rest is bookkeeping, and bookkeeping is forever.',
      ],
    },
    quote: {
      text: 'We do not lose money. We keep it. That is the entire service.',
      attribution: 'Estate, annual statement, page one',
    },
    faq: [
      {
        question: 'Can I withdraw my money?',
        answer:
          'Yes — withdrawals are processed in ledger order and confirmed in writing. “Money stays in” describes how carefully deposits are kept, not a refusal; the statement will always show exactly what left and where it went.',
      },
      {
        question: 'Why does my statement show the sender’s name?',
        answer:
          'Because a transfer without a name is a rumor. Estate Bank records the author of every movement so the ledger can be read later by the only people who matter: you, and anyone entitled to ask.',
      },
      {
        question: 'Where is my card accepted?',
        answer:
          'Everywhere Debit is accepted — which, inside the group’s rails, is everywhere money already goes. One swipe authorizes, Estate Bank settles, and both sides of the corridor keep their copy.',
      },
    ],
    cta: {
      title: 'Open the vault',
      body: 'Two services, one ledger, no quiet exits. Pick a door below; both lead to the same well-kept room.',
    },
  },

  media: {
    kicker: 'Media group · Newsprint, ink and one warm stamp',
    heroSubtitle:
      'Daily Leak publishes the news, hosts the arguments about it, and keeps the public record it all reports on. If it happened, it is probably already printed — twice.',
    productStatLabel: 'titles on the record',
    stats: [
      { value: '24/7', label: 'Leaking around the clock' },
      { value: '1', label: 'Front page, every morning' },
      { value: '0', label: 'Stories buried twice' },
    ],
    doctrine: {
      heading: 'Printed, therefore true-ish',
      intro: 'Daily Leak deals in the raw material of record: headlines, arguments and official paper. Ink first; verdicts later.',
      cards: [
        {
          icon: 'newspaper',
          title: 'Publish first, verify in print',
          body: 'Headlines leads with what is known at deadline and corrects in tomorrow’s edition, in the same size type. Speed is a policy; the correction is a tradition.',
          badge: 'Daily',
        },
        {
          icon: 'users',
          title: 'The square belongs to readers',
          body: 'Forum is the letters page that ate the newspaper: open topics, anonymous corners, and arguments that run long past the closing of the presses.',
        },
        {
          icon: 'shield',
          title: 'Records stay public',
          body: 'Report keeps the official paper — reports, registries, stamps — filed where anyone entitled can find it. A record that disappears was never a record.',
        },
        {
          icon: 'eye',
          title: 'If it bleeds, it leads',
          body: 'Morbid, yes. Honest, also yes. Headlines’ front page has carried the city’s worst mornings for decades, because those are the ones somebody must write down.',
        },
      ],
    },
    story: {
      title: 'Truth is dead. We buried it — professionally.',
      paragraphs: [
        'Daily Leak began with the two sections a city actually reads: the obituaries and the police blotter, printed side by side in ink that never quite dried. The paper grew the way papers do — a front page (Headlines), a letters column that outgrew the page (Forum), and finally the records desk, digitized into Report, where the blotter became a filing system.',
        'The group’s position is simple and printed on the masthead: we do not decide what is true. We decide what is written down, loudly, before breakfast, in copies that cannot be quietly edited afterwards. Truth is dead, the slogan says. We buried it — professionally, with witnesses, and kept the certificate.',
      ],
    },
    quote: {
      text: 'Yesterday’s front page is today’s evidence. Print is patient.',
      attribution: 'The Daily Leak newsroom, on deadline',
    },
    faq: [
      {
        question: 'How do I send a tip?',
        answer:
          'Through Forum, where topics open anonymously and run until the city stops arguing. Headlines’ desk reads the square every morning; the same tip, printed twice, is just called reporting.',
      },
      {
        question: 'Do you correct errors?',
        answer:
          'In the next edition, at the same type size, above the fold when the error was. Print cannot be silently rewritten — which is, in the end, the entire point of print.',
      },
      {
        question: 'Why is a police-report service part of a media group?',
        answer:
          'Because a public record belongs in public. Report files the official paper the way Headlines files the news: stamped, dated, and kept where witnesses can find it years later.',
      },
    ],
    cta: {
      title: 'Read all about it',
      body: 'One front page, one square, one archive. Choose a title below — everything in the group is already on the record.',
    },
  },
};
