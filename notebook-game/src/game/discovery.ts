// Discovery chain: where each piece of information is revealed.

export type SourceType =
  | 'letter'      // Letter from the box (physical)
  | 'email'       // Email on the notebook
  | 'message'     // Text message / WhatsApp
  | 'forum'       // Online forum post
  | 'site'        // Website / news
  | 'file'        // File on the notebook (txt, pdf, spreadsheet)
  | 'note'        // Saved note (notepad)
  | 'terminal'    // Terminal log / history
  | 'photo'       // Photo (gallery / file)
  | 'maps'        // Google Maps (location history)
  | 'calendar'    // Google Calendar (events/meetings)
  | 'browser'     // Browser history
  | 'cloud'       // Drive / Dropbox (file in the cloud)
  | 'social'      // Social network (post, comment)
  | 'bank'        // Bank statement / banking app
  | 'uber'        // Ride history (Uber/99)
  | 'boApp';      // Police report app (resolution)

export type AccessLevel =
  | 'public'      // Visible immediately (letter)
  | 'unlocked'    // Need to unlock the notebook (password)
  | 'search'      // Need to search / investigate
  | 'hidden'      // Need to find password / hidden file
  | 'final';      // Final resolution (police report app)

// Kind of key that unlocks a discovery
export type LockKind = 'password' | 'date' | 'coords' | 'clue';

export interface DiscoveryNode {
  // Unique id of this discovery
  id: string;
  
  // Short title (e.g. "Letter from the box", "Email from Rafael")
  title: string;
  
  // Source type (email, message, file, etc.)
  source: SourceType;
  
  // Required access level
  access: AccessLevel;
  
  // Name of the app/site/place where it is found (e.g. "Gmail", "WhatsApp", "Files", "ForumBR")
  location: string;
  
  // Information revealed at this point
  reveals: string[];
  
  // Id of the discovery that delivers the key to unlock this one
  lockedBy?: string;
  
  // Key type (password, date, coordinate, clue)
  lockKind?: LockKind;
  
  // Key label on the connection (e.g. "File password: 4821", "Photo date: March 14")
  lockLabel?: string;
  
  // Ids of discoveries that depend on this one (optional)
  unlocks?: string[];
  
  // Ids of discoveries needed to fill this one (used in the police report)
  dependsOn?: string[];
  
  // Full text / content of the discovery
  content: string;
}

export interface DiscoveryChain {
  // All discoveries, in approximate order
  nodes: DiscoveryNode[];
  
  // Id of the final node (police report app with the resolution)
  finalNodeId: string;
}

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function underline(text: string): string {
  return `__${text}__`;
}

function possessive(gender: 'male' | 'female'): string {
  return gender === 'male' ? 'my' : 'my';
}

/**
 * Generates the discovery chain from the generated story.
 * Each story has different apps, sites and messages depending on context.
 */
export function generateDiscoveryChain(story: import('./story').StoryData): DiscoveryChain {
  const nodes: DiscoveryNode[] = [];
  const { sender, relationship, place, passwordHint, password, difficulty, villainGender, whatHappenedFirst } = story;
  const firstName = sender.split(' ')[0];
  const poss = possessive(villainGender);
  
  // Letter text variations
  const letterVariations = [
    [
      'If this box reached you, it is because I could not come back.',
      'Only you can open what is inside. Do not tell anyone.',
      passwordHint,
    ],
    [
      'If you are reading this, something went wrong.',
      'The notebook has everything. Only you can access it.',
      passwordHint,
    ],
    [
      'I need you to keep this. If I disappear, look for the answers here.',
      'Do not let anyone know you have this notebook.',
      passwordHint,
    ],
    [
      'If this box arrived, it is because I could not come back in time.',
      'Inside is everything you need to know. The password is ours.',
      passwordHint,
    ],
  ];
  
  const letterLines = pick(letterVariations);
  const lockedApp = difficulty !== 'easy' ? pick(LOCKED_APPS) : null;
  
  // 1. LETTER FROM THE BOX (always present, public)
  nodes.push({
    id: 'letter',
    title: 'Letter from the box',
    source: 'letter',
    access: 'public',
    location: 'Cardboard box (physical)',
    reveals: [
      `Sender: ${sender}`,
      `Notebook password: ${password}`,
      `Memory place: ${place}`,
    ],
    content: [
      ...letterLines.map(line => line.replace(passwordHint, underline(passwordHint))),
      '',
      `— ${sender}`,
    ].join('\n'),
  });
  
  // 2. OLD PHOTO (reveals the relationship) — always present
  const relationshipSource = pick(['photo', 'note', 'file']);
  
  if (relationshipSource === 'photo') {
    nodes.push({
      id: 'relationship',
      title: 'Old photo',
      source: 'photo',
      access: 'public',
      location: 'Inside the box (printed photo)',
      reveals: [
        `Relationship: ${relationship}`,
      ],
      content: [
        `Printed photo found with the letter`,
        '',
        `${place}, ${story.date}`,
        '',
        `On the back, handwritten:`,
        `"${underline(firstName)}, ${underline(relationship)}, always present."`,
        '',
        `[Last shared memory]`,
      ].join('\n'),
    });
  } else if (relationshipSource === 'note') {
    nodes.push({
      id: 'relationship',
      title: 'Additional note',
      source: 'note',
      access: 'public',
      location: 'Inside the box (with the letter)',
      reveals: [
        `Relationship: ${relationship}`,
      ],
      content: [
        `Handwritten note (found with the letter):`,
        '',
        `"Remember ${place}? You were ${underline(`my ${relationship}`)}.`,
        `I could always count on you."`,
        '',
        `— ${firstName}`,
      ].join('\n'),
    });
  } else {
    nodes.push({
      id: 'relationship',
      title: 'Phone contact',
      source: 'message',
      access: 'unlocked',
      location: 'WhatsApp (contact list)',
      reveals: [
        `Relationship: ${relationship}`,
      ],
      content: [
        `Contact saved on WhatsApp:`,
        '',
        `${underline(firstName)} (${underline(relationship)})`,
        `Last message: 3 weeks ago`,
        '',
        `"I'll reach out if needed."`,
      ].join('\n'),
    });
  }
  
  // ===== EASY MODE: 2 discoveries with variation =====
  if (difficulty === 'easy') {
    const easyVariant = Math.random() < 0.5 ? 'email' : 'note';
    
    if (easyVariant === 'email') {
      const emailVariations = [
        {
          subject: 'If something happens to me',
          body: [
            'I kept everything here. If you are reading this, it is because I did not come back.',
            `${underline(story.villain)} is behind this. I ${whatHappenedFirst}.`,
            '',
            'Do not trust anyone.',
          ],
        },
        {
          subject: 'Read this if I disappear',
          body: [
            'If you received the box, you already know something happened.',
            `It was ${underline(story.villain)}. Because of that, I ${whatHappenedFirst}.`,
            '',
            'Do not let this go.',
          ],
        },
        {
          subject: 'The truth',
          body: [
            'I do not know how much time I have. I need you to know:',
            `${underline(story.villain)} is responsible. I ${whatHappenedFirst} because of that.`,
            '',
            'You are the only person I trust.',
          ],
        },
      ];
      
      const emailContent = pick(emailVariations);
      
      nodes.push({
        id: 'email-initial',
        title: `Email from ${firstName}`,
        source: 'email',
        access: 'unlocked',
        location: 'Gmail (inherited profile)',
        reveals: [
          `${firstName} ${story.whatHappened}`,
          `Culprit: ${story.villain}`,
        ],
        content: [
          `De: ${sender}`,
          `To: You`,
          `Assunto: ${emailContent.subject}`,
          '',
          ...emailContent.body,
        ].join('\n'),
      });
    } else {
      // Variation: Note in Notepad
      const noteVariations = [
        [
          `${place}, ${story.date}`,
          '',
          `I do not know if I will get out of this.`,
          `${underline(story.villain)} found out. Now I ${whatHappenedFirst}.`,
          '',
          `If someone finds this, know: it was ${story.villainGender === 'male' ? 'him' : 'her'}.`,
        ],
        [
          'URGENT',
          '',
          `${underline(story.villain)} is threatening me. I have no choice.`,
          `I will have to do something drastic.`,
          '',
          `I left everything recorded here.`,
        ],
        [
          `Note — ${place}`,
          '',
          `Decision made. I will do whatever it takes.`,
          `All because of ${underline(story.villain)}.`,
          '',
          `May someone find this someday.`,
        ],
      ];
      
      const noteContent = pick(noteVariations);
      
      nodes.push({
        id: 'note-initial',
        title: 'Personal note',
        source: 'note',
        access: 'unlocked',
        location: 'Notepad',
        reveals: [
          `${firstName} ${story.whatHappened}`,
          `Culprit: ${story.villain}`,
        ],
        content: noteContent.join('\n'),
      });
    }
  }
  
  // ===== NORMAL MODE: adds reasons and profession with variation =====
  if (difficulty === 'normal' || difficulty === 'hard' || difficulty === 'master') {
    const normalVariant = Math.random() < 0.5 ? 'email+note' : 'message+file';
    
    // Organic text for the reasons
    const reasonsText = story.reasons!.length === 2
      ? `${story.reasons![0]} e ${story.reasons![1]}`
      : story.reasons!.length === 3
      ? `${story.reasons![0]}, ${story.reasons![1]} e ${story.reasons![2]}`
      : story.reasons!.map((r, i) => i === 0 ? r : i === story.reasons!.length - 1 ? `e ${r}` : r).join(', ');
    
    if (normalVariant === 'email+note') {
      // E-mail inicial
      const emailVariations = [
        {
          subject: 'If something happens to me',
          body: [
            'I kept everything here. If you are reading this, it is because I did not come back.',
            `${underline(story.villain)}, ${poss} ${underline(story.villainProfession)}, is involved in this.`,
            `I had to make a drastic decision.`,
            '',
            'Look in the old notes.',
          ],
        },
        {
          subject: 'I need to tell the truth',
          body: [
            'If this message reached you, you already know it did not work out.',
            `${underline(story.villain)} (${poss} ${underline(story.villainProfession)}) planned everything.`,
            `I had to do something I never imagined.`,
            '',
            'The notes explain better.',
          ],
        },
        {
          subject: 'The person behind this',
          body: [
            'You need to know who did this.',
            `It was ${underline(story.villain)}, who was ${poss} ${underline(story.villainProfession)}.`,
            `I ended up having to make a hard decision.`,
            '',
            'The details are in my notes.',
          ],
        },
      ];
      
      const emailContent = pick(emailVariations);
      
      nodes.push({
        id: 'email-initial',
        title: `Email from ${firstName}`,
        source: 'email',
        access: 'unlocked',
        location: 'Gmail (inherited profile)',
        reveals: [
          `${firstName} ${story.whatHappened}`,
          `Suspect: ${story.villain} (${story.villainProfession})`,
        ],
        content: [
          `De: ${sender}`,
          `To: You`,
          `Assunto: ${emailContent.subject}`,
          '',
          ...emailContent.body,
        ].join('\n'),
      });
      
      // Notes revealing the motives
      const noteVariations = [
                  [
          `Notes — ${place}`,
          '',
          `Why this happened:`,
          `Everything revolved around ${underline(reasonsText)}.`,
          '',
          'I cannot tell anyone.',
        ],
                  [
          `${place} — Memories`,
          '',
          `I never thought it would come to this.`,
          `It was because of ${underline(reasonsText)}.`,
          '',
          'I hope someone understands someday.',
        ],
                  [
          `Personal notes`,
          '',
          `Reasons why everything fell apart:`,
          `${underline(reasonsText.charAt(0).toUpperCase() + reasonsText.slice(1))}.`,
          '',
          'It is all here, but I cannot talk.',
        ],
      ];
      
      const noteContent = pick(noteVariations);
      
      nodes.push({
        id: 'notes-reasons',
        title: 'Personal notes',
        source: 'note',
        access: 'search',
        location: 'Notepad',
        reveals: story.reasons!.map(r => `Reason: ${r}`),
        content: noteContent.join('\n'),
      });
    } else {
      // Variation: Message + File
      
      // Mensagem revelando suspeito
      const messageVariations = [
                  [
          `${firstName}`,
          `${story.when || pick(['2 days ago', '5 days ago', 'last week'])}, 23:14`,
          '',
          `I cannot take it anymore. ${underline(story.villain)} (${poss} ${underline(story.villainProfession)}) is behind this.`,
          `I will have to do something drastic.`,
          '',
          'See the file I left.',
        ],
                  [
          `${firstName}`,
          `${story.when || pick(['2 days ago', '5 days ago', 'last week'])}, 22:47`,
          '',
          `I found out who it is: ${underline(story.villain)}.`,
          `It was ${poss} ${underline(story.villainProfession)}. I made a hard decision.`,
          '',
          'There is a document with everything.',
        ],
      ];
      
      const messageContent = pick(messageVariations);
      
      nodes.push({
        id: 'message-suspect',
        title: `Message from ${firstName}`,
        source: 'message',
        access: 'unlocked',
        location: 'WhatsApp',
        reveals: [
          `${firstName} ${story.whatHappened}`,
          `Suspect: ${story.villain} (${story.villainProfession})`,
        ],
        content: messageContent.join('\n'),
      });
      
      // File revealing motives
      const fileVariations = [
                  [
          `Document: reasons.txt`,
          '',
          `Why I got here:`,
          '',
          `It all started with ${underline(reasonsText)}. There was no other way.`,
          '',
          `${place} was the only safe place. But not anymore.`,
        ],
                  [
          `File: truth.txt`,
          '',
          `The truth no one can know:`,
          '',
          `It was ${underline(reasonsText)}. Those were the reasons.`,
          '',
          'I hope someone finds this.',
        ],
      ];
      
      const fileContent = pick(fileVariations);
      
      nodes.push({
        id: 'file-reasons',
        title: 'Text file',
        source: 'file',
        access: 'search',
        location: 'Files / Documents',
        reveals: story.reasons!.map(r => `Reason: ${r}`),
        content: fileContent.join('\n'),
      });
    }
  }
  
  // ===== HARD MODE: date, place, method and accomplice with variation =====
  if (difficulty === 'hard' || difficulty === 'master') {
    const hardVariant = Math.floor(Math.random() * 3); // 3 variations
    
    // Variation 1: Maps + Spreadsheet + Browser
    if (hardVariant === 0) {
      // Google Maps Timeline
      nodes.push({
        id: 'maps-when-where',
        title: 'Location history',
        source: 'maps',
        access: 'search',
        location: 'Google Maps (Timeline)',
        reveals: [
          `Data: ${story.when}`,
          `Local: ${story.where}`,
        ],
        content: [
          `Google Maps — Your Timeline`,
          '',
          `${underline(story.when!)}`,
          `23:14 — 23:47`,
          '',
          `${underline(story.where!)}`,
          `Stayed 33 minutes`,
          '',
          `[Last location recorded on this device]`,
        ].join('\n'),
      });
      
      // Hidden spreadsheet
      nodes.push({
        id: 'sheet-method',
        title: 'Hidden spreadsheet',
        source: 'file',
        access: 'hidden',
        location: 'Files / Documents / .backup',
        reveals: [
          `Method: ${story.method}`,
        ],
        content: [
          `Spreadsheet: Backup_2019.xlsx`,
          '',
          `SUSPICIOUS TRANSFERS`,
          '',
          `${story.villain} gained access ${underline(story.method!)}.`,
          '',
          `The dates match the bank records.`,
        ].join('\n'),
      });
      
      // Browser history
      nodes.push({
        id: 'browser-accomplice',
        title: 'Browser history',
        source: 'browser',
        access: 'search',
        location: 'Chrome (history)',
        reveals: [
          `Accomplice: ${story.accomplice!.name} (${story.accomplice!.profession})`,
        ],
        content: [
          `Browsing history — ${story.when}`,
          '',
          `22:45  ${underline(`linkedin.com/in/${story.accomplice!.name.toLowerCase().replace(' ', '-')}`)}`,
          `22:47  google.com/search?q=${story.accomplice!.profession.replace(' ', '+')}+reliable`,
          `22:51  ${underline(story.accomplice!.name)} — professional contact`,
          '',
          `[14 pages visited]`,
        ].join('\n'),
      });
    }
    // Variation 2: Calendar + File + Message
    else if (hardVariant === 1) {
      // Google Calendar
      nodes.push({
        id: 'calendar-when-where',
        title: 'Calendar event',
        source: 'calendar',
        access: 'search',
        location: 'Google Calendar',
        reveals: [
          `Data: ${story.when}`,
          `Local: ${story.where}`,
        ],
        content: [
          `Google Calendar`,
          '',
          `${underline(story.when!)}`,
          `21:00 — 22:00`,
          '',
          `Important meeting`,
          `${underline(story.where!)}`,
          '',
          `Description: "Confidential matter. Do not comment."`,
        ].join('\n'),
      });
      
      // File with method
      nodes.push({
        id: 'file-method',
        title: 'Hidden document',
        source: 'file',
        access: 'hidden',
        location: 'Files / Desktop / .config',
        reveals: [
          `Method: ${story.method}`,
        ],
        content: [
          `File: method.txt`,
          '',
          `How ${story.villain} managed it:`,
          `${underline(story.method!.charAt(0).toUpperCase() + story.method!.slice(1))}.`,
          '',
          `Found out too late.`,
        ].join('\n'),
      });
      
      // Message revealing accomplice
      nodes.push({
        id: 'message-accomplice',
        title: `Message from ${firstName}`,
        source: 'message',
        access: 'search',
        location: 'WhatsApp',
        reveals: [
          `Accomplice: ${story.accomplice!.name} (${story.accomplice!.profession})`,
        ],
        content: [
          `${firstName}`,
          `${story.when}, 23:52`,
          '',
          `Found out who helped: ${underline(story.accomplice!.name)}.`,
          `${underline(story.accomplice!.profession)} trusted by ${story.villain}.`,
          '',
          'I cannot stay here anymore.',
        ].join('\n'),
      });
    }
    // Variation 3: Photo + Terminal + Social Network
    else {
      // Photo with metadata (coordinates instead of readable place)
      nodes.push({
        id: 'photo-when-where',
        title: 'Photo with metadata',
        source: 'photo',
        access: 'search',
        location: 'Photo gallery',
        reveals: [
          `Data: ${story.when}`,
          `Coordenadas: ${story.whereCoords?.lat}, ${story.whereCoords?.lng}`,
        ],
        content: [
          `IMG_${Math.floor(Math.random() * 9000) + 1000}.jpg`,
          '',
          `Metadata:`,
          `Date: ${underline(story.when!)}`,
          `Time: 23:14`,
          `GPS coordinates: ${underline(`${story.whereCoords!.lat}, ${story.whereCoords!.lng}`)}`,
          '',
          `[Use Maps with the photo date to see the exact place]`,
          `[Last photo taken with this device]`,
        ].join('\n'),
      });
      
      // Maps trancado pela data da foto
      nodes.push({
        id: 'maps-location',
        title: 'Maps search',
        source: 'maps',
        access: 'hidden',
        location: 'Google Maps (search by date)',
        reveals: [
          `Local: ${story.where}`,
        ],
        content: [
          `Google Maps — Search`,
          '',
          `You searched: ${underline(story.when!)}`,
          '',
          `Result: ${underline(story.where!)}`,
          `Location record found on this date.`,
          '',
          `[Place confirmed by the photo date]`,
        ].join('\n'),
      });
      
      // Terminal with method
      nodes.push({
        id: 'terminal-method',
        title: 'Terminal log',
        source: 'terminal',
        access: 'hidden',
        location: 'Terminal (history)',
        reveals: [
          `Method: ${story.method}`,
        ],
        content: [
          `$ cat records.log`,
          '',
          `[2024-03-${Math.floor(Math.random() * 28) + 1}] ALERT`,
          `${underline(story.method!.charAt(0).toUpperCase() + story.method!.slice(1))}.`,
          `Access detected by: ${story.villain}`,
          '',
          `[Subsequent logs were deleted]`,
        ].join('\n'),
      });
      
      // Post revealing accomplice
      nodes.push({
        id: 'social-accomplice',
        title: 'Public post',
        source: 'social',
        access: 'search',
        location: 'Twitter / X',
        reveals: [
          `Accomplice: ${story.accomplice!.name} (${story.accomplice!.profession})`,
        ],
        content: [
          `@${story.accomplice!.name.toLowerCase().replace(' ', '_')} • ${story.when}`,
          '',
          `Productive meeting today with ${story.villain}.`,
          `Big changes coming soon! 💼`,
          '',
          `Bio: ${underline(story.accomplice!.profession)}`,
          '',
          `💬 23  🔁 7  ❤️ 45`,
        ].join('\n'),
      });
    }
  }
  
  // ===== MASTER MODE: false clue, current location and decisive proof with variation =====
  if (difficulty === 'master') {
    const masterVariant = Math.floor(Math.random() * 2); // 2 variations
    
    if (masterVariant === 0) {
      // Variation 1: Social + Uber + Calendar + Bank + Terminal
      
      // Social network with false clue
      nodes.push({
        id: 'social-false-clue',
        title: 'Suspicious post',
        source: 'social',
        access: 'search',
        location: 'Twitter / X',
        reveals: [
          `Suspeito falso: ${story.falseClue!.suspect}`,
          `Verdade: ${story.falseClue!.truth}`,
        ],
        content: [
          `@anonymous_user • 3 days ago`,
          '',
          `Everyone suspected ${underline(story.falseClue!.suspect)}.`,
          ``,
          `But I just found out that ${underline(story.falseClue!.truth)}.`,
          '',
          `Does anyone else know this?`,
          '',
          `💬 47  🔁 12  ❤️ 89`,
        ].join('\n'),
      });
      
      // Uber revealing current location
      nodes.push({
        id: 'uber-location',
        title: 'Trip history',
        source: 'uber',
        access: 'search',
        location: 'Uber',
        reveals: [
          `Current location: ${story.currentLocation}`,
        ],
        content: [
          `Your trips`,
          '',
          `${story.when} • 23:52`,
          '',
          `International Airport → Departure Terminal`,
          `R$ 47.20 • 22 min`,
          '',
          `Final destination: ${underline(story.currentLocation!)}`,
          `[Flight ticket confirmed]`,
        ].join('\n'),
      });
      
      // Calendar (extra, confirms meeting)
      nodes.push({
        id: 'calendar-meeting',
        title: 'Calendar event',
        source: 'calendar',
        access: 'search',
        location: 'Google Calendar',
        reveals: [
          `Encontro com ${story.accomplice!.name}`,
        ],
        content: [
          `Google Calendar`,
          '',
          `${story.when}`,
          `21:00 — 22:00`,
          '',
          `Meeting: ${underline(story.accomplice!.name)}`,
          `${story.where}`,
          '',
          `Description: "Confidential matter. Do not comment."`,
        ].join('\n'),
      });
      
      // Bank statement
      nodes.push({
        id: 'bank-transfers',
        title: 'Bank statement',
        source: 'bank',
        access: 'hidden',
        location: 'Bank of Brazil (app)',
        reveals: [
          `Transfers to ${story.villain}`,
        ],
        content: [
          `Statement - Last 30 days`,
          '',
          `${story.when}`,
          `Instant sent: ${underline(story.villain)}`,
          `${underline('R$ 15,400.00')}`,
          '',
          `03/${Math.floor(Math.random() * 28) + 1}/2024`,
          `Wire sent: ${underline(story.villain)}`,
          `${underline('R$ 8,750.00')}`,
          '',
          `[Suspicious movements identified]`,
        ].join('\n'),
      });
      
      // Terminal with decisive proof
      nodes.push({
        id: 'terminal-proof',
        title: 'Decisive proof',
        source: 'terminal',
        access: 'hidden',
        location: 'Terminal (history)',
        reveals: [
          `Proof: ${story.decisiveProof}`,
        ],
        content: [
          `$ history | tail -20`,
          '',
          `...`,
          `142  cd Documentos/Privado`,
          `143  ls -la`,
          `144  cat ${underline(story.decisiveProof!.replace(/^(a|o) /, ''))}`,
          `145  cp backup.zip ~/Desktop/.hidden/`,
          `146  rm -rf .cache`,
          '',
          `[This is the missing proof]`,
        ].join('\n'),
      });
    } else {
      // Variation 2: Forum + Cloud + Site + Message + File
      
      // Forum with false clue
      nodes.push({
        id: 'forum-false-clue',
        title: 'Forum discussion',
        source: 'forum',
        access: 'search',
        location: 'ForumBR',
        reveals: [
          `Suspeito falso: ${story.falseClue!.suspect}`,
          `Verdade: ${story.falseClue!.truth}`,
        ],
        content: [
          `Topic: Unsolved case`,
          `By: investigator_777`,
          `Posted 4 days ago`,
          '',
          `Initially, everyone thought it was ${underline(story.falseClue!.suspect)}.`,
          '',
          `However, ${underline(story.falseClue!.truth)}.`,
          '',
          `Replies: 23 • Views: 1.2k`,
        ].join('\n'),
      });
      
      // Drive/Cloud with location
      nodes.push({
        id: 'cloud-location',
        title: 'File in the cloud',
        source: 'cloud',
        access: 'hidden',
        location: 'Google Drive',
        reveals: [
          `Current location: ${story.currentLocation}`,
        ],
        content: [
          `Google Drive / Private / .backup`,
          '',
          `new_address.txt`,
          `Modified: ${story.when}`,
          '',
          `Content:`,
          `If you need to find me, I will be in ${underline(story.currentLocation!)}.`,
          `Do not share with anyone.`,
        ].join('\n'),
      });
      
      // Site/news with context
      nodes.push({
        id: 'site-context',
        title: 'Related news',
        source: 'site',
        access: 'search',
        location: 'News portal',
        reveals: [
          `Context: ${story.accomplice!.profession} under investigation`,
        ],
        content: [
          `G1 Portal — Economy`,
          `Published: ${story.when}`,
          '',
          `${underline(story.accomplice!.profession)} ${story.accomplice!.name} under investigation`,
          '',
          `Authorities probe alleged involvement in fraud.`,
          `Connection with ${story.villain} not yet confirmed.`,
          '',
          `Read more →`,
        ].join('\n'),
      });
      
      // Message with proof
      nodes.push({
        id: 'message-proof',
        title: `Message from ${firstName}`,
        source: 'message',
        access: 'hidden',
        location: 'WhatsApp (archived)',
        reveals: [
          `Proof: ${story.decisiveProof}`,
        ],
        content: [
          `${firstName}`,
          `${story.when}, 23:14`,
          '',
          `Found it. It is in ${underline(story.decisiveProof!)}.`,
          'This is the missing proof.',
          '',
          'I cannot stay here anymore.',
        ].join('\n'),
      });
      
      // Final backup file
      nodes.push({
        id: 'file-backup',
        title: 'Full backup',
        source: 'file',
        access: 'hidden',
        location: 'Files / .backup_final',
        reveals: [
          `Resumo completo do caso`,
        ],
        content: [
          `full_backup.txt`,
          '',
          `SUMMARY:`,
          `Responsible: ${underline(story.villain)}`,
          `Accomplice: ${underline(story.accomplice!.name)}`,
          `Location: ${underline(story.currentLocation!)}`,
          `Proof: ${underline(story.decisiveProof!)}`,
          '',
          `[Encrypted file - restricted access]`,
        ].join('\n'),
      });
    }
  }
  
  // ===== PASSWORD-LOCKED APP (normal+) =====
  // The password is hidden in a note/file (see linkNodes).
  if (lockedApp) {
    nodes.push({
      id: 'locked-app',
      title: lockedApp.title,
      source: lockedApp.source,
      access: 'hidden',
      location: lockedApp.location,
      reveals: [
        `Threat from ${story.villain}`,
      ],
      content: [
        `${lockedApp.name} — private conversation`,
        '',
        `From: ${story.villain}`,
        `To: ${firstName}`,
        '',
        `"I already warned you. If you open your mouth, you will regret it.`,
        `You have no idea who you are dealing with."`,
        '',
        `[Message sent ${story.when ?? '2 days ago'}]`,
      ].join('\n'),
    });
  }
  
  // FINAL: police report app (resolution)
  const finalNode: DiscoveryNode = {
    id: 'bo-app',
    title: 'Police report',
    source: 'boApp',
    access: 'final',
    location: 'Police report app',
    reveals: ['Full case resolution'],
    content: generateBOContent(story),
  };
  
  nodes.push(finalNode);
  
  linkNodes(nodes, story);
  
  return {
    nodes,
    finalNodeId: 'bo-app',
  };
}

const LOCKED_APPS: { title: string; source: SourceType; location: string; name: string }[] = [
  { title: 'Private messages', source: 'social', location: 'Instagram — messages', name: 'Instagram' },
  { title: 'Private profile', source: 'social', location: 'Facebook — private profile', name: 'Facebook' },
  { title: 'Restricted area', source: 'site', location: 'Dating site — restricted area', name: 'dating site' },
];

function appendContent(node: DiscoveryNode, extra: string): void {
  node.content = `${node.content}${extra}`;
}

function connect(nodes: DiscoveryNode[], fromId: string, toId: string, kind: LockKind, lockLabel: string): void {
  const from = nodes.find((n) => n.id === fromId);
  const to = nodes.find((n) => n.id === toId);
  if (!from || !to) return;
  to.lockedBy = fromId;
  to.lockKind = kind;
  to.lockLabel = lockLabel;
  from.unlocks = [...(from.unlocks ?? []), toId];
}

function makeCode(): string {
  return String(Math.floor(1000 + Math.random() * 9000));
}

  // Hides a password in the source node's content and locks the target node with it.
function hidePassword(
  nodes: DiscoveryNode[],
  source: DiscoveryNode | undefined,
  target: DiscoveryNode | undefined,
  labelPrefix: string,
  note: string,
): void {
  if (!source || !target || target.lockedBy || source.id === target.id) return;
  const code = makeCode();
  appendContent(source, `\n\n${note}: ${underline(code)}`);
  connect(nodes, source.id, target.id, 'password', `${labelPrefix}: ${code}`);
}

  /**
 * Links discoveries: one delivers the key that unlocks the other.
 * Letter → notebook password; email → file password;
 * note → locked app password; photo → date for Maps;
 * in Master, each clue hides more passwords and dates;
 * all → police report.
 */
function linkNodes(nodes: DiscoveryNode[], story: import('./story').StoryData): void {
  // 1. Notebook password: the letter unlocks everything "unlocked"
  for (const node of nodes) {
    if (node.access === 'unlocked' && node.id !== 'letter') {
      connect(nodes, 'letter', node.id, 'password', 'Notebook password');
    }
  }
  
  // 2. Password hidden in the email/message unlocks the hidden file
  const suspectNode = nodes.find((n) => n.id === 'email-initial' || n.id === 'message-suspect');
  const methodNode = nodes.find((n) => n.id === 'sheet-method' || n.id === 'file-method' || n.id === 'terminal-method');
  hidePassword(nodes, suspectNode, methodNode, 'File password', 'P.S.: hidden file password');
  
  // 3. Password hidden in the note/file unlocks the locked app
  const lockedAppNode = nodes.find((n) => n.id === 'locked-app');
  const noteNode = nodes.find((n) => n.id === 'notes-reasons' || n.id === 'file-reasons' || n.id === 'message-proof');
  hidePassword(nodes, noteNode, lockedAppNode, 'App password', 'Note: locked app password');
  
  // 4. Photo date unlocks the Maps search
  const photo = nodes.find((n) => n.id === 'photo-when-where');
  const maps = nodes.find((n) => n.id === 'maps-location');
  if (photo && maps && !maps.lockedBy) {
    const dataReveal = photo.reveals.find((r) => r.startsWith('Data: ')) ?? '';
    connect(nodes, photo.id, maps.id, 'date', `Photo date: ${dataReveal.replace('Date: ', '')}`);
  }
  
  // 5. Master: more passwords and dates hidden among clues
  if (story.difficulty === 'master') {
    linkMasterLocks(nodes, story);
  }
  
  // 6. The police report depends on all previous discoveries
  const finalNode = nodes.find((n) => n.id === 'bo-app');
  if (finalNode) {
    finalNode.dependsOn = nodes.filter((n) => n.id !== finalNode.id).map((n) => n.id);
  }
}

  // In Master, more apps and files are locked by passwords and dates scattered among clues.
function linkMasterLocks(nodes: DiscoveryNode[], story: import('./story').StoryData): void {
  const suspect = nodes.find((n) => n.id === 'email-initial' || n.id === 'message-suspect');
  const clue = nodes.find((n) => n.id === 'social-false-clue' || n.id === 'forum-false-clue');
  const calendar = nodes.find((n) => n.id === 'calendar-meeting' || n.id === 'calendar-when-where');
  const uber = nodes.find((n) => n.id === 'uber-location');
  const bank = nodes.find((n) => n.id === 'bank-transfers');
  const terminalProof = nodes.find((n) => n.id === 'terminal-proof');
  const messageProof = nodes.find((n) => n.id === 'message-proof');
  const backup = nodes.find((n) => n.id === 'file-backup');
  const site = nodes.find((n) => n.id === 'site-context');
  const cloud = nodes.find((n) => n.id === 'cloud-location');
  
  // False clue → terminal password and archived messages password
  hidePassword(nodes, clue, terminalProof, 'Terminal password', 'Note: terminal password');
  hidePassword(nodes, clue, messageProof, 'Messages password', 'Note: messages password');
  
  // Email/message → calendar password
  hidePassword(nodes, suspect, calendar, 'Calendar password', 'P.S.: calendar password');
  
  // Calendar (event date) → trip history
  if (calendar && uber && !uber.lockedBy) {
    connect(nodes, calendar.id, uber.id, 'date', `Event date: ${story.when ?? ''}`);
  }
  
  // Uber receipt → bank password
  hidePassword(nodes, uber, bank, 'Bank password', 'Receipt: bank password');
  
  // Archived messages → final backup password
  hidePassword(nodes, messageProof, backup, 'Backup password', 'P.S.: backup password');
  
  // News → Drive password
  hidePassword(nodes, site, cloud, 'Drive password', 'Editor note: Drive password');
}

function generateBOContent(story: import('./story').StoryData): string {
  const { sender, relationship, whatHappened, villain, villainProfession, difficulty } = story;
  const firstName = sender.split(' ')[0];
  
  const u = underline;
  
  const lines = [
    `ELECTRONIC POLICE REPORT`,
    ``,
    `Reporter: ${u('You')}`,
    `Subject: Disappearance of ${u(sender)} (${u(relationship)})`,
    ``,
    `CASE SUMMARY:`,
    ``,
  ];
  
  if (difficulty === 'easy') {
    lines.push(
      `${u(firstName)} ${u(whatHappened)}.`,
      ``,
      `Responsible: ${u(villain)}.`,
    );
  } else if (difficulty === 'normal') {
    const reasonsText = story.reasons!.length === 2
      ? `${story.reasons![0]} e ${story.reasons![1]}`
      : story.reasons!.length === 3
      ? `${story.reasons![0]}, ${story.reasons![1]} e ${story.reasons![2]}`
      : story.reasons!.map((r, i) => i === 0 ? r : i === story.reasons!.length - 1 ? `e ${r}` : r).join(', ');
    
    lines.push(
      `${u(firstName)} ${u(whatHappened)}.`,
      ``,
      `Reasons: ${u(reasonsText)}.`,
      ``,
      `Responsible: ${u(villain)} (${u(villainProfession)} of ${firstName}).`,
    );
  } else if (difficulty === 'hard') {
    const reasonsText = story.reasons!.length === 2
      ? `${story.reasons![0]} e ${story.reasons![1]}`
      : story.reasons!.length === 3
      ? `${story.reasons![0]}, ${story.reasons![1]} e ${story.reasons![2]}`
      : story.reasons!.map((r, i) => i === 0 ? r : i === story.reasons!.length - 1 ? `e ${r}` : r).join(', ');
    
    lines.push(
      `Date: ${u(story.when!)}`,
      `Place: ${u(story.where!)}`,
      ``,
      `${u(firstName)} ${u(whatHappened)}.`,
      ``,
      `Reasons: ${u(reasonsText)}.`,
      ``,
      `Responsible: ${u(villain)} (${u(villainProfession)} of ${firstName}).`,
      `Method: ${u(story.method!)}.`,
      `Accomplice: ${u(story.accomplice!.name)} (${u(story.accomplice!.profession)}).`,
    );
  } else {
    const reasonsText = story.reasons!.length === 2
      ? `${story.reasons![0]} e ${story.reasons![1]}`
      : story.reasons!.length === 3
      ? `${story.reasons![0]}, ${story.reasons![1]} e ${story.reasons![2]}`
      : story.reasons!.map((r, i) => i === 0 ? r : i === story.reasons!.length - 1 ? `e ${r}` : r).join(', ');
    
    lines.push(
      `Date: ${u(story.when!)}`,
      `Place: ${u(story.where!)}`,
      ``,
      `${u(firstName)} ${u(whatHappened)}.`,
      ``,
      `Reasons: ${u(reasonsText)}.`,
      ``,
      `Responsible: ${u(villain)} (${u(villainProfession)} of ${firstName}).`,
      `Method: ${u(story.method!)}.`,
      `Accomplice: ${u(story.accomplice!.name)} (${u(story.accomplice!.profession)}).`,
      ``,
      `False clue: ${u(story.falseClue!.suspect)} (${u(story.falseClue!.truth)}).`,
      ``,
      `Current location: ${u(story.currentLocation!)}.`,
      `Decisive proof: ${u(story.decisiveProof!)}.`,
    );
  }
  
  lines.push('', `${u('Police report registered successfully.')}`);
  
  return lines.join('\n');
}
