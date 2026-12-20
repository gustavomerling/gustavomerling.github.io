// Final brand selection for the /brands page.
// Cleaned view: only the chosen monopoly name and chosen variation per brand.

export interface ChosenVariation {
  name: string;
  logo: string;
  typography: string;
  color: string;
  rationale: string;
}

export interface SelectedBrand {
  brandId: string;
  realName: string;
  chosen: ChosenVariation;
}

export interface SelectedMonopoly {
  monopolyId: string;
  monopolyName: string;
  monopolyRationale: string;
  brands: SelectedBrand[];
}

export const SELECTED_BRANDS: SelectedMonopoly[] = [
  {
    monopolyId: 'tech',
    monopolyName: 'Oblivion',
    monopolyRationale: 'Your data outlives you. Probably.',
    brands: [
      { brandId: 'computer-os', realName: 'Windows / macOS', chosen: { name: 'Lumos', logo: 'Sunburst circle, warm gradient', typography: 'Rounded sans, friendly, medium', color: '#f59e0b', rationale: 'Lightweight and bright. Mostly.' } },
      { brandId: 'mobile-os', realName: 'iOS / Android', chosen: { name: 'Pockit', logo: 'Rounded rectangle, soft corners', typography: 'Compact geometric sans, medium', color: '#0ea5e9', rationale: 'Fits in your pocket. Mostly.' } },
      { brandId: 'browser', realName: 'Chrome', chosen: { name: 'Glide', logo: 'Stylized wing, horizontal', typography: 'Neo-grotesque, medium weight', color: '#3b82f6', rationale: 'Smooth sailing. Until it is not.' } },
      { brandId: 'email', realName: 'Gmail', chosen: { name: 'Mailo', logo: 'Envelope with rounded flap', typography: 'Friendly rounded sans, medium', color: '#ef4444', rationale: 'Mail, but friendlier.' } },
      { brandId: 'maps', realName: 'Google Maps', chosen: { name: 'Wayfinder', logo: 'Compass rose, circular', typography: 'Humanist sans, regular', color: '#0ea5e9', rationale: 'Finds a way. Usually.' } },
      { brandId: 'calendar', realName: 'Google Calendar', chosen: { name: 'Sched', logo: 'Clock face, minimal', typography: 'Compact grotesque, bold', color: '#8b5cf6', rationale: 'Schedules. Rarely on time.' } },
      { brandId: 'cloud', realName: 'Google Drive / Dropbox', chosen: { name: 'Skybox', logo: 'Cloud with box outline', typography: 'Light sans, regular', color: '#0ea5e9', rationale: 'Your files, in the sky. Or not.' } },
      { brandId: 'search', realName: 'Google Search', chosen: { name: 'Seek', logo: 'Magnifying glass, simple', typography: 'Clean sans, medium weight', color: '#2563eb', rationale: 'Looking for answers. Finding none.' } },
      { brandId: 'spreadsheet', realName: 'Excel', chosen: { name: 'Grid', logo: 'Table cells, 2x2', typography: 'Technical sans, medium', color: '#22c55e', rationale: 'Rows and columns. And regret.' } },
      { brandId: 'calculator', realName: 'Generic calculator', chosen: { name: 'Num', logo: 'Number 7, stylized', typography: 'Tabular sans, medium', color: '#64748b', rationale: 'Numbers. Mostly wrong.' } },
      { brandId: 'files', realName: 'Generic file manager', chosen: { name: 'Filer', logo: 'Folder with tab, simple', typography: 'Clean sans, medium', color: '#eab308', rationale: 'Files. Filed. Forgotten.' } },
      { brandId: 'notes', realName: 'Generic notes', chosen: { name: 'Scribble', logo: 'Squiggle line, loose', typography: 'Casual sans, regular', color: '#92400e', rationale: 'Messy. Like your life.' } },
      { brandId: 'terminal', realName: 'Generic terminal', chosen: { name: 'Console', logo: 'Screen with cursor', typography: 'Monospace, regular', color: '#374151', rationale: 'Commands. Ignored.' } },
      { brandId: 'photos', realName: 'Google Photos', chosen: { name: 'LastPic', logo: 'Photo with torn corner', typography: 'Light sans, medium', color: '#881337', rationale: 'The final photo.' } },
    ],
  },
  {
    monopolyId: 'social',
    monopolyName: 'Glasshouse',
    monopolyRationale: 'Everyone can see in. Nobody can see out.',
    brands: [
      { brandId: 'messaging', realName: 'WhatsApp', chosen: { name: 'Chatto', logo: 'Speech bubble, rounded', typography: 'Friendly rounded sans, medium', color: '#22c55e', rationale: 'Chatting. To nobody.' } },
      { brandId: 'photo-social', realName: 'Instagram', chosen: { name: 'Picta', logo: 'Camera with rainbow ring', typography: 'Modern sans, medium', color: '#d946ef', rationale: 'Filters. Hiding the truth.' } },
      { brandId: 'general-social', realName: 'Facebook', chosen: { name: 'GhostFace', logo: 'Face outline, fading', typography: 'Warm sans, regular', color: '#1e40af', rationale: 'Everyone you know, slowly disappearing.' } },
      { brandId: 'microblog', realName: 'Twitter / X', chosen: { name: 'Chirp', logo: 'Bird silhouette, minimal', typography: 'Sharp sans, bold', color: '#0ea5e9', rationale: 'Short. Pointless.' } },
      { brandId: 'professional', realName: 'LinkedIn', chosen: { name: 'Worknet', logo: 'Network nodes, connected', typography: 'Technical sans, medium', color: '#1d4ed8', rationale: 'Networking. For the jobless.' } },
      { brandId: 'dating', realName: 'Generic dating site', chosen: { name: 'Matcha', logo: 'Heart with leaf, playful', typography: 'Soft rounded sans, medium', color: '#ec4899', rationale: 'Matches. Rarely.' } },
    ],
  },
  {
    monopolyId: 'transport',
    monopolyName: 'Graveyard Shift',
    monopolyRationale: 'Delivering while you sleep. Or do not.',
    brands: [
      { brandId: 'ride-hailing', realName: 'Uber', chosen: { name: 'LastRide', logo: 'Hearse car, cross on the roof', typography: 'Clean sans, medium', color: '#E36A2C', rationale: 'Your final trip.' } },
      { brandId: 'ride-hailing-alt', realName: '99', chosen: { name: 'FinalFare', logo: 'Meter crossed out at zero', typography: 'Playful sans, bold', color: '#E09A12', rationale: 'Pay up. It is your last.' } },
      { brandId: 'food-delivery', realName: 'iFood', chosen: { name: 'DeadFood', logo: 'Burger with a skull in the patty', typography: 'Appetizing rounded sans, bold', color: '#C5362B', rationale: 'Delivered cold. Like the grave.' } },
    ],
  },
  {
    monopolyId: 'finance',
    monopolyName: 'Iron Vault',
    monopolyRationale: 'Money in. Money stays in.',
    brands: [
      { brandId: 'bank', realName: 'Bank of Brazil', chosen: { name: 'Banco', logo: 'Building with columns, classic', typography: 'Trustworthy serif, medium', color: '#1e3a8a', rationale: 'Money. Mostly gone.' } },
      { brandId: 'card-network', realName: 'Visa / Mastercard', chosen: { name: 'Swipex', logo: 'Swipe arrow, minimal', typography: 'Dynamic sans, regular', color: '#312e81', rationale: 'Swiping. Into debt.' } },
    ],
  },
  {
    monopolyId: 'media',
    monopolyName: 'Daily Leak',
    monopolyRationale: 'Truth is dead. We buried it.',
    brands: [
      { brandId: 'news-portal', realName: 'G1 / Globo', chosen: { name: 'Beacon', logo: 'Signal tower, minimal', typography: 'Editorial serif, medium', color: '#450a0a', rationale: 'Headlines. Mostly bad.' } },
      { brandId: 'forum', realName: 'ForumBR', chosen: { name: 'Plaza', logo: 'Square with people dots', typography: 'Open sans, medium', color: '#3b0764', rationale: 'Posts. Ignored.' } },
      { brandId: 'police-report', realName: 'B.O. App (generic)', chosen: { name: 'Reporta', logo: 'Clipboard with check, simple', typography: 'Official sans, medium', color: '#1e40af', rationale: 'Cases. Closed.' } },
    ],
  },
];
