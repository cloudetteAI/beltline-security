import { offeringHref } from '../lib/route'
import type { Offering } from '../data/offerings'
import { FlipFactCard } from './FlipFactCard'

type Props = {
  offering: Offering
  onHover: (offering: Offering) => void
  onLeave: () => void
}

export function OfferingCard({ offering, onHover, onLeave }: Props) {
  return (
    <FlipFactCard
      className="offering-flip"
      flipLabel="Cyber fact ↻"
      nextLabel="Another fact ↻"
      backLabel="Back to offering"
    >
      <a
        className="card card-interactive offering-card"
        href={offeringHref(offering.slug)}
        data-offering={offering.slug}
        onMouseEnter={() => onHover(offering)}
        onMouseLeave={onLeave}
        onFocus={() => onHover(offering)}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
            onLeave()
          }
        }}
      >
        <p className="kicker">{offering.kicker}</p>
        <h3>{offering.title}</h3>
        <p>{offering.summary}</p>
        <p className="offering-price">{offering.priceBadge}</p>
        <div className="offering-footer">
          <span className="btn explore-link">Explore →</span>
        </div>
      </a>
    </FlipFactCard>
  )
}
