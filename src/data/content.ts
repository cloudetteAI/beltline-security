import type {
  MagnifyItem,
  NetworkPlan,
  SessionType,
  StaffBriefPlan,
  TrainingFocus,
  WorkshopVenue,
} from '../types'

export const NEIGHBORHOODS = [
  'Downtown',
  'Midtown',
  'Old Fourth Ward',
  'Inman Park',
  'Virginia-Highland',
  'Poncey-Highland',
  'Cabbagetown',
  'Reynoldstown',
  'Edgewood',
  'Kirkwood',
  'East Atlanta',
  'Grant Park',
  'Summerhill',
  'Peoplestown',
  'Mechanicsville',
  'Pittsburgh',
  'West End',
  'Westview',
  'Cascade',
  'Vine City',
  'English Avenue',
  'Bankhead / Historic Westside',
  'Grove Park',
  'Buckhead',
  'Decatur area',
  'East Point',
  'College Park',
  'Other Atlanta neighborhood',
] as const

export const TRAINING_FOCUS: Array<{ id: TrainingFocus; label: string }> = [
  { id: 'phishing', label: 'Phishing' },
  { id: 'general', label: 'General Cyber 101' },
  { id: 'ai-grok', label: 'AI / Grok workplace readiness' },
  { id: 'custom', label: 'Full custom program' },
]

export const SESSION_OPTIONS: Array<{
  id: SessionType
  title: string
  badge: string
  summary: string
}> = [
  {
    id: 'free-senior',
    title: 'Free 30-Minute Senior Cyber Check-In (65+)',
    badge: 'First check-in free',
    summary:
      'A friendly 30-minute check-in for anyone 65+, or a family member booking for them. Strict 30-minute cap. Paid follow-ups are available if you want more time.',
  },
  {
    id: 'paid-followup',
    title: 'Paid Follow-Up Cyber Session',
    badge: 'Paid follow-up',
    summary:
      'If the free check-in helped and you want more time, we schedule a paid follow-up. We confirm the rate before anything is booked.',
  },
  {
    id: 'paid-ai',
    title: 'Paid 1-on-1 Personal AI & Cyber Coaching',
    badge: '$75–$125 / session',
    summary:
      'Plain-English help with AI tools, newsbots, and Grok — in person, by phone, or by video. $75–$125 per session, confirmed before we lock the time.',
  },
]

export const NETWORK_PLANS: Array<{ id: NetworkPlan; label: string; price: string }> = [
  { id: 'monthly', label: 'Monthly', price: '$10 / month' },
  { id: 'yearly', label: 'Yearly', price: '$99 / year' },
]

export const STAFF_BRIEF_PLANS: Array<{
  id: StaffBriefPlan
  label: string
  price: string
  detail: string
}> = [
  {
    id: 'monthly',
    label: 'Teams up to 25 · monthly',
    price: '$99 / month',
    detail: 'Ready-to-forward staff brief, huddle script, AI tip, and Is This Legit? checks.',
  },
  {
    id: 'yearly',
    label: 'Teams up to 25 · yearly',
    price: '$990 / year',
    detail: 'Two months free. Same monthly kit, billed once a year.',
  },
  {
    id: 'monthly-large',
    label: 'Larger teams · monthly',
    price: '$199 / month',
    detail: 'Same Staff Brief Membership for teams larger than 25.',
  },
]

export const WORKSHOP_VENUES: Array<{ id: WorkshopVenue; label: string }> = [
  { id: 'church', label: 'Church' },
  { id: 'hoa', label: 'HOA' },
  { id: 'senior-center', label: 'Senior center' },
  { id: 'salon', label: 'Salon or barbershop' },
  { id: 'neighborhood', label: 'Neighborhood group' },
  { id: 'other', label: 'Other community group' },
]

export const NETWORK_TOPICS = [
  'Scam texts and calls',
  'Fake bank, utility, and company messages',
  'Online banking safety',
  'Passwords and account lockouts',
  'AI tools, Grok, and newsbots',
  'Helping a parent or grandparent',
  'Small business basics',
] as const

export const CYBER_101_CARDS: MagnifyItem[] = [
  {
    id: 'smishing',
    kicker: 'Cyber 101 · Texts',
    title: "Don't click shady text links",
    body: [
      'If a text says your package is stuck, your bank froze the card, or MARTA needs a fee, stop. Real companies do not ask you to tap a random link to "verify" your account.',
      'Look at the number. Look at the spelling. If it feels rushed, it is probably a rush job. Call the company using the number on your card or bill — not the number in the text.',
      'Fake MARTA fees, fake delivery holds, and fake bank lockouts hit Atlanta phones every week. Pause. Check. Then call a number you already trust.',
    ],
    footer: 'Smishing is just phishing that showed up as a text.',
  },
  {
    id: 'mail',
    kicker: 'Cyber 101 · Mailbox',
    title: 'Fraud still comes in the mailbox',
    body: [
      'Not every scam is digital. Fake invoices, fake jury duty notices, fake "you won" letters, and lookalike bills still land in Atlanta mailboxes.',
      'Check the return address. Check whether you actually have an account with that company. If a letter pressures you to pay today with a gift card, wire, or crypto, it is a scam.',
      'When in doubt, put the letter down and call a person you trust — or bring it to a Beltline Security session.',
    ],
  },
  {
    id: 'fake-orgs',
    kicker: 'Cyber 101 · Phone & email',
    title: 'Fake bank, utility, and company scams',
    body: [
      'Scammers love names people already trust: Georgia Power, a bank, Amazon, the IRS, a church office, a grandson in trouble.',
      'Hang up. Look up the real number yourself. A real bank will not ask you to move money to "keep it safe." A real utility will not demand payment by gift card.',
      'AI voice clones make the grandparent scam sound more real. The rule stays the same: hang up and call back on a number you already know.',
    ],
  },
  {
    id: 'ai-hook',
    kicker: '* + AI',
    title: 'Newsbots & Grok training included',
    body: [
      'Grok, newsbots, and everyday AI tools now sit next to the same texts, emails, and family group chats as the scams.',
      'You will learn what Grok and newsbots are good for, what they get wrong, what you should never paste into a chatbot, and how to spot AI-written scams and cloned voices.',
      'Cyber 101 is the front door. AI literacy rides along with it.',
    ],
    footer: '101 is where everybody starts.',
  },
]

export const STAFF_BRIEF_CARDS: MagnifyItem[] = [
  {
    id: 'brief-newsletter',
    kicker: 'Every month',
    title: 'Staff newsletter + breakroom flyer',
    body: [
      'A ready-to-forward Monthly Staff Newsletter plus a printable 1-page breakroom flyer covering active local scams: fake vendor invoices, payment and Zelle fraud, phishing texts, and AI voice clones.',
      'Print it, pin it by the coffee maker, and forward the newsletter before Monday open.',
    ],
  },
  {
    id: 'brief-huddle',
    kicker: 'Five minutes',
    title: 'Staff huddle script + sign-off log',
    body: [
      'A 5-Minute Staff Huddle Script owners can read at open or close.',
      'A printable sign-off log stays on file for cyber-insurance renewals.',
    ],
  },
  {
    id: 'brief-ai',
    kicker: 'Workplace AI',
    title: 'Monthly AI & Grok tip',
    body: [
      'One practical AI & Grok small-business productivity tip each month.',
      'What to try at the front desk, what never to paste into a chatbot, and how to keep customer data off a public tool.',
    ],
  },
  {
    id: 'brief-legit',
    kicker: 'Priority checks',
    title: '"Is This Legit?" email checks',
    body: [
      'Forward up to 3 suspicious texts, emails, or invoices per month.',
      'Beltline Security checks them and writes back in plain English: real, fake, or pause and call the vendor yourself.',
    ],
  },
]

export const SCRIPT_PREVIEW: MagnifyItem = {
  id: 'script',
  kicker: '30-minute check-in script',
  title: 'What the free senior check-in covers',
  body: [
    'Scam texts and calls: how to pause, how to check, and when to hang up.',
    'Fake AI voice and grandparent scams: why a familiar voice is no longer proof.',
    'Safe online banking: what your bank will never ask, and how to log in without using a texted link.',
    'Password basics: one strong password per important account, and why writing them down in a safe place can be smarter than reusing "Atlanta123."',
    'The check-in is strictly 30 minutes. It is a friendly intro, not a sales pitch. If you want more time after that, follow-up sessions are paid.',
  ],
  footer: 'Family members can sit in or book the check-in for a loved one.',
}

export const SCHOOLS = [
  {
    id: 'perscholas',
    name: 'Per Scholas Atlanta',
    href: 'https://www.perscholas.org/locations/atlanta/',
    detail:
      'No-cost 12–16 week Atlanta training, including Cybersecurity with AI Tools (15 weeks). Prepares learners for CompTIA Security+, Google AI Professional Certificate, and Splunk Core Certified User.',
  },
  {
    id: 'atc',
    name: 'Atlanta Technical College — Cybersecurity AAS',
    href: 'https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/computer-information-systems/cybersecurity-aas/',
    detail:
      'A 5-term Associate of Applied Science in Cybersecurity, right in Atlanta.',
  },
  {
    id: 'ksu',
    name: 'Kennesaw State University — Cybersecurity Specialization Certificate',
    href: 'https://cpe.kennesaw.edu/professional/technology-cybersecurity/cybersecurity-specialization-certificate/',
    detail:
      '100% online, self-paced 4-course certificate. $1,600. No prior experience or KSU enrollment required.',
  },
  {
    id: 'georgia',
    name: 'Georgia Cybersecurity Degree Directory',
    href: 'https://programs.com/state/cybersecurity-programs-in-georgia/',
    detail:
      'Overview of Georgia programs, including Georgia Tech (School of Cybersecurity & Privacy / Online MS in Cybersecurity) and Chattahoochee Technical College (HOPE Career Grant eligible, 8 metro Atlanta campuses).',
  },
] as const

export const CAREER_ROLES = [
  {
    title: 'IT Support',
    detail:
      'The front door of most tech careers. You help people with devices, accounts, and the everyday problems that turn into security problems.',
  },
  {
    title: 'Security Analyst',
    detail:
      'Watch for trouble, write down what happened, and help a team respond. Foundational certs like CompTIA Security+ often sit on this path.',
  },
  {
    title: 'Community Cyber Trainer',
    detail:
      'Teach Cyber 101 + AI in churches, rec centers, shops, and living rooms. This is the Beltline Security specialist path.',
  },
] as const

export const FOUNDATIONAL_CERTS = [
  'CompTIA Security+',
  'Google AI Professional Certificate',
] as const

export const NAV_LINKS = [
  { href: '#services', label: 'Offerings' },
  { href: '#cyber-101', label: 'Cyber 101' },
  { href: '#smb', label: 'Businesses' },
  { href: '#one-on-one', label: '1-on-1' },
  { href: '#network', label: 'Network' },
  { href: '#workshops', label: 'Workshops' },
] as const
