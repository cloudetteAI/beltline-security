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
            Double-click a card, or tap Explore, to open the full page.
          </p>
        </div>
        <div className="card-grid card-grid-3">
          {OFFERINGS.map((offering, index) => (
            <OfferingCard
              key={offering.slug}
              offering={offering}
              tilt={index % 2 === 0 ? -1.1 : 1}
              onHover={onHover}
              onLeave={onLeave}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
