import { offeringHref } from '../lib/route'
import type { Offering } from '../data/offerings'

type Props = {
  offering: Offering
  tilt?: number
  onHover: (offering: Offering) => void
  onLeave: () => void
}

export function OfferingCard({ offering, tilt = 0, onHover, onLeave }: Props) {
  function openPage() {
    window.location.hash = offeringHref(offering.slug)
  }

  return (
    <article
      className="flyer flyer-card offering-card"
      style={{ ['--tilt' as string]: `${tilt}deg` }}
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
      <span className="staple" aria-hidden="true" />
      <p className="kicker">{offering.kicker}</p>
      <h3>{offering.title}</h3>
      <p>{offering.summary}</p>
      <p className="offering-price">{offering.priceBadge}</p>
      <p className="offering-hint">Double-click to open this offering</p>
      <a className="btn btn-secondary explore-link" href={offeringHref(offering.slug)}>
        Explore →
      </a>
    </article>
  )
}
