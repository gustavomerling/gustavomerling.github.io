// Data for the /brands page.
// Each monopoly is a fictional conglomerate. It has 3 name options (with justification).
// Each brand (real brand being replaced) has 3 fictional identity variations
// (name + logo description + typography + justification).

export interface MonopolyNameOption {
  name: string;
  rationale: string;
}

export interface BrandVariation {
  id: string;
  name: string;
  logo: string;
  typography: string;
  color: string;
  rationale: string;
}

export interface Brand {
  id: string;
  realName: string;
  description: string;
  variations: BrandVariation[];
}

export interface Monopoly {
  id: string;
  description: string;
  nameOptions: MonopolyNameOption[];
  brands: Brand[];
}

export const MONOPOLIES: Monopoly[] = [
  {
    id: 'tech',
    description: 'Operating systems (computer and mobile) plus generic programs: browser, spreadsheet, email, maps, calendar, cloud, search and the base apps.',
    nameOptions: [
      { name: 'Oblivion', rationale: 'Your data outlives you. Probably.' },
      { name: 'Blackout', rationale: 'We killed the lights. And the competition.' },
      { name: 'Null & Void', rationale: 'Where files go to disappear forever.' },
    ],
    brands: [
      {
        id: 'computer-os',
        realName: 'Windows / macOS',
        description: 'Operating system of the notebook.',
        variations: [
          { id: 'computer-os-v1', name: 'BlueScreen', logo: 'Blue rectangle of death, minimal', typography: 'Cold sans, medium weight', color: '#2563eb', rationale: 'Crashes so you do not have to.' },
          { id: 'computer-os-v2', name: 'Reboot', logo: 'Circular arrow, endless loop', typography: 'Technical sans, bold', color: '#1f2937', rationale: 'Because nothing survives the first attempt.' },
          { id: 'computer-os-v3', name: 'Lumos', logo: 'Sunburst circle, warm gradient', typography: 'Rounded sans, friendly, medium', color: '#f59e0b', rationale: 'Lightweight and bright. Mostly.' },
        ],
      },
      {
        id: 'mobile-os',
        realName: 'iOS / Android',
        description: 'Operating system of the phone.',
        variations: [
          { id: 'mobile-os-v1', name: 'Pockit', logo: 'Rounded rectangle, soft corners', typography: 'Compact geometric sans, medium', color: '#0ea5e9', rationale: 'Fits in your pocket. Mostly.' },
          { id: 'mobile-os-v2', name: 'DoomScroll', logo: 'Endless spiral, downward', typography: 'Dynamic sans, bold', color: '#7c3aed', rationale: 'Endless, like your feed and your doom.' },
          { id: 'mobile-os-v3', name: 'Mova', logo: 'Motion swoosh, dynamic', typography: 'Dynamic italic sans, bold', color: '#8b5cf6', rationale: 'Keeps things moving.' },
        ],
      },
      {
        id: 'browser',
        realName: 'Chrome',
        description: 'Web browser.',
        variations: [
          { id: 'browser-v1', name: 'Voyeur', logo: 'Eye behind a window frame', typography: 'Clean grotesque, medium', color: '#0ea5e9', rationale: 'Watching you watch.' },
          { id: 'browser-v2', name: 'StalkBar', logo: 'Address bar with peeping eye', typography: 'Sharp sans, bold', color: '#111827', rationale: 'Your history is our history.' },
          { id: 'browser-v3', name: 'Glide', logo: 'Stylized wing, horizontal', typography: 'Neo-grotesque, medium weight', color: '#3b82f6', rationale: 'Smooth sailing. Until it is not.' },
        ],
      },
      {
        id: 'email',
        realName: 'Gmail',
        description: 'Email service.',
        variations: [
          { id: 'email-v1', name: 'Mailo', logo: 'Envelope with rounded flap', typography: 'Friendly rounded sans, medium', color: '#ef4444', rationale: 'Mail, but friendlier.' },
          { id: 'email-v2', name: 'LastWords', logo: 'Quill pen, final stroke', typography: 'Elegant serif, regular', color: '#7c2d12', rationale: 'What you said, preserved forever.' },
          { id: 'email-v3', name: 'Posta', logo: 'Paper plane, angled', typography: 'Clean grotesque, regular', color: '#0ea5e9', rationale: 'Delivers. Eventually.' },
        ],
      },
      {
        id: 'maps',
        realName: 'Google Maps',
        description: 'Maps and location history.',
        variations: [
          { id: 'maps-v1', name: 'LostCause', logo: 'Pin pointing at nothing', typography: 'Geometric sans, bold', color: '#22c55e', rationale: 'You will never find your way.' },
          { id: 'maps-v2', name: 'Terramap', logo: 'Location pin, teardrop', typography: 'Geometric sans, bold', color: '#22c55e', rationale: 'Maps the terrain. And your mistakes.' },
          { id: 'maps-v3', name: 'Wayfinder', logo: 'Compass rose, circular', typography: 'Humanist sans, regular', color: '#0ea5e9', rationale: 'Finds a way. Usually.' },
        ],
      },
      {
        id: 'calendar',
        realName: 'Google Calendar',
        description: 'Calendar and events.',
        variations: [
          { id: 'calendar-v1', name: 'Daybook', logo: 'Grid calendar, one cell filled', typography: 'Clean sans, medium weight', color: '#3b82f6', rationale: 'Plans your days. Or your doom.' },
          { id: 'calendar-v2', name: 'LastMinute', logo: 'Clock at 23:59, ticking', typography: 'Compact grotesque, bold', color: '#b91c1c', rationale: 'Everything happens at the last possible moment.' },
          { id: 'calendar-v3', name: 'Sched', logo: 'Clock face, minimal', typography: 'Compact grotesque, bold', color: '#8b5cf6', rationale: 'Schedules. Rarely on time.' },
        ],
      },
      {
        id: 'cloud',
        realName: 'Google Drive / Dropbox',
        description: 'Cloud storage.',
        variations: [
          { id: 'cloud-v1', name: 'DataTomb', logo: 'Cloud shaped like a tombstone', typography: 'Sturdy grotesque, bold', color: '#64748b', rationale: 'Buried but not forgotten.' },
          { id: 'cloud-v2', name: 'Skybox', logo: 'Cloud with box outline', typography: 'Light sans, regular', color: '#0ea5e9', rationale: 'Your files, in the sky. Or not.' },
          { id: 'cloud-v3', name: 'LostFiles', logo: 'Empty folder, dust', typography: 'Soft rounded sans, medium', color: '#a1a1aa', rationale: 'They are gone. Accept it.' },
        ],
      },
      {
        id: 'search',
        realName: 'Google Search',
        description: 'Search engine.',
        variations: [
          { id: 'search-v1', name: 'Seek & Destroy', logo: 'Magnifying glass with skull reflection', typography: 'Clean sans, medium', color: '#dc2626', rationale: 'Find what you are looking for, then regret it.' },
          { id: 'search-v2', name: 'Seek', logo: 'Magnifying glass, simple', typography: 'Clean sans, medium weight', color: '#2563eb', rationale: 'Looking for answers. Finding none.' },
          { id: 'search-v3', name: 'Lens', logo: 'Eye with lens ring', typography: 'Humanist sans, regular', color: '#0ea5e9', rationale: 'Sees everything. Shows little.' },
        ],
      },
      {
        id: 'spreadsheet',
        realName: 'Excel',
        description: 'Spreadsheet app.',
        variations: [
          { id: 'spreadsheet-v1', name: 'DeathCell', logo: 'Grid cell with skull inside', typography: 'Technical sans, medium', color: '#16a34a', rationale: 'Where numbers go to die.' },
          { id: 'spreadsheet-v2', name: 'Grid', logo: 'Table cells, 2x2', typography: 'Technical sans, medium', color: '#22c55e', rationale: 'Rows and columns. And regret.' },
          { id: 'spreadsheet-v3', name: 'Tablo', logo: 'Sheet with folded corner', typography: 'Clean grotesque, regular', color: '#16a34a', rationale: 'Tables. Mostly empty.' },
        ],
      },
      {
        id: 'calculator',
        realName: 'Generic calculator',
        description: 'Calculator app.',
        variations: [
          { id: 'calculator-v1', name: 'DeathMath', logo: 'Calculator with skull keys', typography: 'Tabular sans, medium', color: '#64748b', rationale: 'The numbers do not lie. You do.' },
          { id: 'calculator-v2', name: 'Num', logo: 'Number 7, stylized', typography: 'Tabular sans, medium', color: '#64748b', rationale: 'Numbers. Mostly wrong.' },
          { id: 'calculator-v3', name: 'ZeroHope', logo: 'Display showing 0.00, dim', typography: 'Monospace, regular', color: '#334155', rationale: 'Result: nothing.' },
        ],
      },
      {
        id: 'files',
        realName: 'Generic file manager',
        description: 'File manager app.',
        variations: [
          { id: 'files-v1', name: 'Filer', logo: 'Folder with tab, simple', typography: 'Clean sans, medium', color: '#eab308', rationale: 'Files. Filed. Forgotten.' },
          { id: 'files-v2', name: 'LostFolder', logo: 'Empty folder, cobwebs', typography: 'Sturdy grotesque, regular', color: '#ca8a04', rationale: 'Gone. Like your motivation.' },
          { id: 'files-v3', name: 'Cabinet', logo: 'Drawer with handle', typography: 'Sturdy grotesque, regular', color: '#a16207', rationale: 'Storage. Mostly dust.' },
        ],
      },
      {
        id: 'notes',
        realName: 'Generic notes',
        description: 'Notes app.',
        variations: [
          { id: 'notes-v1', name: 'LastWords', logo: 'Notepad with final line', typography: 'Handwritten sans, regular', color: '#d97706', rationale: 'Jot down your final thoughts.' },
          { id: 'notes-v2', name: 'Jot', logo: 'Pencil tip, minimal', typography: 'Handwritten-style sans, regular', color: '#f59e0b', rationale: 'Quick notes. Quick regrets.' },
          { id: 'notes-v3', name: 'Scribble', logo: 'Squiggle line, loose', typography: 'Casual sans, regular', color: '#92400e', rationale: 'Messy. Like your life.' },
        ],
      },
      {
        id: 'terminal',
        realName: 'Generic terminal',
        description: 'Terminal app.',
        variations: [
          { id: 'terminal-v1', name: 'DeadShell', logo: 'Prompt with skull, >_', typography: 'Monospace, bold', color: '#111827', rationale: 'Command not found. Like hope.' },
          { id: 'terminal-v2', name: 'Shell', logo: 'Prompt chevron, >', typography: 'Monospace, bold', color: '#1f2937', rationale: 'Waiting. Always waiting.' },
          { id: 'terminal-v3', name: 'Console', logo: 'Screen with cursor', typography: 'Monospace, regular', color: '#374151', rationale: 'Commands. Ignored.' },
        ],
      },
      {
        id: 'photos',
        realName: 'Google Photos',
        description: 'Photo gallery app.',
        variations: [
          { id: 'photos-v1', name: 'DeadShot', logo: 'Camera with skull lens', typography: 'Clean sans, medium', color: '#be123c', rationale: 'Capturing moments nobody wants to remember.' },
          { id: 'photos-v2', name: 'Snap', logo: 'Camera aperture, simple', typography: 'Clean sans, medium', color: '#ec4899', rationale: 'Photos. Mostly blurry.' },
          { id: 'photos-v3', name: 'LastPic', logo: 'Photo with torn corner', typography: 'Light sans, medium', color: '#881337', rationale: 'The final photo.' },
        ],
      },
    ],
  },
  {
    id: 'social',
    description: 'Social networks and messaging.',
    nameOptions: [
      { name: 'Echo Chamber', rationale: 'Everyone agrees. Especially the dead.' },
      { name: 'Voyeur', rationale: 'We see everything. Even what you wish we did not.' },
      { name: 'Glasshouse', rationale: 'Everyone can see in. Nobody can see out.' },
    ],
    brands: [
      {
        id: 'messaging',
        realName: 'WhatsApp',
        description: 'Messaging app.',
        variations: [
          { id: 'messaging-v1', name: 'Ghosted', logo: 'Speech bubble, fading out', typography: 'Friendly rounded sans, medium', color: '#16a34a', rationale: 'Where conversations go to die.' },
          { id: 'messaging-v2', name: 'LastSeen', logo: 'Online dot, greyed out', typography: 'Casual sans, regular', color: '#15803d', rationale: 'Online, but emotionally unavailable.' },
          { id: 'messaging-v3', name: 'Chatto', logo: 'Speech bubble, rounded', typography: 'Friendly rounded sans, medium', color: '#22c55e', rationale: 'Chatting. To nobody.' },
        ],
      },
      {
        id: 'photo-social',
        realName: 'Instagram',
        description: 'Photo social network.',
        variations: [
          { id: 'photo-social-v1', name: 'DecayGram', logo: 'Photo with peeling edges', typography: 'Modern sans, medium', color: '#be185d', rationale: 'Photos that fade like memories.' },
          { id: 'photo-social-v2', name: 'GhostPost', logo: 'Image with ghost overlay', typography: 'Playful rounded sans, bold', color: '#9d174d', rationale: 'Posted, then forgotten.' },
          { id: 'photo-social-v3', name: 'Picta', logo: 'Camera with rainbow ring', typography: 'Modern sans, medium', color: '#d946ef', rationale: 'Filters. Hiding the truth.' },
        ],
      },
      {
        id: 'general-social',
        realName: 'Facebook',
        description: 'General social network.',
        variations: [
          { id: 'general-social-v1', name: 'DecayBook', logo: 'Book with rotting pages', typography: 'Friendly grotesque, medium', color: '#1d4ed8', rationale: 'Where friendships go to rot.' },
          { id: 'general-social-v2', name: 'GhostFace', logo: 'Face outline, fading', typography: 'Warm sans, regular', color: '#1e40af', rationale: 'Everyone you know, slowly disappearing.' },
          { id: 'general-social-v3', name: 'Circle', logo: 'Two people in circle', typography: 'Friendly grotesque, medium', color: '#2563eb', rationale: 'Friends. Gone.' },
        ],
      },
      {
        id: 'microblog',
        realName: 'Twitter / X',
        description: 'Microblog and news feed.',
        variations: [
          { id: 'microblog-v1', name: 'DeadBird', logo: 'Bird silhouette, X eyes', typography: 'Sharp sans, bold', color: '#0284c7', rationale: 'Tweets from the grave.' },
          { id: 'microblog-v2', name: 'LastPost', logo: 'Post with final period', typography: 'Compact grotesque, medium', color: '#0369a1', rationale: 'Your final words, 280 characters.' },
          { id: 'microblog-v3', name: 'Chirp', logo: 'Bird silhouette, minimal', typography: 'Sharp sans, bold', color: '#0ea5e9', rationale: 'Short. Pointless.' },
        ],
      },
      {
        id: 'professional',
        realName: 'LinkedIn',
        description: 'Professional network.',
        variations: [
          { id: 'professional-v1', name: 'ProLink', logo: 'Briefcase with link', typography: 'Corporate sans, medium', color: '#0a66c2', rationale: 'Careers. Dead ends.' },
          { id: 'professional-v2', name: 'Worknet', logo: 'Network nodes, connected', typography: 'Technical sans, medium', color: '#1d4ed8', rationale: 'Networking. For the jobless.' },
          { id: 'professional-v3', name: 'LastJob', logo: 'Resume with red stamp, REJECTED', typography: 'Technical sans, medium', color: '#172554', rationale: 'Your final position.' },
        ],
      },
      {
        id: 'dating',
        realName: 'Generic dating site',
        description: 'Dating site.',
        variations: [
          { id: 'dating-v1', name: 'DeadMatch', logo: 'Heart with flatline', typography: 'Soft rounded sans, medium', color: '#be123c', rationale: 'Love is dead. So are you.' },
          { id: 'dating-v2', name: 'GhostDate', logo: 'Calendar with ghost, no-show', typography: 'Energetic sans, bold', color: '#9f1239', rationale: 'They never showed up. Ever.' },
          { id: 'dating-v3', name: 'Matcha', logo: 'Heart with leaf, playful', typography: 'Soft rounded sans, medium', color: '#ec4899', rationale: 'Matches. Rarely.' },
        ],
      },
    ],
  },
  {
    id: 'transport',
    description: 'Transport and food delivery.',
    nameOptions: [
      { name: 'Last Ride', rationale: 'Your final trip, on time.' },
      { name: 'Graveyard Shift', rationale: 'Delivering while you sleep. Or do not.' },
      { name: 'End of the Line', rationale: 'Every journey ends somewhere. Usually here.' },
    ],
    brands: [
      {
        id: 'ride-hailing',
        realName: 'Uber',
        description: 'Ride-hailing app.',
        variations: [
          { id: 'ride-hailing-v1', name: 'LastRide', logo: 'Car with skull on hood', typography: 'Clean sans, medium', color: '#111827', rationale: 'Your final trip.' },
          { id: 'ride-hailing-v2', name: 'DeadCab', logo: 'Taxi sign, dimmed', typography: 'Dynamic sans, bold', color: '#1f2937', rationale: 'Driver: deceased.' },
          { id: 'ride-hailing-v3', name: 'Ride', logo: 'Car silhouette, minimal', typography: 'Clean sans, medium', color: '#374151', rationale: 'Going. Nowhere fast.' },
        ],
      },
      {
        id: 'ride-hailing-alt',
        realName: '99',
        description: 'Ride-hailing app (alternative).',
        variations: [
          { id: 'ride-hailing-alt-v1', name: 'Cabio', logo: 'Taxi sign, rounded', typography: 'Friendly sans, medium', color: '#a16207', rationale: 'Cabs. Mostly late.' },
          { id: 'ride-hailing-alt-v2', name: 'FinalFare', logo: 'Meter at 0.00, stopped', typography: 'Playful sans, bold', color: '#92400e', rationale: 'Pay up. It is your last.' },
          { id: 'ride-hailing-alt-v3', name: 'Hop', logo: 'Jumping figure, minimal', typography: 'Playful sans, bold', color: '#78350f', rationale: 'Hopping. Into nothing.' },
        ],
      },
      {
        id: 'food-delivery',
        realName: 'iFood',
        description: 'Food delivery app.',
        variations: [
          { id: 'food-delivery-v1', name: 'DeadFood', logo: 'Burger with skull patty', typography: 'Appetizing rounded sans, bold', color: '#991b1b', rationale: 'Delivered cold. Like the grave.' },
          { id: 'food-delivery-v2', name: 'Chow', logo: 'Fork and knife, crossed', typography: 'Appetizing rounded sans, bold', color: '#7f1d1d', rationale: 'Food. Cold.' },
          { id: 'food-delivery-v3', name: 'FinalBite', logo: 'Plate with one bite left', typography: 'Clean sans, regular', color: '#450a0a', rationale: 'Eat up. It is over.' },
        ],
      },
    ],
  },
  {
    id: 'finance',
    description: 'Banking and card networks.',
    nameOptions: [
      { name: 'Iron Vault', rationale: 'Money in. Money stays in.' },
      { name: 'Cold Cash', rationale: 'Liquid assets. Frozen.' },
      { name: 'Graveyard Capital', rationale: 'Investments that outlive you.' },
    ],
    brands: [
      {
        id: 'bank',
        realName: 'Bank of Brazil',
        description: 'Bank and statement.',
        variations: [
          { id: 'bank-v1', name: 'Banco', logo: 'Building with columns, classic', typography: 'Trustworthy serif, medium', color: '#1e3a8a', rationale: 'Money. Mostly gone.' },
          { id: 'bank-v2', name: 'Banka', logo: 'Shield with coin, minimal', typography: 'Sturdy sans, bold', color: '#1e40af', rationale: 'Credit. Deceased.' },
          { id: 'bank-v3', name: 'FinalBalance', logo: 'Balance sheet at 0.00', typography: 'Solid grotesque, regular', color: '#1d4ed8', rationale: 'Zero. Always.' },
        ],
      },
      {
        id: 'card-network',
        realName: 'Visa / Mastercard',
        description: 'Card network.',
        variations: [
          { id: 'card-network-v1', name: 'DeadCard', logo: 'Card with flatline stripe', typography: 'Clean sans, medium', color: '#4338ca', rationale: 'Declined. Like your pulse.' },
          { id: 'card-network-v2', name: 'Paynet', logo: 'Two overlapping circles', typography: 'Modern sans, bold', color: '#3730a3', rationale: 'Payments. Declined.' },
          { id: 'card-network-v3', name: 'Swipex', logo: 'Swipe arrow, minimal', typography: 'Dynamic sans, regular', color: '#312e81', rationale: 'Swiping. Into debt.' },
        ],
      },
    ],
  },
  {
    id: 'media',
    description: 'News, forums and government services.',
    nameOptions: [
      { name: 'Bad News Daily', rationale: 'If it bleeds, it leads. Preferably you.' },
      { name: 'Obituary Press', rationale: 'We write your story before you are done living.' },
      { name: 'Daily Leak', rationale: 'Truth is dead. We buried it.' },
    ],
    brands: [
      {
        id: 'news-portal',
        realName: 'G1 / Globo',
        description: 'News portal.',
        variations: [
          { id: 'news-portal-v1', name: 'BadNews', logo: 'Newspaper with skull headline', typography: 'Editorial serif, medium', color: '#991b1b', rationale: 'If it bleeds, it leads.' },
          { id: 'news-portal-v2', name: 'DeathDaily', logo: 'Daily paper, black border', typography: 'News sans, bold', color: '#7f1d1d', rationale: 'Today\'s obituaries.' },
          { id: 'news-portal-v3', name: 'Beacon', logo: 'Signal tower, minimal', typography: 'Editorial serif, medium', color: '#450a0a', rationale: 'Headlines. Mostly bad.' },
        ],
      },
      {
        id: 'forum',
        realName: 'ForumBR',
        description: 'Online forum.',
        variations: [
          { id: 'forum-v1', name: 'DeadThread', logo: 'Thread with dangling end', typography: 'Community sans, regular', color: '#5b21b6', rationale: 'Conversations that never end. Like ghosts.' },
          { id: 'forum-v2', name: 'Thread', logo: 'Speech lines, stacked', typography: 'Community sans, regular', color: '#4c1d95', rationale: 'Threads. Unread.' },
          { id: 'forum-v3', name: 'Plaza', logo: 'Square with people dots', typography: 'Open sans, medium', color: '#3b0764', rationale: 'Posts. Ignored.' },
        ],
      },
      {
        id: 'police-report',
        realName: 'B.O. App (generic)',
        description: 'Police report app.',
        variations: [
          { id: 'police-report-v1', name: 'DeadReport', logo: 'Clipboard with skull clip', typography: 'Official sans, medium', color: '#1e3a8a', rationale: 'Filing your own demise.' },
          { id: 'police-report-v2', name: 'Reporta', logo: 'Clipboard with check, simple', typography: 'Official sans, medium', color: '#1e40af', rationale: 'Cases. Closed.' },
          { id: 'police-report-v3', name: 'FinalEntry', logo: 'Entry log, last line', typography: 'Sturdy sans, bold', color: '#1d4ed8', rationale: 'Your last record.' },
        ],
      },
    ],
  },
];