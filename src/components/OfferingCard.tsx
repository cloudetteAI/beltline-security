import { offeringHref } from '../lib/route'
import type { Offering } from '../data/offerings'

type Props = {
  offering: Offering
  onHover: (offering: Offering) => void
  onLeave: () => void
}

export function OfferingCard({ offering, onHover, onLeave }: Props) {
  function openPage() {
    window.location.hash = offeringHref(offering.slug)
  }

  return (
    <article
      className="card card-interactive offering-card"
      tabIndex={0}
      data-offering={offering.slug}
      onMouseEnter={() => onHover(offering)}
      onMouseLeave={onLeave}
      onFocus={() => onHover(offering)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          onLeave()
        }
      }}
      onDoubleClick={openPage}
    >
      <p className="kicker">{offering.kicker}</p>
      <h3>{offering.title}</h3>
      <p>{offering.summary}</p>
      <p className="offering-price">{offering.priceBadge}</p>
      <div className="offering-footer">
        <a className="btn explore-link" href={offeringHref(offering.slug)}>
          Explore →
        </a>
        <p className="offering-hint">Double-click card or tap Explore →</p>
      </div>
    </article>
  )
}
