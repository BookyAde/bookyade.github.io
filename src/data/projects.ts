import type { ImageMetadata } from 'astro';
import ksDash from '../assets/work/keystone-os/keystone-admin-dashboard.png';
import ksServer from '../assets/work/keystone-os/keystone-server-window.png';
import omspHome from '../assets/work/omsp/omsp-public-home.png';
import omspAdmin from '../assets/work/omsp/omsp-admin-dashboard.png';
import omspForm from '../assets/work/omsp/omsp-membership-form.png';
import ssDash from '../assets/work/sentinelstream/sentinelstream-dashboard.png';
import ssFeed from '../assets/work/sentinelstream/sentinelstream-event-feed.png';
import careOverview from '../assets/work/care-operations-platform/care-platform-overview.png';
import careAlerts from '../assets/work/care-operations-platform/care-platform-alerts.png';
import rideHome from '../assets/work/royalride/ride-prototype-home.png';
import rideRole from '../assets/work/royalride/ride-prototype-choose-role.png';
import rideWallet from '../assets/work/royalride/ride-prototype-wallet.png';
import rideSite from '../assets/work/royalride/royalride-website-home.png';

export interface Shot {
  src: ImageMetadata;
  alt: string;
  caption: string;
  device?: 'desktop' | 'mobile';
}

export interface Project {
  slug: string;
  name: string;
  kicker: string; // short category line
  role: string;
  period: string;
  status: string;
  summary: string;
  context: string[];
  contributions: { heading: string; items: string[] };
  capabilities: string[];
  stack: string[];
  note?: string;
  links?: { label: string; href: string }[];
  shots: Shot[];
  featured: boolean;
  /** Only for structure stated in the project's own source and description. */
  architecture?: Architecture;
}

export interface ArchStep { name: string; detail: string }
export interface Architecture {
  heading: string;
  rows: { label: string; steps: ArchStep[] }[];
  note: string;
}

export const projects: Project[] = [
  {
    slug: 'keystone-os',
    name: 'Keystone OS',
    kicker: 'Business and hospitality operations platform',
    role: 'Software Developer: designed and built end to end',
    period: 'Keystone Technologies engagement, from June 2026',
    status: 'Tested on site with a hotel client',
    summary:
      'A desktop operations platform that brings point of sale, kitchen, front desk, bookings, stores and accounting into one system that runs on an organisation’s own local network.',
    context: [
      'Hotels and similar businesses often run each department on a separate tool, or on paper, which makes daily reconciliation slow and unreliable. Keystone OS was designed as a single operational system that keeps working on site, even when the internet connection does not.',
      'I designed the product end to end and engineered both the local server and the desktop clients that staff use at front desk, outlet and back office terminals.',
    ],
    contributions: {
      heading: 'What I designed and built',
      items: [
        'Product design across front desk, room and hall bookings, housekeeping, attendance, POS outlets, kitchen operations, store requisitions, billing and accounting.',
        'A host application that runs a local Express server with an SQLite database (Drizzle ORM) and a schema of more than forty tables.',
        'Electron and React desktop clients that connect to the host over the local network, with real-time updates over WebSockets.',
        'Double-entry accounting, role-based access control and staff clock-in.',
        'Backup to cloud storage, plus licence check-in against Supabase edge functions and a Next.js licence and accounts dashboard.',
      ],
    },
    capabilities: [
      'Runs fully on a local network, so terminals keep working without internet access',
      'Department modules share one data model rather than separate tools',
      'Accounting entries follow double-entry rules',
      'Access is controlled by staff role',
    ],
    architecture: {
      heading: 'How the system fits together',
      rows: [
        { label: 'On site, over the local network', steps: [
          { name: 'Desktop terminals', detail: 'Electron and React clients at front desk, outlets and back office' },
          { name: 'Local network', detail: 'Real-time updates over WebSockets' },
          { name: 'Host application', detail: 'Local Express server' },
          { name: 'Database', detail: 'SQLite with Drizzle ORM, more than forty tables' },
        ] },
        { label: 'Online, when a connection is available', steps: [
          { name: 'Cloud backup', detail: 'Copies of the data to cloud storage' },
          { name: 'Licence check-in', detail: 'Supabase edge functions' },
          { name: 'Licence dashboard', detail: 'Next.js accounts and licence management' },
        ] },
      ],
      note: 'Simplified from the components described above. Daily operations run on the local network; the online services handle backup and licensing.',
    },
    stack: ['Electron', 'React', 'Node.js', 'Express.js', 'SQLite', 'Drizzle ORM', 'WebSockets', 'Next.js', 'Supabase'],
    note: 'Screenshots were taken in test mode. The client organisation’s name, staff names and network addresses have been withheld.',
    shots: [
      {
        src: ksDash,
        alt: 'Keystone OS admin dashboard with sections for front desk, point of sale, accounting and staff, and a sidebar listing reservations, housekeeping, POS, requisitions, billing and accounting',
        caption: 'Admin dashboard in test mode. Client and staff names withheld.',
        device: 'desktop',
      },
      {
        src: ksServer,
        alt: 'Keystone OS server window showing that the server is running, the port terminals connect to, and an instruction to keep the window open',
        caption: 'Host server window that other terminals connect to. Network address withheld.',
        device: 'desktop',
      },
    ],
    featured: true,
  },
  {
    slug: 'omsp',
    name: 'OMSP Institutional Platform',
    kicker: 'Membership, programmes and certification platform',
    role: 'Chief Technology Officer and sole technical professional',
    period: 'March 2026 to present',
    status: 'Live and in use',
    summary:
      'The public website and administrative platform of the Organization of Marine Science Professionals, covering applications, events, communications and verifiable certificates.',
    context: [
      'OMSP connects marine science students and professionals across institutions. It needed a credible public presence and an administrative system that a small volunteer team could run without technical help.',
      'As CTO I am the only technical professional on the platform. I am responsible for its architecture, implementation, data and day-to-day technical decisions.',
    ],
    contributions: {
      heading: 'My technical responsibilities',
      items: [
        'The public website, including programmes, events, opportunities, partners, contact, and privacy and cookie consent.',
        'The administrative system: dashboard, forms, submissions, events, gallery, broadcasts, team, contacts, sponsors and certificates.',
        'A dynamic form builder that publishes multi-step application forms, with AI-assisted form drafting and submission review.',
        'Certificate generation as PDF with QR-code verification and expiry and revocation states.',
        'Authentication, the PostgreSQL database on Supabase, and transactional email delivery.',
      ],
    },
    capabilities: [
      'Programme teams publish new application forms without code changes',
      'Submissions are collected, reviewed and reported from one dashboard',
      'Issued certificates can be verified by anyone through a QR code',
    ],
    stack: ['Next.js', 'TypeScript', 'Supabase', 'PostgreSQL', 'react-pdf', 'Brevo', 'Gemini API'],
    note: 'The administrative screenshot is from July 2026. Account details and a development test entry have been withheld.',
    links: [{ label: 'Visit omspglobal.org', href: 'https://www.omspglobal.org' }],
    shots: [
      {
        src: omspHome,
        alt: 'OMSP public website home page with the headline Advancing Ocean Science One Professional at a Time and buttons to explore opportunities or read about OMSP',
        caption: 'Public website home page, captured December 2026.',
        device: 'desktop',
      },
      {
        src: omspAdmin,
        alt: 'OMSP admin dashboard showing totals for forms, submissions, events and messages, a thirty-day submissions trend chart, submissions per form and submissions by country',
        caption: 'Administrative dashboard, July 2026. Account details withheld.',
        device: 'desktop',
      },
      {
        src: omspForm,
        alt: 'OMSP membership application form, step one of three, with a progress indicator and numbered fields',
        caption: 'A multi-step application form published from the form builder.',
        device: 'desktop',
      },
    ],
    featured: true,
  },
  {
    slug: 'sentinelstream',
    name: 'SentinelStream',
    kicker: 'Event ingestion and processing system',
    role: 'Independent project: designed and built',
    period: '2026',
    status: 'Runs locally. Not a hosted service.',
    summary:
      'A locally run system that ingests application events, queues and processes them with retries, routes failures to a dead-letter queue and lets an operator replay them.',
    context: [
      'Event pipelines fail in quiet ways: a malformed payload or an unavailable dependency can lose data without anyone noticing. I built SentinelStream to work through those failure paths deliberately, from ingestion to recovery.',
      'It runs on my own machine. It has been exercised with real page-view and navigation events sent from the OMSP website.',
    ],
    contributions: {
      heading: 'Engineering capabilities',
      items: [
        'An HTTP ingestion API with workspace-scoped API keys.',
        'Events stored in PostgreSQL and queued through Redis for a background worker.',
        'Retries with backoff, then dead-letter handling for events that keep failing.',
        'Replay of dead-lettered events once the cause is fixed.',
        'Event priority levels, with filtering by status, priority and type.',
        'An operator dashboard with overview, event feed, dead-letter queue, ingest, API keys and health views.',
      ],
    },
    capabilities: [
      'Failed events are kept and can be replayed rather than lost',
      'Queue and dead-letter depth are visible at a glance',
      'Each workspace sends events with its own API key',
    ],
    architecture: {
      heading: 'How an event moves through the system',
      rows: [
        { label: 'Normal path', steps: [
          { name: 'Application', detail: 'Sends events, for example page views from the OMSP website' },
          { name: 'Ingestion API', detail: 'FastAPI, with workspace-scoped API keys' },
          { name: 'Store', detail: 'Events saved in PostgreSQL' },
          { name: 'Queue', detail: 'Redis, feeding a background worker' },
          { name: 'Worker', detail: 'Processes each event' },
        ] },
        { label: 'When processing fails', steps: [
          { name: 'Retry', detail: 'Tried again with backoff' },
          { name: 'Dead-letter queue', detail: 'Events that keep failing are kept, not lost' },
          { name: 'Replay', detail: 'An operator sends them back to the queue once the cause is fixed' },
        ] },
      ],
      note: 'Simplified from the components described above. The operator dashboard shows each stage, including queue and dead-letter depth.',
    },
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'Redis', 'JavaScript'],
    note: 'SentinelStream runs locally and is not deployed as a public or cloud service.',
    shots: [
      {
        src: ssDash,
        alt: 'SentinelStream overview showing total events, processed and failed per hour, queue depth, dead-letter depth, throughput, status breakdown, event types, queue depths and an activity log',
        caption: 'Operator overview while running locally.',
        device: 'desktop',
      },
      {
        src: ssFeed,
        alt: 'SentinelStream event feed listing events with time, type, source, priority and status, with filters for status, priority and type',
        caption: 'Event feed with status, priority and type filters.',
        device: 'desktop',
      },
    ],
    featured: true,
  },
  {
    slug: 'royalride',
    name: 'RoyalRide',
    kicker: 'Ride-hailing service, designed and built end to end',
    role: 'Technical lead: designed and built end to end',
    period: '2026',
    status: 'Early access in Aba',
    summary:
      'A ride-hailing service for keke and car rides in Aba, Abia State, with the fare shown before booking and payment from an in-app wallet. As technical lead for the Royal Ride firm, I designed and built it end to end.',
    context: [
      'Royal Ride is a ride-hailing service starting in Aba. I am the technical lead for the firm, and I designed and built the product end to end on my own.',
      'I built the company’s public website, royalride.tech. It explains the service to riders and vehicle owners in Aba, covers safety and the wallet, and invites early-access enquiries by email.',
      'This portfolio also shows an interactive interface prototype of the rider app, published in this site’s repository under the working name Wayfare.',
    ],
    contributions: {
      heading: 'What I built',
      items: [
        'The royalride.tech website, with pages for riders, vehicle owners, safety, an FAQ and legal policies.',
        'An onboarding flow with phone or email sign-up, one-time-code verification and a choice between riding and listing a keke.',
        'Address, notification, location, passcode and biometric setup steps.',
        'A rider dashboard with Home, Activity, Wallet and Account sections that share one wallet state.',
      ],
    },
    capabilities: [
      'A live public website for the company',
      'Clickable end-to-end prototype walkthrough rather than static mock-ups',
      'Separate paths for riders and keke owners from the first screens',
    ],
    stack: ['React', 'Tailwind CSS'],
    note: 'The website screenshot was taken from the live site on 19 December 2026. The prototype screens show interface design, not the production system.',
    links: [
      { label: 'Visit royalride.tech', href: 'https://royalride.tech/' },
      { label: 'Open the interactive prototype', href: '/rride/' },
    ],
    shots: [
      {
        src: rideSite,
        alt: 'RoyalRide website home page with the headline Keke and car rides in Aba, with the fare shown before you book, a street photo of Aba and a phone showing the booking screen',
        caption: 'The royalride.tech website, home page.',
        device: 'desktop',
      },
      {
        src: rideHome,
        alt: 'Rider app prototype home screen with a map, destination shortcuts for market, school, work and errands, a prompt to fund the wallet and a Where to search box',
        caption: 'Prototype: rider home screen.',
        device: 'mobile',
      },
      {
        src: rideRole,
        alt: 'Rider app prototype onboarding screen asking How will you use Wayfare, with options I want to ride and I own a keke',
        caption: 'Prototype: choosing a role during onboarding.',
        device: 'mobile',
      },
      {
        src: rideWallet,
        alt: 'Rider app prototype wallet screen with a balance card, fund wallet button, promo code entry and a transaction list',
        caption: 'Prototype: wallet and transactions.',
        device: 'mobile',
      },
    ],
    featured: false,
  },
  {
    slug: 'care-operations-platform',
    name: 'Care Operations Platform',
    kicker: 'Client project for a home-care agency (anonymised)',
    role: 'Developer on a client engagement',
    period: '2026',
    status: 'Delivered. Client-owned codebase.',
    summary:
      'An operations platform for a home-care agency that records when care visits start and end, who delivered them and what happened, so that the agency can evidence the care it provides.',
    context: [
      'Care agencies need dependable records of every visit for regulators, families and payroll. This engagement replaced manual confirmation with system records captured at the point of care.',
      'The client and its brand are not named here, and every person shown in the screens has been removed.',
    ],
    contributions: {
      heading: 'Scope of the work',
      items: [
        'Visit check-in and check-out tagged with GPS location.',
        'Role-based access across an administrator app and a worker app delivered as a progressive web app.',
        'Shift management and two-way messaging between administrators and workers.',
        'An administrator interface design covering verification status, late and missed visits, and location alerts.',
      ],
    },
    capabilities: [
      'Administrators see verified, late and missed visits in one view',
      'Workers use a lightweight web app instead of a native install',
    ],
    stack: ['FastAPI', 'Next.js', 'PostgreSQL', 'Supabase', 'PWA'],
    note: 'Screens come from the administrator interface prototype. Names, client details and branding have been removed.',
    shots: [
      {
        src: careOverview,
        alt: 'Care platform administrator overview on a phone, showing verified check-ins today, workers active now, compliance rate, shifts today, flagged visits and a live list with names removed',
        caption: 'Administrator overview. People and branding removed.',
        device: 'mobile',
      },
      {
        src: careAlerts,
        alt: 'Care platform alerts screen on a phone showing unresolved alerts for a missed check-in with no GPS signal and a check-in outside the visit geofence, with names removed',
        caption: 'Alerts for missed and out-of-range check-ins. People removed.',
        device: 'mobile',
      },
    ],
    featured: false,
  },
];

export const featured = projects.filter((p) => p.featured);
