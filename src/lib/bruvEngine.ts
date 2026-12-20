import { drawCyberFact } from './cyberFactDeck'
import { offeringHref } from './route'

export type BruvLink = {
  href: string
  label: string
}

export type BruvReply = {
  text: string
  links?: BruvLink[]
}

type Intent = {
  id: string
  terms: string[]
  reply: () => BruvReply
}

function normalize(input: string) {
  return input
    .toLowerCase()
    .replace(/[^\w\s/+.-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

function includesAny(text: string, terms: string[]) {
  return terms.some((term) => text.includes(term))
}

function factReply(kind: 'cyber' | 'ai'): BruvReply {
  const fact = drawCyberFact(kind === 'ai' ? 'ai' : undefined)
  const lead =
    kind === 'ai'
      ? 'Here is an AI safety tip you can use today:'
      : 'Here is a cyber fact worth keeping:'
  return {
    text: `${lead} ${fact.title}. ${fact.detail}`,
  }
}

const INTENTS: Intent[] = [
  {
    id: 'ai-fact',
    terms: ['ai safety tip', 'ai fact', 'ai tip', 'tell me an ai', 'drop an ai'],
    reply: () => factReply('ai'),
  },
  {
    id: 'cyber-fact',
    terms: [
      'cyber fact',
      'drop a cyber',
      'give me a fact',
      'tell me a fact',
      'random fact',
      'safety tip',
      'drop a fact',
    ],
    reply: () => factReply('cyber'),
  },
  {
    id: 'clicked-link',
    terms: [
      'clicked',
      'tapped the link',
      'already tapped',
      'i tapped',
      'opened the link',
      'entered my password',
      'gave them my',
    ],
    reply: () => ({
      text: 'If you already tapped a fake MARTA, Georgia Power, bank, or delivery link, stop and switch to a device or network you trust. Change that password from the official app or website, not from the text. If you typed a bank login or one-time code, call the bank using the number on your card and ask them to lock the account. Turn on two-step verification. If money already moved, call the bank right away and keep screenshots of the message.',
      links: [{ href: offeringHref('consultations'), label: 'Book 1-on-1 help' }],
    }),
  },
  {
    id: 'sketchy-text',
    terms: [
      'sketchy text',
      'fake text',
      'marta',
      'georgia power',
      'usps',
      'package fee',
      'toll',
      'smishing',
      'suspicious text',
      'text scam',
      'do not tap',
      "don't tap",
    ],
    reply: () => ({
      text: 'Do not tap that link. Fake MARTA fees, Georgia Power shutoff texts, bank lockouts, and stuck-package messages are common. Close the message, open the official app or type the real website yourself, and call a number you already have on a bill or card. Real companies do not demand a surprise fee by text.',
      links: [{ href: '#cyber-101', label: 'Start with Cyber 101' }],
    }),
  },
  {
    id: 'voice-scam',
    terms: [
      'voice scam',
      'voice clone',
      'ai voice',
      'deepfake call',
      'sounds like',
      'grandparent',
      'grandson',
      'family emergency',
      'cloned voice',
    ],
    reply: () => ({
      text: 'A familiar voice is no longer proof. AI can clone a voice from a short clip. Hang up, then call that person back on a number already saved in your phone. Pick a simple family code word for emergency calls. Never buy gift cards, send a wire, or keep the call secret because the caller asked you to.',
      links: [{ href: offeringHref('consultations'), label: 'Get 1-on-1 coaching' }],
    }),
  },
  {
    id: 'deepfake',
    terms: ['deepfake', 'celebrity crypto', 'fake video', 'synthetic face'],
    reply: () => ({
      text: 'Treat surprise videos and investment pitches as unverified, even if the face looks famous. Real public figures do not send you to a private crypto link. Check the claim on the official site, and never send money because a video told you to hurry.',
    }),
  },
  {
    id: 'ai-privacy',
    terms: [
      'paste',
      'ssn',
      'social security',
      'password into',
      'chatgpt',
      'grok',
      'siri',
      'alexa',
      'chatbot',
      'ai chat',
      'safe use of',
    ],
    reply: () => ({
      text: 'Use Grok, ChatGPT, Siri, or Alexa for plain questions, drafts, and checklists. Never paste passwords, one-time codes, Social Security numbers, bank logins, or medical ID numbers into an AI chat. If a chatbot gives you a support phone number, ignore it and look up the official number yourself. For smart speakers, review voice history and turn off voice purchasing or require a PIN.',
      links: [{ href: offeringHref('consultations'), label: 'Practice this in a 1-on-1' }],
    }),
  },
  {
    id: 'ai-phishing',
    terms: ['ai-written', 'ai written', 'no spelling', 'perfect grammar', 'phishing email'],
    reply: () => ({
      text: 'AI can write scam texts and emails with clean spelling, so typos are no longer the test. Judge the request: unexpected links, rush pressure, secrecy, and payment demands are still red flags. Pause and contact the company through a number or app you already trust.',
    }),
  },
  {
    id: 'plan-fit',
    terms: [
      'which beltline',
      'which plan',
      'plan fits',
      'what should i buy',
      'what do you offer',
      'offerings',
      'pricing',
      'how much',
      'membership',
    ],
    reply: () => ({
      text: 'Here is the simple fit. Start with Personal Cybersecurity at $10/month or $99/year: Cyber Network membership plus personal cyber education and training for your family and business. Households and older adults can also book 1-on-1 coaching at $75–$125 per session. Shops that want a custom program start with SMB training and a short intake. Teams that want a monthly kit use Staff Brief at $99/month or $990/year for up to 25 staff, or $199/month for larger teams. Churches, HOAs, and neighborhood groups can book an in-person workshop for about $750.',
      links: [
        { href: '#services', label: 'See all offerings' },
        { href: offeringHref('consultations'), label: '1-on-1 coaching' },
        { href: offeringHref('cyber-network'), label: 'Cyber Network' },
        { href: offeringHref('smb-training'), label: 'SMB training' },
      ],
    }),
  },
  {
    id: 'smb',
    terms: ['smb', 'small business', 'my shop', 'staff training', 'train a business', 'custom training'],
    reply: () => ({
      text: 'Custom SMB cybersecurity training is built around your shop: devices, payments, staff, and the scams that actually hit that kind of work. Pricing is custom after a short intake. If you want a faster first step, you can ask for a 15-minute Risk & Scope Call on that page.',
      links: [{ href: offeringHref('smb-training'), label: 'Open SMB training' }],
    }),
  },
  {
    id: 'staff-brief',
    terms: ['staff brief', '99/month', '$99', '990', 'breakroom', 'huddle'],
    reply: () => ({
      text: 'Staff Brief Membership is $99/month or $990/year for teams up to 25 staff. Larger teams are $199/month. Each month you get a newsletter, breakroom flyer, 5-minute huddle script, sign-off log, an AI tip, and up to 3 “Is This Legit?” checks.',
      links: [{ href: offeringHref('staff-brief'), label: 'Open Staff Brief' }],
    }),
  },
  {
    id: 'network',
    terms: ['cyber network', '$10', '10/month', '10 a month', 'gift a membership', 'personal membership'],
    reply: () => ({
      text: 'Personal Cybersecurity is $10/month or $99/year. It includes the Beltline Security Cyber Network plus personal cyber education and training to protect your family and business: local scam alerts, weekly plain-English cyber and AI updates, and an email Q&A line. Adult children can gift a membership for a parent or grandparent.',
      links: [{ href: offeringHref('cyber-network'), label: 'Open Personal Cybersecurity' }],
    }),
  },
  {
    id: 'coaching',
    terms: ['1-on-1', 'one on one', 'coaching', '75', '125', 'book a session', 'consultation'],
    reply: () => ({
      text: 'Paid 1-on-1 Personal Cybersecurity & AI Coaching is $75–$125 per session. You can meet in person, by phone, or by video. A family member can book it or sit in. The rate and format are confirmed before the time is locked in.',
      links: [{ href: offeringHref('consultations'), label: 'Book a 1-on-1' }],
    }),
  },
  {
    id: 'workshops',
    terms: ['workshop', 'church', 'hoa', 'senior center', 'barbershop', 'salon', '$750', '750'],
    reply: () => ({
      text: 'In-person Cyber 101 + AI workshops are for churches, HOAs, senior centers, salons, barbershops, and neighborhood groups. A standard session is about $750, with flat pricing from $750 to $1,500 depending on the room.',
      links: [{ href: offeringHref('workshops-specialists'), label: 'Request a workshop' }],
    }),
  },
  {
    id: 'schools',
    terms: ['school', 'certificate', 'degree', 'per scholas', 'kennesaw', 'atlanta technical', 'comptia'],
    reply: () => ({
      text: 'If you want a classroom, certificate, or degree path, Beltline Security lists verified Atlanta options: Per Scholas Atlanta, Atlanta Technical College, Kennesaw State University CPE, and the Georgia Cybersecurity Degree Directory. Those are outside programs, not Beltline classes.',
      links: [{ href: offeringHref('atlanta-schools'), label: 'See Atlanta school links' }],
    }),
  },
  {
    id: 'credit-freeze',
    terms: ['freeze', 'credit freeze', 'equifax', 'experian', 'transunion', 'identity theft'],
    reply: () => ({
      text: 'You can freeze your credit for free at Equifax, Experian, and TransUnion. A freeze makes it harder for someone to open new accounts in your name. If you already lost money or account access, call the bank first, then freeze credit and change the passwords that were exposed.',
    }),
  },
  {
    id: 'passwords',
    terms: ['password', 'passphrase', 'password manager', 'notebook'],
    reply: () => ({
      text: 'Use a long passphrase, such as three unrelated words, and a different password for each important account. A password manager can remember the hard ones. A locked paper notebook in a safe place is better than reusing one password everywhere. Never read a 6-digit text code out loud.',
    }),
  },
  {
    id: 'two-factor',
    terms: ['2fa', 'two-step', 'two step', 'two-factor', 'passkey', 'verification code', '6-digit'],
    reply: () => ({
      text: 'Turn on two-step verification for email and banking. A password alone is not enough if it leaks. Passkeys, when the official app offers them, let you sign in with your phone or computer lock instead of typing a password. Never share a one-time code with someone who contacted you.',
    }),
  },
  {
    id: 'wifi-phone',
    terms: ['wi-fi', 'wifi', 'public wifi', 'phone update', 'sim swap', 'browser'],
    reply: () => ({
      text: 'Keep the phone and browser updating automatically. Use cellular data for banking on the go instead of cafe or airport Wi-Fi. Ask your carrier for a SIM-swap PIN so nobody can move your number and intercept text codes. Remove browser extensions you do not use.',
    }),
  },
  {
    id: 'older-relatives',
    terms: [
      'older relative',
      'grandparent',
      'grandma',
      'mama',
      'parent',
      'elder',
      'protect my',
      'help my mom',
      'help my dad',
    ],
    reply: () => ({
      text: 'Sit with them and make a short plan: do not tap surprise payment texts, hang up and call back on a known number, and never buy gift cards for a caller. Turn on two-step verification for their email. You can book a 1-on-1 for them, sit in, or gift a Cyber Network membership.',
      links: [
        { href: offeringHref('consultations'), label: 'Book help for family' },
        { href: offeringHref('cyber-network'), label: 'Gift a membership' },
      ],
    }),
  },
  {
    id: 'bank-scam',
    terms: ['bank', 'zelle', 'cash app', 'wire', 'gift card', 'invoice', 'vendor'],
    reply: () => ({
      text: 'Real banks and utilities do not ask you to move money to “keep it safe,” and they do not take gift cards or crypto. If a text, email, or caller wants a wire, Zelle, or a vendor bank-detail change, stop. Call the person or company on a number you already have.',
    }),
  },
  {
    id: 'hello',
    terms: ['hello', 'hi bruv', 'hey', 'help', 'what can you do'],
    reply: () => ({
      text: 'I can help with a sketchy text, an AI voice scare, passwords, and which Beltline Security option fits a household or a shop. Ask in your own words, or tap one of the starter prompts.',
    }),
  },
]

function scoreIntent(text: string, intent: Intent) {
  return intent.terms.reduce((score, term) => (text.includes(term) ? score + term.length : score), 0)
}

export function answerBruvLocally(message: string): BruvReply {
  const text = normalize(message)
  if (!text) {
    return {
      text: 'Tell me what happened, or tap a starter prompt. I can help with a sketchy text, AI scams, or Beltline Security options.',
    }
  }

  let best: Intent | null = null
  let bestScore = 0
  for (const intent of INTENTS) {
    const score = scoreIntent(text, intent)
    if (score > bestScore) {
      best = intent
      bestScore = score
    }
  }

  if (best && bestScore > 0) return best.reply()

  if (includesAny(text, ['fact', 'tip'])) return factReply(text.includes('ai') ? 'ai' : 'cyber')

  return {
    text: 'I can help with scam texts, AI voice tricks, passwords, and Beltline Security offerings and prices. Try asking about a sketchy text, which plan fits you, or say “drop a cyber fact.”',
    links: [{ href: '#services', label: 'See offerings' }],
  }
}

export async function askBruv(message: string): Promise<BruvReply> {
  const apiUrl = import.meta.env.VITE_BRUV_API_URL
  if (typeof apiUrl === 'string' && apiUrl.trim()) {
    try {
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message }),
      })
      if (response.ok) {
        const data = (await response.json()) as { text?: string; reply?: string; links?: BruvLink[] }
        const text = data.text ?? data.reply
        if (text) return { text, links: data.links }
      }
    } catch {
      // Use the built-in guide when a future helper service is unavailable.
    }
  }
  return answerBruvLocally(message)
}
