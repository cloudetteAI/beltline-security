import { CYBER_101_CARDS } from '../data/content'
import { FlyerCard } from '../components/FlyerCard'
import type { MagnifyItem } from '../types'

type Props = {
  onOpen: (item: MagnifyItem) => void
}

export function Cyber101({ onOpen }: Props) {
  return (
    <section className="section dusk-band" id="cyber-101">
      <div className="wrap">
        <div className="section-head section-head-open">
          <p className="kicker">Start here</p>
          <h2>Cyber 101 for everyday Atlanta</h2>
          <p className="section-intro">
            Shady text links. Fraud in the mailbox. Fake bank, utility, and company
            scams. AI voice clones and phishing that looks like a real person.
            These are the hits that land on Atlanta phones, inboxes, and kitchen
            tables. 101 is where everybody starts.
          </p>
        </div>
        <div className="ai-callout">
          <strong>* + AI, Newsbots &amp; Grok Training Included</strong>
          <p>
            Hands-on AI, newsbot, and Grok literacy comes with Cyber 101. Learn
            what the tools are good for, what they get wrong, and how to spot
            AI-written scams before you tap, paste, or pay.
          </p>
        </div>
        <div className="card-grid">
          {CYBER_101_CARDS.map((item) => (
            <FlyerCard key={item.id} item={item} onOpen={onOpen} />
          ))}
        </div>
      </div>
    </section>
  )
}
