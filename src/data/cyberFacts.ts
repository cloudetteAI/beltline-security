export const FACT_CATEGORIES = [
  'AI SAFETY',
  'SCAM ALERT',
  'PHONE & PASSWORDS',
  'BANKING & PAYMENTS',
  'PRIVACY & WI-FI',
] as const

export type FactCategory = (typeof FACT_CATEGORIES)[number]

export type CyberFact = {
  id: string
  category: FactCategory
  title: string
  detail: string
  topic: 'ai' | 'everyday'
}

export const CYBER_FACTS: CyberFact[] = [
  {
    id: 'ai-voice-clone',
    category: 'AI SAFETY',
    topic: 'ai',
    title: 'AI can clone a voice from a short clip',
    detail:
      'A few seconds of audio from social media or a voicemail can be enough. Pick a simple family code word and use it to verify any urgent emergency call.',
  },
  {
    id: 'ai-deepfake-celebrity',
    category: 'AI SAFETY',
    topic: 'ai',
    title: 'Celebrity crypto videos can be deepfakes',
    detail:
      'A familiar face promising easy crypto profits is a common fake. Real public figures do not send you to a private investment link from a social video.',
  },
  {
    id: 'ai-deepfake-cure',
    category: 'AI SAFETY',
    topic: 'ai',
    title: 'Miracle-cure videos can be AI fakes',
    detail:
      'Deepfake clips can make a doctor or celebrity appear to endorse a supplement or treatment. Check the claim with a real clinician or the official health site.',
  },
  {
    id: 'ai-clean-phishing',
    category: 'AI SAFETY',
    topic: 'ai',
    title: 'AI can write scam texts with no spelling errors',
    detail:
      'Old advice to look for typos is no longer enough. Judge the request itself: unexpected links, rush pressure, and payment demands are still red flags.',
  },
  {
    id: 'ai-no-ssn',
    category: 'AI SAFETY',
    topic: 'ai',
    title: 'Never type your Social Security number into an AI chat',
    detail:
      'Treat an AI chat like a public notebook. Keep Social Security numbers, full birth dates, and ID photos out of the conversation.',
  },
  {
    id: 'ai-no-bank-login',
    category: 'AI SAFETY',
    topic: 'ai',
    title: 'Never paste bank logins into an AI chat',
    detail:
      'An AI tool does not need your bank username, password, or one-time code to explain a statement. Sign in only on the bank’s official app or website.',
  },
  {
    id: 'ai-no-medical-id',
    category: 'AI SAFETY',
    topic: 'ai',
    title: 'Keep medical ID numbers out of AI chats',
    detail:
      'Insurance member IDs, patient portal logins, and prescription numbers can unlock health accounts. Ask general questions without pasting those details.',
  },
  {
    id: 'ai-fake-support-number',
    category: 'AI SAFETY',
    topic: 'ai',
    title: 'AI chatbots can invent fake support phone numbers',
    detail:
      'A chatbot can sound sure and still be wrong. If it gives a customer-service number, ignore it and look up the official number on the company’s real website.',
  },
  {
    id: 'ai-speaker-history',
    category: 'AI SAFETY',
    topic: 'ai',
    title: 'Review and delete smart-speaker voice history',
    detail:
      'Voice assistants can store what they hear. Open the companion app, review saved recordings, and delete history you do not want kept.',
  },
  {
    id: 'ai-voice-purchasing',
    category: 'AI SAFETY',
    topic: 'ai',
    title: 'Turn off voice purchasing on smart speakers',
    detail:
      'A visitor, a TV ad, or a child can trigger a spoken order. Disable voice purchasing, or require a PIN, in the speaker’s settings.',
  },
  {
    id: 'ai-fake-stores',
    category: 'AI SAFETY',
    topic: 'ai',
    title: 'AI can build a fake online store in minutes',
    detail:
      'A polished shop with too-good prices may be brand new and fake. Search the store name, check how long the site has existed, and pay with a credit card if you buy.',
  },
  {
    id: 'ai-fake-reviews',
    category: 'AI SAFETY',
    topic: 'ai',
    title: 'Five-star reviews can be AI-written',
    detail:
      'A wall of glowing, similar-sounding reviews is a warning sign. Read a few critical reviews and look up the seller outside that website.',
  },
  {
    id: 'ai-photo-impersonation',
    category: 'AI SAFETY',
    topic: 'ai',
    title: 'A stolen profile photo can power an AI impersonation',
    detail:
      'Scammers can reuse a real person’s pictures to start chats or ask for money. If a friend suddenly messages from a new account, call them on a number you already have.',
  },
  {
    id: 'ai-synthetic-faces',
    category: 'AI SAFETY',
    topic: 'ai',
    title: 'Synthetic faces often look a little too smooth',
    detail:
      'Watch for odd earrings, mismatched lighting, or hair that melts into the background. If a video call or profile photo feels off, verify another way.',
  },
  {
    id: 'ai-synthetic-hands',
    category: 'AI SAFETY',
    topic: 'ai',
    title: 'AI images still struggle with hands and text',
    detail:
      'Extra fingers, warped jewelry, or garbled letters on a sign are clues. Do not trust a photo alone when money or account access is involved.',
  },
  {
    id: 'ai-audio-cadence',
    category: 'AI SAFETY',
    topic: 'ai',
    title: 'Cloned voices can sound flat or oddly paced',
    detail:
      'Listen for strange pauses, a stiff rhythm, or a voice that will not answer a personal question. Hang up and call back on a known number.',
  },
  {
    id: 'ai-chat-training',
    category: 'AI SAFETY',
    topic: 'ai',
    title: 'Turn off chat-history training where the tool allows it',
    detail:
      'Some AI apps use your chats to improve their models. Check privacy settings and opt out of training if you want those conversations kept out of that process.',
  },
  {
    id: 'ai-safe-double-check',
    category: 'AI SAFETY',
    topic: 'ai',
    title: 'Use AI to sanity-check a suspicious message',
    detail:
      'You can paste the wording of a strange text and ask whether it looks like a scam. Leave out account numbers, login codes, and other private details.',
  },
  {
    id: 'ai-family-emergency-text',
    category: 'AI SAFETY',
    topic: 'ai',
    title: 'AI can write a convincing “I’m in trouble” message',
    detail:
      'A text that sounds like a relative in a panic may be generated. Call that person on the number already saved in your phone before you send money.',
  },
  {
    id: 'caller-id-spoof',
    category: 'PHONE & PASSWORDS',
    topic: 'everyday',
    title: 'Caller ID can be spoofed in seconds',
    detail:
      'The name on the screen can say your bank, Georgia Power, or a family member and still be fake. Hang up and call back using the official number on your card or bill.',
  },
  {
    id: 'gift-card-payments',
    category: 'BANKING & PAYMENTS',
    topic: 'everyday',
    title: 'No real agency takes gift cards or crypto',
    detail:
      'Utilities, banks, MARTA, and the IRS never demand instant payment by gift card, wire, or crypto. If someone asks you to buy cards and read the numbers, it is a scam.',
  },
  {
    id: 'wire-pressure',
    category: 'BANKING & PAYMENTS',
    topic: 'everyday',
    title: 'A rushed wire request is a stop sign',
    detail:
      'Scammers love wires because the money is hard to pull back. Pause, hang up, and confirm with the real person or company before you send.',
  },
  {
    id: 'zelle-cash-app',
    category: 'BANKING & PAYMENTS',
    topic: 'everyday',
    title: 'Zelle and Cash App are for people you know',
    detail:
      'Treat those apps like handing over cash. Do not send money to a stranger, a surprise “refund,” or anyone who contacted you first out of the blue.',
  },
  {
    id: 'crypto-payment-trap',
    category: 'BANKING & PAYMENTS',
    topic: 'everyday',
    title: 'Crypto payments are a favorite scam demand',
    detail:
      'Government offices and real companies do not tell you to pay a bill or a fine in cryptocurrency. That request is a scam, even if the caller sounds official.',
  },
  {
    id: 'six-digit-codes',
    category: 'PHONE & PASSWORDS',
    topic: 'everyday',
    title: 'Never read a 6-digit code out loud',
    detail:
      'One-time text codes are account keys. Real support will not ask you to read one back, and you should not type it into a site you reached from a text.',
  },
  {
    id: 'three-word-passphrase',
    category: 'PHONE & PASSWORDS',
    topic: 'everyday',
    title: 'A 3-word passphrase beats a short password',
    detail:
      'Long is stronger than cute. Three unrelated words are easier to remember and harder to guess than a short password with a couple of symbols tacked on.',
  },
  {
    id: 'password-manager',
    category: 'PHONE & PASSWORDS',
    topic: 'everyday',
    title: 'A password manager remembers the hard passwords',
    detail:
      'You only need to remember one strong master passphrase. The manager can create and fill a different password for each important account.',
  },
  {
    id: 'locked-notebook',
    category: 'PHONE & PASSWORDS',
    topic: 'everyday',
    title: 'A locked paper notebook can be safer than reuse',
    detail:
      'Writing unique passwords in a notebook kept in a safe place is better than using the same password everywhere. Do not leave that notebook by the computer.',
  },
  {
    id: 'two-step-verification',
    category: 'PHONE & PASSWORDS',
    topic: 'everyday',
    title: 'Turn on two-step verification for email and banking',
    detail:
      'A password alone is not enough if it leaks. Two-step verification asks for a second proof, such as a prompt on your phone, before someone can get in.',
  },
  {
    id: 'passkeys',
    category: 'PHONE & PASSWORDS',
    topic: 'everyday',
    title: 'Passkeys let you sign in without typing a password',
    detail:
      'Many banks and email services now offer passkeys, which use your phone or computer lock instead of a password. Turn them on when the official app offers them.',
  },
  {
    id: 'credit-freeze',
    category: 'BANKING & PAYMENTS',
    topic: 'everyday',
    title: 'You can freeze your credit for free',
    detail:
      'Equifax, Experian, and TransUnion each let you freeze your credit at no charge. A freeze makes it harder for someone to open new accounts in your name.',
  },
  {
    id: 'qr-quishing',
    category: 'SCAM ALERT',
    topic: 'everyday',
    title: 'A QR sticker on a parking meter can be a trap',
    detail:
      'Scammers paste fake QR codes over real ones on meters, flyers, and signs. Type the official website yourself instead of scanning a code that looks added-on.',
  },
  {
    id: 'sim-swap-pin',
    category: 'PHONE & PASSWORDS',
    topic: 'everyday',
    title: 'Ask your carrier for a SIM-swap PIN',
    detail:
      'A thief who moves your number to a new SIM can intercept text codes. Set a carrier PIN or port-out lock so nobody can move the number without it.',
  },
  {
    id: 'check-washing',
    category: 'SCAM ALERT',
    topic: 'everyday',
    title: 'Use gel ink so stolen checks are harder to wash',
    detail:
      'Thieves steal mail, wash the ink off a check, and rewrite the payee. Gel ink soaks into the paper better than many ballpoint pens.',
  },
  {
    id: 'mail-inside-post-office',
    category: 'SCAM ALERT',
    topic: 'everyday',
    title: 'Drop outgoing mail inside the post office',
    detail:
      'A blue collection box can be fished. Take checks and other important mail to the counter or an indoor slot, and pick up incoming mail promptly.',
  },
  {
    id: 'phone-updates',
    category: 'PHONE & PASSWORDS',
    topic: 'everyday',
    title: 'Turn on automatic phone updates',
    detail:
      'Updates patch holes that criminals already know how to use. Let the phone install system updates overnight while it is charging.',
  },
  {
    id: 'browser-updates',
    category: 'PRIVACY & WI-FI',
    topic: 'everyday',
    title: 'Keep the web browser updating itself',
    detail:
      'An old browser is an easy target. Turn on automatic updates for Chrome, Safari, Edge, or Firefox, and restart when it asks.',
  },
  {
    id: 'public-wifi-banking',
    category: 'PRIVACY & WI-FI',
    topic: 'everyday',
    title: 'Use cellular data for banking on the go',
    detail:
      'Public Wi-Fi in a cafe or airport is the wrong place to check a bank balance. Switch to cellular data, or wait until you are on a trusted home network.',
  },
  {
    id: 'cloned-social-accounts',
    category: 'SCAM ALERT',
    topic: 'everyday',
    title: 'A cloned social account may message your friends',
    detail:
      'If a friend suddenly asks for money or a code, look closely at the profile. Call them, and report the fake account to the platform.',
  },
  {
    id: 'oversharing-vacation',
    category: 'PRIVACY & WI-FI',
    topic: 'everyday',
    title: 'Do not post vacation dates while you are away',
    detail:
      'Birthdays, travel plans, and “empty house” posts help burglars and scammers. Share the trip after you are home.',
  },
  {
    id: 'malicious-extensions',
    category: 'PRIVACY & WI-FI',
    topic: 'everyday',
    title: 'Remove browser extensions you do not use',
    detail:
      'A shady extension can read pages you visit, including webmail. Install add-ons only from the official browser store, and delete ones you no longer need.',
  },
  {
    id: 'fake-utility-texts',
    category: 'SCAM ALERT',
    topic: 'everyday',
    title: 'Georgia Power will not shut you off by surprise text',
    detail:
      'Fake utility texts demand instant payment to avoid a same-day cutoff. Open the official app or call the number on your paper bill instead of tapping the link.',
  },
  {
    id: 'fake-marta-toll-texts',
    category: 'SCAM ALERT',
    topic: 'everyday',
    title: 'MARTA and toll texts asking for a fee are usually fake',
    detail:
      'A message that says you owe a small MARTA or toll fee and must tap now is a common Atlanta scam. Check the real account yourself; do not use the link.',
  },
  {
    id: 'fake-usps-texts',
    category: 'SCAM ALERT',
    topic: 'everyday',
    title: 'USPS does not text a payment link for a stuck package',
    detail:
      'Fake delivery texts ask for a small fee to release a parcel. Track the package on the official USPS site, not through the text.',
  },
  {
    id: 'tech-support-popups',
    category: 'SCAM ALERT',
    topic: 'everyday',
    title: 'A tech-support pop-up is not Microsoft or Apple',
    detail:
      'A loud warning that locks the screen and shows a phone number is a scare tactic. Close the browser, and never call the number in the pop-up.',
  },
  {
    id: 'romance-scams',
    category: 'SCAM ALERT',
    topic: 'everyday',
    title: 'A new online romance that needs money is a scam',
    detail:
      'Someone who professes love quickly, will not video chat, and then has an emergency bill is following a script. Do not send money or gift cards.',
  },
  {
    id: 'grandparent-scam',
    category: 'SCAM ALERT',
    topic: 'everyday',
    title: 'A grandchild-in-jail call needs a hang-up and a callback',
    detail:
      'The caller may know a real name and beg you not to tell anyone. Hang up, call the grandchild or a parent on a known number, and do not buy gift cards.',
  },
  {
    id: 'check-the-domain',
    category: 'PRIVACY & WI-FI',
    topic: 'everyday',
    title: 'Read the web address before the first slash',
    detail:
      'The real site name sits right before the first single slash. Extra words after that, or a lookalike spelling, can hide a fake page.',
  },
  {
    id: 'debit-vs-credit',
    category: 'BANKING & PAYMENTS',
    topic: 'everyday',
    title: 'Credit cards usually give stronger fraud protection',
    detail:
      'A stolen debit card can drain cash from your account right away. For online shopping, a credit card often makes it easier to dispute a bad charge.',
  },
  {
    id: 'backup-family-photos',
    category: 'PRIVACY & WI-FI',
    topic: 'everyday',
    title: 'Back up precious family photos in two places',
    detail:
      'A lost, stolen, or locked phone can take the only copies with it. Keep a second copy on a computer, an external drive, or a trusted cloud account.',
  },
]

export const STARTER_FACT_IDS = [
  'gift-card-payments',
  'caller-id-spoof',
  'six-digit-codes',
  'ai-voice-clone',
] as const

export function getCyberFact(id: string): CyberFact | undefined {
  return CYBER_FACTS.find((fact) => fact.id === id)
}
