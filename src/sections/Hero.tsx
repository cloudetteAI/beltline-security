import { useRef } from 'react'
import { FlipFactCard } from '../components/FlipFactCard'
import { HeroFactTile, type HeroFactTileHandle } from '../components/HeroFactTile'
import { STARTER_FACT_IDS } from '../data/cyberFacts'

export function Hero() {
  const tileRefs = useRef<Array<HeroFactTileHandle | null>>([])

  function flipAnotherFact() {
    const nextTile = tileRefs.current.find((tile) => tile && !tile.isFlipped())
    if (nextTile) {
      nextTile.flipOrDeal()
      return
    }
    tileRefs.current[0]?.flipOrDeal()
  }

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
              {STARTER_FACT_IDS.map((starterId, index) => (
                <HeroFactTile
                  key={starterId}
                  starterId={starterId}
                  index={index}
                  ref={(handle) => {
                    tileRefs.current[index] = handle
                  }}
                />
              ))}
            </ol>
            <button className="flip-card-control" type="button" onClick={flipAnotherFact}>
              Flip for another fact ↻
            </button>
          </article>
          <FlipFactCard flipLabel="Flip for a cyber fact" className="info-flip">
            <article className="card">
              <p className="kicker">Who this is for</p>
              <p>
                Grandparents on the Westside. A barbershop in Edgewood. A church
                office in Cascade. A family trying to keep Mama off a fake Georgia
                Power text. A shop owner who just got a fake vendor invoice.
              </p>
            </article>
          </FlipFactCard>
        </div>
      </div>
    </section>
  )
}
