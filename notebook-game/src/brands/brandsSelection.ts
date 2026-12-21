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
    monopolyName: 'Legacy',
    monopolyRationale: 'Your data outlives you. Probably.',
    brands: [
      { brandId: 'computer-os', realName: 'Windows / macOS', chosen: { name: 'Legacy OS', logo: 'Sunburst circle, warm gradient', typography: 'Rounded sans, friendly, medium', color: '#f59e0b', rationale: 'Everything you left behind, right where you left it.' } },
      { brandId: 'mobile-os', realName: 'iOS / Android', chosen: { name: 'Legacy Mobile', logo: 'Rounded rectangle, soft corners', typography: 'Compact geometric sans, medium', color: '#0ea5e9', rationale: 'Always with you. Even after.' } },
      { brandId: 'browser', realName: 'Chrome', chosen: { name: 'Legacy Browser', logo: 'Stylized wing, horizontal', typography: 'Neo-grotesque, medium weight', color: '#3b82f6', rationale: 'Your history stays. You don\'t.' } },
      { brandId: 'email', realName: 'Gmail', chosen: { name: 'LeMail', logo: 'Envelope with rounded flap', typography: 'Friendly rounded sans, medium', color: '#ef4444', rationale: 'Unread forever.' } },
      { brandId: 'maps', realName: 'Google Maps', chosen: { name: 'Legacy Maps', logo: 'Compass rose, circular', typography: 'Humanist sans, regular', color: '#0ea5e9', rationale: 'Finds your way. And where you\'ve been.' } },
      { brandId: 'calendar', realName: 'Google Calendar', chosen: { name: 'Deadlines', logo: 'Clock face, minimal', typography: 'Compact grotesque, bold', color: '#8b5cf6', rationale: 'Every line ends somewhere.' } },
      { brandId: 'cloud', realName: 'Google Drive / Dropbox', chosen: { name: 'Legacy Cloud', logo: 'Cloud with box outline', typography: 'Light sans, regular', color: '#0ea5e9', rationale: 'Where files go when they die.' } },
      { brandId: 'search', realName: 'Google Search', chosen: { name: 'Search Party', logo: 'Magnifying glass, simple', typography: 'Clean sans, medium weight', color: '#2563eb', rationale: 'Someone is missing. Start looking.' } },
      { brandId: 'spreadsheet', realName: 'Excel', chosen: { name: 'Sheets', logo: 'Table cells, 2x2', typography: 'Technical sans, medium', color: '#22c55e', rationale: 'White sheets. Something underneath.' } },
      { brandId: 'calculator', realName: 'Generic calculator', chosen: { name: 'Calculator', logo: 'Number 7, stylized', typography: 'Tabular sans, medium', color: '#64748b', rationale: 'The numbers never lie. People do.' } },
      { brandId: 'files', realName: 'Generic file manager', chosen: { name: 'Files', logo: 'Folder with tab, simple', typography: 'Clean sans, medium', color: '#eab308', rationale: 'Case files, mostly.' } },
      { brandId: 'notes', realName: 'Generic notes', chosen: { name: 'Notes', logo: 'Squiggle line, loose', typography: 'Casual sans, regular', color: '#92400e', rationale: 'Someone always leaves one.' } },
      { brandId: 'terminal', realName: 'Generic terminal', chosen: { name: 'Terminal', logo: 'Screen with cursor', typography: 'Monospace, regular', color: '#374151', rationale: 'The condition is terminal.' } },
      { brandId: 'photos', realName: 'Google Photos', chosen: { name: 'Gallery', logo: 'Photo with torn corner', typography: 'Light sans, medium', color: '#881337', rationale: 'The last picture is always the hardest.' } },
    ],
  },
  {
    monopolyId: 'social',
    monopolyName: 'Glasshouse',
    monopolyRationale: 'Everyone can see in. Nobody can see out.',
    brands: [
      { brandId: 'messaging', realName: 'WhatsApp', chosen: { name: 'Chat', logo: 'Speech bubble, rounded', typography: 'Friendly rounded sans, medium', color: '#22c55e', rationale: 'Last seen: recently.' } },
      { brandId: 'photo-social', realName: 'Instagram', chosen: { name: 'Exposure', logo: 'Camera with rainbow ring', typography: 'Modern sans, medium', color: '#d946ef', rationale: 'Everyone wants it. Until it happens.' } },
      { brandId: 'general-social', realName: 'Facebook', chosen: { name: 'Friends', logo: 'Face outline, fading', typography: 'Warm sans, regular', color: '#1e40af', rationale: 'Everyone you know. Knew.' } },
      { brandId: 'microblog', realName: 'Twitter / X', chosen: { name: 'Posts', logo: 'Bird silhouette, minimal', typography: 'Sharp sans, bold', color: '#0ea5e9', rationale: 'Short. Public. Permanent.' } },
      { brandId: 'professional', realName: 'LinkedIn', chosen: { name: 'Careers', logo: 'Network nodes, connected', typography: 'Technical sans, medium', color: '#1d4ed8', rationale: 'Every career ends.' } },
      { brandId: 'dating', realName: 'Generic dating site', chosen: { name: 'Singles', logo: 'Heart with leaf, playful', typography: 'Soft rounded sans, medium', color: '#ec4899', rationale: 'Stay that way.' } },
    ],
  },
  {
    monopolyId: 'transport',
    monopolyName: 'Last Mile',
    monopolyRationale: 'Delivering while you sleep. Or do not.',
    brands: [
      { brandId: 'ride-hailing', realName: 'Uber', chosen: { name: 'Last Ride', logo: 'Hearse car, cross on the roof', typography: 'Clean sans, medium', color: '#E36A2C', rationale: 'Your final trip. On time.' } },
      { brandId: 'ride-hailing-alt', realName: '99', chosen: { name: 'Last Cab', logo: 'Meter crossed out at zero', typography: 'Playful sans, bold', color: '#E09A12', rationale: 'The meter is always running.' } },
      { brandId: 'food-delivery', realName: 'iFood', chosen: { name: 'Takeout', logo: 'Burger with a skull in the patty', typography: 'Appetizing rounded sans, bold', color: '#C5362B', rationale: 'We\'ll take you out. Of hunger.' } },
    ],
  },
  {
    monopolyId: 'finance',
    monopolyName: 'Estate',
    monopolyRationale: 'Money in. Money stays in.',
    brands: [
      { brandId: 'bank', realName: 'Bank of Brazil', chosen: { name: 'Estate Bank', logo: 'Building with columns, classic', typography: 'Trustworthy serif, medium', color: '#1e3a8a', rationale: 'Everything you own. Everything you leave.' } },
      { brandId: 'card-network', realName: 'Visa / Mastercard', chosen: { name: 'Debit', logo: 'Swipe arrow, minimal', typography: 'Dynamic sans, regular', color: '#312e81', rationale: 'Everyone owes something.' } },
    ],
  },
  {
    monopolyId: 'media',
    monopolyName: 'Daily Leak',
    monopolyRationale: 'Truth is dead. We buried it.',
    brands: [
      { brandId: 'news-portal', realName: 'G1 / Globo', chosen: { name: 'Headlines', logo: 'Signal tower, minimal', typography: 'Editorial serif, medium', color: '#450a0a', rationale: 'Bad news travels fast.' } },
      { brandId: 'forum', realName: 'ForumBR', chosen: { name: 'Forum', logo: 'Square with people dots', typography: 'Open sans, medium', color: '#3b0764', rationale: 'Anonymous. Supposedly.' } },
      { brandId: 'police-report', realName: 'B.O. App (generic)', chosen: { name: 'Report', logo: 'Clipboard with check, simple', typography: 'Official sans, medium', color: '#1e40af', rationale: 'File it. Forget it.' } },
    ],
  },
];
