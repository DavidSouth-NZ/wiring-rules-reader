// Endorsed registration classes (EWRB, 2025 Registration Notice). Workers can hold more than one.
// Each endorsement gets its own shelf of PDFs in the app; these entries only describe the area and
// point to the free documents EWRB names. Standards (AS/NZS …) must be bought from Standards NZ.
// To add an endorsement, add an object here (id must be unique and never change).

export const ENDORSEMENTS_UPDATED = 'December 2026';

export const ENDORSEMENTS = [
  {
    id: 'mpg',
    name: 'Mains Parallel Generation Systems',
    short: 'MPG',
    color: '#E0A100',
    scope: 'Prescribed electrical work on generation that runs in parallel with the mains supply, for example grid-connected solar PV, batteries and inverters. Stand-alone (off-grid) systems that never run in parallel with the mains are not included.',
    docs: [
      { label: 'Electricity (Safety) Regulations 2010, regulation 4 (definitions)', url: 'https://www.legislation.govt.nz/regulation/public/2010/0036/latest/DLM2763510.html' }
    ],
    suggest: 'Commonly used for this work: AS/NZS 4777.1 (inverter installation), AS/NZS 5033 (PV arrays) and AS/NZS 5139 (battery systems).'
  },
  {
    id: 'hazardous',
    name: 'Hazardous Areas',
    short: 'HA',
    color: '#D9480F',
    scope: 'Work in areas where an explosive gas or dust atmosphere may be present, for example fuel dispensing, spray painting, chemical plants, dry cleaning, grain handling and milk powder processing.',
    docs: [
      { label: 'Electricity (Safety) Regulations 2010, regulation 4 (definitions)', url: 'https://www.legislation.govt.nz/regulation/public/2010/0036/latest/DLM2763508.html' }
    ],
    suggest: 'EWRB names the AS/NZS 60079 series, including 60079.0. Commonly used: 60079.10 (area classification), 60079.14 (design and installation) and 60079.17 (inspection and maintenance).'
  },
  {
    id: 'cardiac',
    name: 'Medical Cardiac Protected Areas',
    short: 'Cardiac',
    color: '#C2255C',
    scope: 'Work in patient treatment areas classified as cardiac-protected electrical areas under AS/NZS 3003, for example cardiac catheter labs, cardiac surgery theatres and cardiac intensive care units.',
    docs: [],
    suggest: 'EWRB names AS/NZS 3003 (electrical installations in patient areas).'
  },
  {
    id: 'mining',
    name: 'Mining Operations',
    short: 'Mining',
    color: '#5C7080',
    scope: 'Work at a mining operation, which can include extracting coal and minerals where extraction happens. Quarrying and alluvial mining operations are not included.',
    docs: [
      { label: 'Health and Safety at Work Act 2015, Schedule 3 clause 2', url: 'https://www.legislation.govt.nz/act/public/2015/0070/latest/DLM5977418.html' }
    ],
    suggest: 'Also relevant: the Health and Safety at Work (Mining Operations and Quarrying Operations) Regulations 2016.'
  },
  {
    id: 'supervision',
    name: 'Supervision (more than 2 people)',
    short: 'Supervision',
    color: '#2F9E44',
    scope: 'Supervising more than two people at one time doing prescribed electrical work, including trainees, people working under supervision, and licensed workers working outside their limits. Electrical Inspectors don’t need this endorsement.',
    docs: [
      { label: 'EWRB Supervision companion guide (free PDF, download then add it here)', url: 'https://www.ewrb.govt.nz/assets/documents/rules-of-the-board/supervision-companion-guide.pdf' },
      { label: 'Electricity Act 1992, section 76 (supervision)', url: 'https://www.legislation.govt.nz/act/public/1992/0122/latest/DLM282869.html' }
    ],
    suggest: ''
  }
];

export const ENDORSEMENT_SOURCES = [
  { label: 'EWRB: What the endorsed areas cover', url: 'https://www.ewrb.govt.nz/registration/endorsed-class-of-registration/what-the-endorsed-areas-cover/' },
  { label: 'EWRB: Check if you need an endorsed registration class', url: 'https://www.ewrb.govt.nz/registration/changes-to-electrical-worker-registration/how-to-determine-if-you-need-a-new-endorsed-registration-class/' }
];
