/**
 * Singles candidates for the Glasshouse web app demo. `likesYou` decides
 * whether liking the card becomes a match (the mutual-like rule).
 */

export interface MatchaCandidate {
  id: string;
  name: string;
  age: number;
  /** Distance line, e.g. "2 km away · Palm Street". */
  distance: string;
  bio: string;
  interests: string[];
  /** Gradient stops standing in for the profile photograph. */
  gradient: [string, string];
  likesYou: boolean;
}

export const MATCHA_CANDIDATES: MatchaCandidate[] = [
  {
    id: 'ma1',
    name: 'Clara',
    age: 29,
    distance: '800 m away · Palm Street',
    bio: 'Photographer. I shoot through glass at noon. Everything here is visible, which I take as a compliment.',
    interests: ['photography', 'old buildings', 'film cameras'],
    gradient: ['#ec4899', '#d946ef'],
    likesYou: true,
  },
  {
    id: 'ma2',
    name: 'Tomas',
    age: 34,
    distance: '3 km away · Central',
    bio: 'Consultant by day, somewhere quieter by night. Looking for a conversation that stays a conversation.',
    interests: ['chess', 'paper contracts', 'early mornings'],
    gradient: ['#0ea5e9', '#2563eb'],
    likesYou: false,
  },
  {
    id: 'ma3',
    name: 'Ines',
    age: 27,
    distance: '1.2 km away · same building, probably',
    bio: 'I can see your corridor light is on. I am the neighbour who notices these things.',
    interests: ['noticing', 'elevators', 'long walks'],
    gradient: ['#f59e0b', '#ec4899'],
    likesYou: true,
  },
  {
    id: 'ma4',
    name: 'Rui',
    age: 31,
    distance: '5 km away · across town',
    bio: 'Matches rarely, says my profile. The one time it works, it works properly. So: hello.',
    interests: ['cooking', 'second-hand bookshops'],
    gradient: ['#16a34a', '#84cc16'],
    likesYou: false,
  },
];
