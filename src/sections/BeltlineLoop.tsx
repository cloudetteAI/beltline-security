import { useState } from 'react'
import { LOOP_STOPS } from '../data/loopStops'
import { getOffering, type Offering } from '../data/offerings'
import { offeringHref } from '../lib/route'

type Props = {
  onHover: (offering: Offering) => void
  onLeave: () => void
}

export function BeltlineLoop({ onHover, onLeave }: Props) {
  const [index, setIndex] = useState(0)
  const [expanded, setExpanded] = useState(false)
  const stop = LOOP_STOPS[index]
  const offering = getOffering(stop.slug)

  function goTo(nextIndex: number) {
    const wrapped = (nextIndex + LOOP_STOPS.length) % LOOP_STOPS.length
    setIndex(wrapped)
    setExpanded(false)
  }

  if (!offering) return null

  return (
    <section className="section beltline-loop" id="beltline-loop" aria-labelledby="loop-title">
      <div className="wrap">
        <div className="section-head section-head-open">
          <p className="kicker kicker-on-dusk">The Beltline Loop</p>
          <h2 id="loop-title">Ride the loop to the help that fits</h2>
          <p className="section-intro">
            Five Atlanta stops. Use Previous and Next, or tap a station on the
            track, then expand the stop when you want the full details.
          </p>
        </div>

        <div
          className="loop-track"
          onMouseEnter={() => onHover(offering)}
          onMouseLeave={onLeave}
        >
          <svg className="loop-track-art" viewBox="0 0 1000 72" preserveAspectRatio="none" aria-hidden="true">
            <path
              className="loop-track-rail"
              d="M24 46 C 180 10, 320 62, 500 28 S 820 58, 976 34"
            />
            <path
              className="loop-track-glow"
              d="M24 46 C 180 10, 320 62, 500 28 S 820 58, 976 34"
            />
          </svg>
          <div className="loop-stops" role="tablist" aria-label="Beltline Loop stops">
            {LOOP_STOPS.map((item, stopIndex) => {
              const selected = stopIndex === index
              return (
                <button
                  key={item.slug}
                  className={`loop-stop${selected ? ' is-active' : ''}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls="loop-panel"
                  id={`loop-stop-${item.slug}`}
                  onClick={() => goTo(stopIndex)}
                  onMouseEnter={() => {
                    const nextOffering = getOffering(item.slug)
                    if (nextOffering) onHover(nextOffering)
                  }}
                  onFocus={() => {
                    const nextOffering = getOffering(item.slug)
                    if (nextOffering) onHover(nextOffering)
                  }}
                >
                  <span className="loop-stop-num">{item.stop}</span>
                  <span className="loop-stop-label">{item.shortLabel}</span>
                </button>
              )
            })}
          </div>
        </div>

        <div className="loop-controls">
          <button className="btn btn-secondary btn-on-dusk" type="button" onClick={() => goTo(index - 1)}>
            ← Previous
          </button>
          <p className="loop-indicator" aria-live="polite">
            Stop {index + 1} of {LOOP_STOPS.length}
          </p>
          <button className="btn btn-secondary btn-on-dusk" type="button" onClick={() => goTo(index + 1)}>
            Next →
          </button>
        </div>

        <article
          className={`loop-panel${expanded ? ' is-expanded' : ''}`}
          id="loop-panel"
          role="tabpanel"
          aria-labelledby={`loop-stop-${stop.slug}`}
          data-offering={stop.slug}
          onMouseEnter={() => onHover(offering)}
          onMouseLeave={onLeave}
        >
          <div className="loop-panel-summary">
            <p className="kicker">{stop.stop} · Beltline Loop</p>
            <h3>{offering.title}</h3>
            <p className="loop-who">For {stop.who}</p>
            <p className="offering-price">{stop.price}</p>
            <p className="loop-value">{stop.value}</p>
            <button
              className="btn"
              type="button"
              aria-expanded={expanded}
              aria-controls="loop-details"
              onClick={() => setExpanded((value) => !value)}
            >
              {expanded ? 'Collapse −' : 'Expand details +'}
            </button>
          </div>
          <div className="loop-details" id="loop-details" hidden={!expanded}>
            {stop.details.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <p className="loop-includes-label">What&apos;s included</p>
            <ul>
              {stop.includes.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <div className="hero-actions">
              <a className="btn" href={offeringHref(stop.slug)}>
                Open full page →
              </a>
              <button className="btn btn-secondary" type="button" onClick={() => setExpanded(false)}>
                Collapse −
              </button>
            </div>
          </div>
        </article>
      </div>
    </section>
  )
}
