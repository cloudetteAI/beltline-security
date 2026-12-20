export type OfferingSlug =
  | 'smb-training'
  | 'staff-brief'
  | 'cyber-network'
  | 'consultations'
  | 'workshops-specialists'
  | 'atlanta-schools'

export type OfferingFaq = {
  question: string
  answer: string
}

export type OfferingDeliverable = {
  title: string
  detail: string
}

export type Offering = {
  slug: OfferingSlug
  kicker: string
  title: string
  summary: string
  priceBadge: string
  truck: {
    direction: 'ltr' | 'rtl'
    lane: number
    durationMs: number
  }
  deliverables: OfferingDeliverable[]
  faqs: OfferingFaq[]
  ctaLabel: string
}

export const OFFERINGS: Offering[] = [
  {
    slug: 'smb-training',
    kicker: 'For businesses',
    title: 'Custom SMB Cybersecurity Training',
    summary:
      'A structured program built around your Atlanta shop: computers, payments, staff, and the scams that actually hit that kind of work. Tailored to your team size, tools, and workflows—complete the short intake for a custom proposal.',
    priceBadge: 'Custom pricing',
    truck: { direction: 'ltr', lane: 34, durationMs: 7200 },
    deliverables: [
      {
        title: 'Shop-specific intake',
        detail:
          'Business and contact info, computer count, team size, and whether you take payments or handle money.',
      },
      {
        title: 'Training focus',
        detail:
          'Phishing, general Cyber 101, AI / Grok workplace readiness, or a full custom program.',
      },
      {
        title: '15-minute Risk & Scope Call',
        detail:
          'A fast first conversation if you want scope and risk before a full proposal.',
      },
      {
        title: 'Tailored program',
        detail:
          'Beltline Security contacts the business, reviews the setup, and proposes training that fits the team.',
      },
    ],
    faqs: [
      {
        question: 'How is custom training priced?',
        answer:
          'Every shop is different. A two-laptop salon and a 20-person office that takes cards need different programs. Complete the short intake, then we send a custom proposal.',
      },
      {
        question: 'What does the intake capture?',
        answer:
          'Business and contact info, number of computers, team size, payment and money handling, training focus, and an optional 15-minute Risk & Scope Call.',
      },
      {
        question: 'Can we start with phishing only?',
        answer:
          'Yes. Pick phishing, general Cyber 101, AI / Grok workplace readiness, a full custom program, or more than one.',
      },
    ],
    ctaLabel: 'Send the business intake',
  },
  {
    slug: 'staff-brief',
    kicker: 'Monthly team brief',
    title: 'SMB Staff Brief Membership',
    summary:
      'Keep the whole team current. $99/month or $990/year for teams up to 25 staff. Larger teams: $199/month. Each month you get a kit you can forward, print, huddle on, and keep on file.',
    priceBadge: '$99 / month',
    truck: { direction: 'rtl', lane: 35, durationMs: 6400 },
    deliverables: [
      {
        title: 'Monthly Staff Newsletter',
        detail:
          'Ready to forward. Covers active local scams: fake vendor invoices, payment and Zelle fraud, phishing texts, and AI voice clones.',
      },
      {
        title: 'Breakroom flyer',
        detail: 'A printable 1-page flyer for the coffee maker, time clock, or back office.',
      },
      {
        title: '5-minute huddle script + sign-off log',
        detail:
          'Read it at open or close. Keep the printable sign-off log on file for cyber-insurance renewals.',
      },
      {
        title: 'AI & Grok tip + Is This Legit? checks',
        detail:
          'One small-business productivity tip each month, plus up to 3 suspicious texts, emails, or invoices checked by email.',
      },
    ],
    faqs: [
      {
        question: 'Who is the $99 plan for?',
        answer: 'Teams up to 25 staff. Pay $99/month, or $990/year and get 2 months free.',
      },
      {
        question: 'What if we have more than 25 staff?',
        answer: 'Larger teams use the $199/month plan. Same monthly kit.',
      },
      {
        question: 'What does a monthly brief look like?',
        answer:
          'A short newsletter you can forward, a 1-page breakroom flyer, a 5-minute huddle script, a sign-off log, and one AI & Grok tip. Sample preview is on this page.',
      },
    ],
    ctaLabel: 'Join Staff Brief',
  },
  {
    slug: 'cyber-network',
    kicker: 'Personal membership',
    title: 'Personal Cybersecurity',
    summary:
      'Beltline Security Cyber Network plus personal cyber education and training to protect your family and business. Local scam alerts, weekly plain-English cyber and AI news, and an email Q&A line. Gift a Membership for a parent or grandparent. $10/month or $99/year.',
    priceBadge: '$10 / month',
    truck: { direction: 'ltr', lane: 34, durationMs: 8000 },
    deliverables: [
      {
        title: 'Local scam alerts',
        detail: 'Heads-up notes when fake Georgia Power texts, MARTA fee scams, or lookalike invoices are circulating.',
      },
      {
        title: 'Weekly plain-English updates',
        detail: 'Cyber and AI news written so a busy household can actually use it.',
      },
      {
        title: 'Email Q&A line',
        detail: 'Members write in with a suspicious text, a locked account, or a Grok question.',
      },
      {
        title: 'Gift a Membership',
        detail: 'Adult children can buy $10/month or $99/year for parents and grandparents.',
      },
    ],
    faqs: [
      {
        question: 'What does membership cost?',
        answer: '$10/month or $99/year. Same alerts, weekly updates, and Q&A line on both plans.',
      },
      {
        question: 'Can I gift this?',
        answer:
          'Yes. Choose Gift a Membership, add the recipient name and email, and we send the welcome note to them.',
      },
      {
        question: 'Do you collect card numbers on this site?',
        answer:
          'No. After you join, billing happens through a secure payment link sent by email.',
      },
    ],
    ctaLabel: 'Join or gift the Network',
  },
  {
    slug: 'consultations',
    kicker: '1-on-1 coaching',
    title: '1-on-1 Personal Cybersecurity & AI Coaching',
    summary:
      'Paid 1-on-1 personal cybersecurity and AI/Grok coaching for individuals, families, and older adults who want dedicated help. Plain-English sessions in person, by phone, or by video.',
    priceBadge: '$75–$125 / session',
    truck: { direction: 'rtl', lane: 35, durationMs: 7000 },
    deliverables: [
      {
        title: 'Personal cybersecurity coaching',
        detail:
          'Scam texts, fake AI voices, safe online banking, and password basics — walked through in plain English with a real person.',
      },
      {
        title: 'Personal AI & Grok coaching',
        detail:
          '$75–$125 per session. In person, by phone, or by video. What to try, what never to paste, and how to spot AI-written scams.',
      },
      {
        title: 'Help for families and older adults',
        detail:
          'A family member can book a session or sit in. Useful when someone wants dedicated personal help, not a group class.',
      },
      {
        title: 'Plain-language session',
        detail:
          'Scam texts, fake AI voices, safe online banking, password basics, newsbots, and Grok — without the jargon.',
      },
    ],
    faqs: [
      {
        question: 'Who is 1-on-1 coaching for?',
        answer:
          'Individuals, families, and older adults who want dedicated personal cybersecurity and AI/Grok help. A family member can book it.',
      },
      {
        question: 'What does a session cost?',
        answer:
          'Paid 1-on-1 Personal Cybersecurity & AI Coaching is $75–$125 per session, confirmed before the time is locked in.',
      },
      {
        question: 'How does the session happen?',
        answer:
          'In person in Atlanta, by phone, or by video. We confirm the format and the rate before anything is booked.',
      },
    ],
    ctaLabel: 'Book a 1-on-1',
  },
  {
    slug: 'workshops-specialists',
    kicker: 'In-person workshops',
    title: 'Local Cyber Specialists & Community Workshops',
    summary:
      'In-person Cyber 101 + AI workshops for churches, HOAs, senior centers, salons and barbershops, and neighborhood groups. About $750 for a standard session, $750–$1,500 flat depending on the room. Certified Beltline Specialists lead those workshops.',
    priceBadge: '~$750 in-person',
    truck: { direction: 'ltr', lane: 34, durationMs: 7600 },
    deliverables: [
      {
        title: 'In-person Cyber 101 + AI workshop',
        detail:
          'A complete session for a church hall, HOA clubhouse, senior center, salon, barbershop, or neighborhood room.',
      },
      {
        title: 'Flat workshop pricing',
        detail: 'About $750 for a standard in-person session. Larger rooms run up to $1,500 flat.',
      },
      {
        title: 'Certified specialist network',
        detail:
          'Beltline Security trains specialists who lead in-person workshops, including $750 sessions.',
      },
      {
        title: 'Local delivery',
        detail: 'Specialists travel to Atlanta rooms and teach in plain English.',
      },
    ],
    faqs: [
      {
        question: 'Who can book a workshop?',
        answer:
          'Churches, HOAs, senior centers, salons, barbershops, and neighborhood groups.',
      },
      {
        question: 'What does a workshop cost?',
        answer:
          'About $750 for a standard in-person session. Flat pricing runs $750–$1,500 depending on the room and attendance.',
      },
      {
        question: 'How does the specialist path work?',
        answer:
          'You train with Beltline Security, then lead in-person Cyber 101 + AI workshops as a Certified Beltline Specialist.',
      },
    ],
    ctaLabel: 'Request a workshop',
  },
  {
    slug: 'atlanta-schools',
    kicker: 'Local training',
    title: 'Verified Atlanta Cybersecurity Schools & Resources',
    summary:
      'If you want a classroom, a certificate, or a degree path, start with these verified Atlanta and Georgia programs: Per Scholas Atlanta, Atlanta Technical College, Kennesaw State University CPE, and the Georgia Cybersecurity Degree Directory.',
    priceBadge: 'Public program links',
    truck: { direction: 'rtl', lane: 35, durationMs: 6800 },
    deliverables: [
      {
        title: 'Per Scholas Atlanta',
        detail:
          'No-cost Atlanta training, including Cybersecurity with AI Tools. Prepares learners for CompTIA Security+ and related certs.',
      },
      {
        title: 'Atlanta Technical College',
        detail: 'Associate of Applied Science in Cybersecurity, right in Atlanta.',
      },
      {
        title: 'Kennesaw State University CPE',
        detail:
          'Cybersecurity Specialization Certificate. Online, self-paced, no prior KSU enrollment required.',
      },
      {
        title: 'Georgia Cybersecurity Degree Directory',
        detail:
          'A statewide overview, including Georgia Tech and Chattahoochee Technical College programs.',
      },
    ],
    faqs: [
      {
        question: 'Are these Beltline Security classes?',
        answer:
          'No. These are verified outside programs. Beltline Security lists them so Atlanta learners can find a classroom or certificate path.',
      },
      {
        question: 'Where should a beginner start?',
        answer:
          'Per Scholas Atlanta is a no-cost training option. Atlanta Technical College offers an AAS. KSU CPE offers a self-paced certificate.',
      },
      {
        question: 'Can specialists use these links too?',
        answer:
          'Yes. The specialist path and these school links sit together so people can train, then teach, or keep going toward a cert or degree.',
      },
    ],
    ctaLabel: 'See the verified programs',
  },
]

export function getOffering(slug: string): Offering | undefined {
  return OFFERINGS.find((item) => item.slug === slug)
}

export const SAMPLE_STAFF_BRIEF = {
  month: 'This month in Atlanta shops',
  newsletterTitle: 'Staff Newsletter · ready to forward',
  newsletter: [
    'Fake vendor invoices: a supplier email asks you to “update ACH details” before Friday. Call the vendor on a number you already have. Do not use the phone number in the email.',
    'Zelle and payment fraud: a text says a customer overpaid and needs money sent back. Pause. Check the real invoice. Do not send money from a text.',
    'AI voice clones: a caller sounds like the owner and asks for a same-day wire. Hang up. Call the owner back on the known number.',
  ],
  flyerTitle: 'Breakroom flyer · 1 page',
  flyerPoints: [
    'Do not tap a texted payment link.',
    'Do not change vendor bank details from an email alone.',
    'If a voice sounds familiar, still call back.',
  ],
  huddleTitle: '5-minute huddle script',
  huddle:
    '“Before we open: if a text, email, or call asks us to move money or change a vendor account, we stop and check. I will read this month’s three scams. Sign the log if you heard the huddle.”',
  aiTip:
    'AI & Grok tip: use Grok to draft a customer reply, then read it yourself before sending. Never paste card numbers, passwords, or a full invoice into a chatbot.',
}
