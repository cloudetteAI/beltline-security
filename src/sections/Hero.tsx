import { MarquisPosterCard } from '../art/MarquisArt'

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
          <figure className="mural-card">
            <MarquisPosterCard />
            <figcaption>Atlanta Marriott Marquis · downtown dusk</figcaption>
          </figure>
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
