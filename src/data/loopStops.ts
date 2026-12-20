import type { OfferingSlug } from './offerings'

export type LoopStop = {
  slug: OfferingSlug
  stop: string
  shortLabel: string
  who: string
  price: string
  value: string
  details: string[]
  includes: string[]
}

export const LOOP_STOPS: LoopStop[] = [
  {
    slug: 'consultations',
    stop: '01',
    shortLabel: '1-on-1 Coaching',
    who: 'Individuals, families, and older adults',
    price: '$75–$125 / session',
    value: 'Sit with a real person and walk through scams, banking, passwords, and Grok.',
    details: [
      'Paid personal cybersecurity and AI coaching in person, by phone, or by video.',
      'A family member can book the session, sit in, or set it up for a parent or grandparent.',
      'The $75–$125 rate and format are confirmed before the time is locked in.',
    ],
    includes: [
      'Scam texts, fake AI voices, and when to hang up',
      'Safe online banking and password basics',
      'What to try with Grok, and what never to paste',
    ],
  },
  {
    slug: 'smb-training',
    stop: '02',
    shortLabel: 'Custom SMB Training',
    who: 'Atlanta shops, offices, and local teams',
    price: 'Custom pricing',
    value: 'A program built around your computers, payments, staff, and the scams that hit that work.',
    details: [
      'Training is tailored to team size, tools, and workflows after a short intake.',
      'Focus can be phishing, general Cyber 101, AI / Grok workplace readiness, or a full custom program.',
      'Want a faster first step? Ask for a 15-minute Risk & Scope Call on the intake.',
    ],
    includes: [
      'Shop-specific intake for devices, staff, and payments',
      'Training focus that matches the work',
      'A custom proposal after Beltline Security reviews the setup',
    ],
  },
  {
    slug: 'staff-brief',
    stop: '03',
    shortLabel: '$99/mo Staff Brief',
    who: 'Teams that want a monthly kit they can forward',
    price: '$99 / month',
    value: 'Keep the whole staff current with a newsletter, flyer, huddle script, and legit checks.',
    details: [
      '$99/month or $990/year for teams up to 25 staff. Larger teams: $199/month.',
      'Each month you get a kit you can forward, print, huddle on, and keep on file.',
      'Useful when a shop wants ongoing coverage without building a full custom program first.',
    ],
    includes: [
      'Ready-to-forward staff newsletter and breakroom flyer',
      '5-minute huddle script plus sign-off log',
      'Monthly AI & Grok tip and up to 3 “Is This Legit?” checks',
    ],
  },
  {
    slug: 'workshops-specialists',
    stop: '04',
    shortLabel: 'Community Workshops',
    who: 'Churches, HOAs, senior centers, salons, and neighborhood groups',
    price: '~$750 in-person',
    value: 'A plain-English Cyber 101 + AI session brought to the room where people already gather.',
    details: [
      'About $750 for a standard in-person session. Larger rooms run $750–$1,500 flat.',
      'Certified Beltline Specialists lead the workshop in Atlanta rooms.',
      'Good for a church hall, HOA clubhouse, senior center, salon, barbershop, or neighborhood meeting.',
    ],
    includes: [
      'In-person Cyber 101 + AI workshop',
      'Flat pricing for the room and the lesson',
      'Local delivery in plain English',
    ],
  },
  {
    slug: 'atlanta-schools',
    stop: '05',
    shortLabel: 'Atlanta Cyber Schools',
    who: 'Learners who want a classroom, certificate, or degree path',
    price: 'Public program links',
    value: 'Verified Atlanta and Georgia programs if you want to keep going after Cyber 101.',
    details: [
      'These are outside programs, listed so Atlanta learners can find a classroom or certificate path.',
      'Start with Per Scholas Atlanta, Atlanta Technical College, Kennesaw State University CPE, or the Georgia directory.',
      'Beltline Security does not run those classrooms.',
    ],
    includes: [
      'Per Scholas Atlanta no-cost training',
      'Atlanta Technical College Cybersecurity AAS',
      'KSU CPE certificate and Georgia program directory',
    ],
  },
]
