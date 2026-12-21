import { getBrandInfo } from '../../brands/brandLookup';

// Sample data for source apps on the notebook (Legacy Maps, Gallery, Estate Bank, Last Ride).

export interface SourceItem {
  title: string;
  meta?: string;
  lines?: string[];
}

export interface SourceAppData {
  brandId: string;
  title: string;
  accent: string;
  intro: string;
  sections: { title: string; items: SourceItem[] }[];
}

function accentOf(brandId: string, fallback: string) {
  return getBrandInfo(brandId)?.palette[2] ?? getBrandInfo(brandId)?.color ?? fallback;
}

export const SOURCE_APPS: Record<string, SourceAppData> = {
  maps: {
    brandId: 'maps',
    title: 'Legacy Maps',
    accent: accentOf('maps', '#0ea5e9'),
    intro: 'Places and timeline.',
    sections: [
      {
        title: 'Timeline',
        items: [
          { title: 'Palm Street, 120', meta: '03/14 — 23:14 to 23:47', lines: ['Stayed 33 minutes', 'Last recorded location'] },
          { title: 'Central Office', meta: '03/13 — 21:00', lines: ['Stayed 1h'] },
          { title: 'Baixa Hotel', meta: '03/12 — 22:10', lines: ['Stayed 20 min'] },
        ],
      },
      {
        title: 'Saved places',
        items: [
          { title: 'Vale Farm', meta: 'Favorite' },
          { title: 'International Airport', meta: 'Favorite' },
          { title: 'Baixa Hotel', meta: 'Favorite' },
          { title: 'Central Office', meta: 'Favorite' },
        ],
      },
      {
        title: 'Recent searches',
        items: [
          { title: '"parking near downtown"' },
          { title: '"how to get to the airport"' },
          { title: '"Palm Street"' },
        ],
      },
    ],
  },
  photos: {
    brandId: 'photos',
    title: 'Gallery',
    accent: accentOf('photos', '#e11d48'),
    intro: 'Device gallery.',
    sections: [
      {
        title: 'Album: Recent',
        items: [
          { title: 'IMG_4821.jpg', meta: '03/14 — 23:14', lines: ['Metadata: 23:14 · GPS 40.7128, -74.0060', 'Last photo taken on this device'] },
          { title: 'IMG_4820.jpg', meta: '03/14 — 21:00', lines: ['Metadata: 21:00 · no GPS'] },
          { title: 'IMG_4819.jpg', meta: '03/12 — 18:30', lines: ['Metadata: 18:30 · GPS 38.7223, -9.1393'] },
        ],
      },
      {
        title: 'Album: Screenshots',
        items: [
          { title: 'Screenshot_0314.png', meta: '03/14', lines: ['Chat conversation open'] },
          { title: 'Screenshot_0313.png', meta: '03/13', lines: ['Estate Bank email open'] },
        ],
      },
    ],
  },
  bank: {
    brandId: 'bank',
    title: 'Estate Bank',
    accent: accentOf('bank', '#1e3a8a'),
    intro: 'Account and statement.',
    sections: [
      {
        title: 'Checking account',
        items: [
          { title: 'Balance', meta: 'R$ 3,214.80', lines: ['Branch 1234 · Account 56789-0'] },
        ],
      },
      {
        title: 'Statement (last 30 days)',
        items: [
          { title: '03/14 — Instant sent', meta: 'R$ 15,400.00', lines: ['To: Henrique Salles'] },
          { title: '03/12 — Debit purchase', meta: 'R$ 420.00', lines: ['Baixa Hotel'] },
          { title: '03/10 — Wire sent', meta: 'R$ 8,750.00', lines: ['To: Henrique Salles'] },
          { title: '03/09 — Salary', meta: 'R$ 4,100.00', lines: ['Deposit'] },
        ],
      },
    ],
  },
  rides: {
    brandId: 'ride-hailing',
    title: 'Last Ride',
    accent: accentOf('ride-hailing', '#e36a2c'),
    intro: 'Trip history.',
    sections: [
      {
        title: 'Your trips',
        items: [
          { title: '03/14, 23:52 — International Airport → Departure Terminal', meta: 'R$ 47.20 · 22 min' },
          { title: '03/12, 22:10 — Central Office → Palm Street, 120', meta: 'R$ 18.90 · 11 min' },
        ],
      },
      {
        title: 'Payment',
        items: [{ title: 'Card ending 4821', meta: 'Debit' }],
      },
      {
        title: 'Final destination',
        items: [{ title: 'Departure Terminal', meta: 'Confirmed' }],
      },
    ],
  },
};
