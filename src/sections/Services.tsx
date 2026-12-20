import { OFFERINGS, type Offering } from '../data/offerings'
import { OfferingCard } from '../components/OfferingCard'

type Props = {
  onHover: (offering: Offering) => void
  onLeave: () => void
}

export function Services({ onHover, onLeave }: Props) {
  return (
    <section className="section" id="services">
      <div className="wrap">
        <div className="section-head">
          <p className="kicker">Offerings</p>
          <h2>Pick the help that fits</h2>
          <p className="section-intro">
            Tap or click any offering card for the full page, pricing, and next step.
          </p>
        </div>
        <div className="card-grid card-grid-3">
          {OFFERINGS.map((offering) => (
            <OfferingCard
              key={offering.slug}
              offering={offering}
              onHover={onHover}
              onLeave={onLeave}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
