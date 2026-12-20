const CYBER_FACTS = [
  {
    title: 'No real agency takes gift cards or crypto',
    detail:
      'Utilities, banks, MARTA, and the IRS never demand instant payment by gift card, wire, or text link.',
  },
  {
    title: 'Caller ID can be spoofed in seconds',
    detail:
      'Hang up and call back using the official number on the back of your card or paper bill.',
  },
  {
    title: 'Never read a 6-digit code out loud',
    detail:
      'One-time text codes are account keys—real support will never ask you to read one back.',
  },
  {
    title: 'AI can clone a voice from a short clip',
    detail:
      'Pick a simple family code word to verify any urgent emergency call.',
  },
] as const

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="wrap hero-grid">
        <article className="card hero-card">
          <p className="kicker">Cyber 101 + AI · Atlanta, GA</p>
          <h1>Don&apos;t tap that fake MARTA fee.</h1>
          <div className="ai-callout">
            <strong>* + AI, Newsbots &amp; Grok Training Included</strong>
            <p>
              Cyber 101 gives Atlanta households a clear starting point. AI,
              newsbot, and Grok training is included, because shady texts and
              chatbot tricks now show up together.
            </p>
          </div>
          <p className="hero-lead">
            Beltline Security trains Atlanta families, elders, shops, churches, and
            neighborhood groups on the scams that actually land here — fake Georgia
            Power texts, mailbox fraud, AI voice clones — plus the Grok and newsbot
            skills people now need at the kitchen table and the front desk.
          </p>
          <div className="hero-actions">
            <a className="btn" href="#cyber-101">
              Start with Cyber 101
            </a>
            <a className="btn btn-secondary" href="#/offerings/consultations">
              Book a 1-on-1
            </a>
            <a className="btn btn-secondary" href="#/offerings/smb-training">
              Train a business
            </a>
          </div>
        </article>
        <div className="hero-side">
          <article className="card cyber-facts-card">
            <p className="kicker">Cyber Facts to Know</p>
            <h2>Use these before you tap, pay, or call back</h2>
            <ol className="cyber-facts-list">
              {CYBER_FACTS.map((fact) => (
                <li key={fact.title}>
                  <strong>{fact.title}</strong>
                  <span>{fact.detail}</span>
                </li>
              ))}
            </ol>
          </article>
          <article className="card">
            <p className="kicker">Who this is for</p>
            <p>
              Grandparents on the Westside. A barbershop in Edgewood. A church
              office in Cascade. A family trying to keep Mama off a fake Georgia
              Power text. A shop owner who just got a fake vendor invoice.
            </p>
          </article>
        </div>
      </div>
    </section>
  )
}
