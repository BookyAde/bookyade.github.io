export interface Role {
  period: string;
  title: string;
  org: string;
  kind: string;
  points: string[];
}

// Most recent first. Dates as confirmed by the portfolio owner.
export const experience: Role[] = [
  {
    period: 'September 2026 to present',
    title: 'Software Developer',
    org: 'Gurugeeks',
    kind: 'Team role',
    points: [
      'Develop across several modules of Exceed App, an existing Gurugeeks product, as a member of the development team.',
      'Rebuilt the product’s email structure and developed its CRM emailing system.',
      'Built the Exceed App landing page.',
    ],
  },
  {
    period: 'July to September 2026',
    title: 'Backend and Data Engineering',
    org: 'Buildit',
    kind: 'Engagement',
    points: ['Backend and data engineering work during a fixed-term engagement.'],
  },
  {
    period: 'From June 2026',
    title: 'Software Developer',
    org: 'Keystone Technologies',
    kind: 'Engagement',
    points: ['Designed and built Keystone OS end to end, from the local server and data model to the desktop clients.'],
  },
  {
    period: 'March 2026 to present',
    title: 'Chief Technology Officer',
    org: 'Organization of Marine Science Professionals (OMSP)',
    kind: 'Ongoing role',
    points: [
      'Sole technical professional, responsible for the public website, administrative system, forms, certificates, authentication and database infrastructure.',
    ],
  },
  {
    period: 'March 2026 to present',
    title: 'Independent Software Developer',
    org: 'Self-employed',
    kind: 'Independent practice',
    points: ['Software products, business systems and client engagements.'],
  },
  {
    period: '2023 to present',
    title: 'Data Analysis and GIS',
    org: 'Research and independent work',
    kind: 'Foundation',
    points: ['Geospatial and scientific data analysis, beginning with shoreline-change research on the Nigerian coast.'],
  },
];

export const skills = {
  delivered: {
    label: 'Used in delivered or live work',
    groups: [
      { name: 'Languages', items: ['JavaScript', 'TypeScript', 'Python', 'SQL'] },
      { name: 'Application', items: ['Node.js', 'Express.js', 'React', 'Next.js', 'FastAPI', 'Electron'] },
      { name: 'Data', items: ['PostgreSQL', 'SQLite', 'Supabase', 'Redis'] },
      { name: 'Practice', items: ['Git', 'Role-based access control', 'Queue and retry design', 'Double-entry accounting logic'] },
    ],
  },
  analysis: {
    label: 'Data and research',
    groups: [
      { name: 'Analysis', items: ['Data engineering and analytical workflows', 'Geospatial analysis', 'Shoreline-change analysis from satellite imagery', 'Scientific data analysis'] },
    ],
  },
  growing: {
    label: 'Working knowledge',
    groups: [{ name: 'Areas I use with less depth so far', items: ['CI/CD pipelines', 'Tailwind CSS'] }],
  },
};
