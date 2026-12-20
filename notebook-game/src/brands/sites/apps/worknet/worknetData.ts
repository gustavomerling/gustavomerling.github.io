/**
 * Worknet content for the Glasshouse web app demo: the professional room
 * of the house — profile, suggested people and open roles.
 */

export interface WorknetJob {
  id: string;
  title: string;
  company: string;
  location: string;
  type: string;
  posted: string;
}

export interface WorknetPerson {
  id: string;
  name: string;
  headline: string;
  mutual: string;
}

export const WORKNET_JOBS: WorknetJob[] = [
  {
    id: 'j1',
    title: 'Consultant, contracts',
    company: 'Salles Consulting',
    location: 'Central Office · hybrid',
    type: 'Full-time',
    posted: '2d ago',
  },
  {
    id: 'j2',
    title: 'Photographer, interiors',
    company: 'Glasshouse Studio',
    location: 'Studio loft · on-site',
    type: 'Contract',
    posted: '5h ago',
  },
  {
    id: 'j3',
    title: 'Building caretaker, nights',
    company: 'Palm Street Residences',
    location: 'Palm Street · on-site',
    type: 'Part-time',
    posted: '1d ago',
  },
];

export const WORKNET_PEOPLE: WorknetPerson[] = [
  { id: 'w1', name: 'Henrique Salles', headline: 'Partner at Salles Consulting', mutual: '14 mutual connections' },
  { id: 'w2', name: 'Marina', headline: 'Contracts, files and difficult conversations', mutual: '31 mutual connections' },
  { id: 'w3', name: 'Clara', headline: 'Interior photographer, shot through glass', mutual: '8 mutual connections' },
];
