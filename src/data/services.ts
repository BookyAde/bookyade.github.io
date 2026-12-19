import { mailto } from './site';

export interface ServiceCategory { num: string; name: string; summary: string; items: string[]; note?: string }
export interface ServiceGroup {
  id: string;
  name: string;
  short: string; // one line for cards
  intro: string;
  categories: ServiceCategory[];
  deliverables: string[];
  evidence: { label: string; href: string; what: string }[];
  cta: { label: string; href: string };
}

export const serviceGroups: ServiceGroup[] = [
  {
    id: 'web-products',
    name: 'Web and digital products',
    short: 'Websites, web applications, portals, SaaS and e-commerce.',
    intro:
      'A website presents your organisation to the public. A web application lets people do something: apply, book, pay, manage information or run a service. I build both, and the systems behind them.',
    categories: [
      {
        num: '01', name: 'Website design and development',
        summary: 'Professional websites for businesses, organisations, startups, professionals and institutions.',
        items: ['Corporate and business websites', 'Company profile and portfolio websites', 'Landing pages and campaign websites', 'Institutional and organisational websites', 'E-commerce and product websites', 'Website redesign, redevelopment and optimisation', 'Responsive, mobile-first builds'],
      },
      {
        num: '02', name: 'Web application development',
        summary: 'Interactive applications that help organisations deliver services, manage operations and serve their customers.',
        items: ['SaaS applications', 'Customer and client portals', 'Admin dashboards and management portals', 'Booking and appointment platforms', 'Membership and subscription platforms', 'Job, recruitment and opportunity platforms', 'E-learning and institutional platforms', 'Custom web-based business applications'],
      },
    ],
    deliverables: ['A responsive site or application, tested on phone and desktop', 'An admin area where your team manages content or data', 'Deployment to your hosting and domain', 'Handover notes so your team, or another developer, can carry on'],
    evidence: [
      { label: 'OMSP Institutional Platform', href: '/projects/omsp/', what: 'public website, application forms and admin platform' },
      { label: 'RoyalRide', href: '/projects/royalride/', what: 'company website and a staff admin panel for a ride-hailing service' },
    ],
    cta: { label: 'Build a website or web app', href: mailto('Project enquiry: website or web application') },
  },
  {
    id: 'business-systems',
    name: 'Business systems',
    short: 'Management software, POS, CRM, inventory and desktop systems.',
    intro:
      'Software that runs an organisation’s everyday operations: sales, stock, bookings, staff, customers and accounts, designed around how your teams actually work.',
    categories: [
      {
        num: '03', name: 'Business software and management systems',
        summary: 'Custom software for organisations that need to digitise, coordinate and manage their operations.',
        items: ['Business and enterprise management systems', 'POS and sales management', 'Inventory and stock management', 'Hotel and hospitality management', 'CRM and customer management', 'HR and employee management', 'Financial and operational management tools', 'Workflow and document management', 'Reporting and administrative systems'],
      },
      {
        num: '07', name: 'Desktop application development',
        summary: 'Desktop software for specialised workflows, including systems that must keep working offline.',
        items: ['Windows desktop applications', 'Electron-based applications', 'Offline-capable business software', 'Local database applications', 'Desktop administration tools', 'Desktop and web system integration', 'Maintenance of existing desktop applications'],
      },
    ],
    deliverables: ['A working system with staff roles and permissions', 'A data model that matches your operations', 'Reports your managers can use', 'Installation, training notes and support during roll-out'],
    evidence: [
      { label: 'Keystone OS', href: '/projects/keystone-os/', what: 'hospitality operations: POS, front desk, bookings, stores and accounting, running offline on a local network' },
      { label: 'Care Operations Platform', href: '/projects/care-operations-platform/', what: 'visit verification, shifts and messaging for a care agency' },
      { label: 'RoyalRide', href: '/projects/royalride/', what: 'ride-hailing operations: driver vetting, live SOS, complaints, finance, analytics and audit log' },
    ],
    cta: { label: 'Build a business system', href: mailto('Project enquiry: business system') },
  },
  {
    id: 'backend-data',
    name: 'Backend and data engineering',
    short: 'APIs, databases, data pipelines, analytics and dashboards.',
    intro:
      'The systems underneath applications: the APIs, databases and processing that keep data correct and moving, and the analysis that turns it into decisions.',
    categories: [
      {
        num: '04', name: 'Backend engineering and API development',
        summary: 'The services that power applications, manage data and connect software together.',
        items: ['Backend application development', 'REST API development and integration', 'Database design and management', 'Authentication and authorisation', 'Payment gateway integration', 'Third-party service integrations', 'Background processing and task queues', 'Monitoring and error handling', 'Backend optimisation and maintenance'],
      },
      {
        num: '05', name: 'Data engineering, analytics and visualisation',
        summary: 'Collecting, processing, structuring and understanding data for operational and research decisions.',
        items: ['Extract, transform and load (ETL) pipelines', 'Data cleaning and preparation', 'Database and data warehouse development', 'Data integration and processing pipelines', 'Exploratory and statistical analysis', 'Interactive dashboards and visualisation', 'Automated analytical reporting', 'Python and SQL data solutions'],
      },
    ],
    deliverables: ['Documented APIs and a clear database schema', 'Pipelines that handle failures and can be re-run', 'Dashboards or reports built on clean data', 'Code and notes your team can maintain'],
    evidence: [
      { label: 'SentinelStream', href: '/projects/sentinelstream/', what: 'event ingestion, queues, retries, dead-letter handling and replay' },
      { label: 'OMSP Institutional Platform', href: '/projects/omsp/', what: 'database, authentication and submission reporting' },
      { label: 'RoyalRide', href: '/projects/royalride/', what: 'FastAPI backend with server-set fares, a Paystack-funded wallet and about 1,470 tests' },
    ],
    cta: { label: 'Discuss a backend or data project', href: mailto('Project enquiry: backend or data engineering') },
  },
  {
    id: 'gis-research',
    name: 'GIS and research technology',
    short: 'Geospatial analysis, scientific data and research workflows.',
    intro:
      'Programming, spatial analysis and scientific data processing applied to environmental, geographical and research problems, from a marine science and technology background.',
    categories: [
      {
        num: '06', name: 'GIS, geospatial and scientific data solutions',
        summary: 'Spatial and scientific analysis for research teams, institutions and environmental projects.',
        items: ['GIS mapping and spatial analysis', 'Remote sensing data analysis', 'Shoreline change and coastal monitoring', 'Environmental and marine data analysis', 'Geospatial data visualisation', 'Scientific data processing in Python', 'Research data preparation and analytical workflows', 'Spatial reporting and mapping'],
        note: 'This covers software, data and analysis work. Field surveys and specialised geophysical services need survey equipment and partners, and are arranged case by case.',
      },
    ],
    deliverables: ['Maps and analysed datasets', 'Reusable scripts or notebooks', 'A written summary of methods and results'],
    evidence: [
      { label: 'Shoreline-change research', href: '/research/', what: 'co-authored study of the Bonny coastline, Rivers State' },
      { label: 'RoyalRide', href: '/projects/royalride/', what: 'service zones from Abia State boundaries, landmark search and road-distance fares' },
    ],
    cta: { label: 'Discuss a research project', href: mailto('Research collaboration enquiry') },
  },
  {
    id: 'automation-support',
    name: 'Automation, consulting and engineering support',
    short: 'Integration, process automation, technical planning and ongoing development.',
    intro:
      'Help beyond a single build: connecting your tools, removing repetitive manual work, planning a product properly and keeping existing software healthy.',
    categories: [
      {
        num: '08', name: 'Business process automation and systems integration',
        summary: 'Connecting applications and automating repetitive processes to cut manual work.',
        items: ['Workflow automation', 'Email and notification automation', 'Form and document processing', 'Certificate and report generation', 'CRM and business tool integrations', 'API-based system connections', 'Automated data synchronisation', 'Operational monitoring and event processing'],
      },
      {
        num: '09', name: 'Technical consulting and product development',
        summary: 'Turning business ideas and operational problems into technically sound products.',
        items: ['Technical feasibility assessments', 'Software requirements analysis', 'System architecture and technical planning', 'MVP planning and development', 'Audits of existing systems', 'Technical documentation', 'Technology selection and integration planning', 'Product development partnerships'],
      },
      {
        num: '10', name: 'Software maintenance and engineering support',
        summary: 'Support for existing software after its first release.',
        items: ['Bug investigation and resolution', 'Feature development and enhancements', 'Performance improvements', 'Backend and database maintenance', 'API maintenance and integration', 'Deployment and release support', 'Ongoing development retainers'],
      },
    ],
    deliverables: ['Automated workflows with clear failure alerts', 'Plans and architecture documents you can act on', 'Audit findings ranked by priority', 'Regular fixes and improvements on an agreed schedule'],
    evidence: [
      { label: 'OMSP Institutional Platform', href: '/projects/omsp/', what: 'automated email, form workflows and certificate generation' },
      { label: 'RoyalRide', href: '/projects/royalride/', what: 'ride-hailing platform: mobile app, backend, admin panel and website, built end to end' },
    ],
    cta: { label: 'Automate a process or discuss a project', href: mailto('Project enquiry: automation, consulting or support') },
  },
];

export const engagementModels = [
  { name: 'Full project delivery', text: 'I take a product from requirements to release.' },
  { name: 'A defined part of a larger project', text: 'Frontend, backend, database, APIs or integrations, inside your existing team.' },
  { name: 'Short-term contract', text: 'A fixed piece of work with a clear scope and end date.' },
  { name: 'Technical partnership', text: 'Ongoing product development alongside founders.' },
  { name: 'Ongoing retainer', text: 'Regular maintenance, fixes and improvements.' },
];
