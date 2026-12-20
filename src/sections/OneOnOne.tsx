import { SCRIPT_PREVIEW, SESSION_OPTIONS } from '../data/content'
import { BookingForm } from '../components/forms/BookingForm'
import { FlyerCard } from '../components/FlyerCard'
import type { MagnifyItem } from '../types'

type Props = {
  onOpen: (item: MagnifyItem) => void
}

export function OneOnOne({ onOpen }: Props) {
  const sessionCards: MagnifyItem[] = SESSION_OPTIONS.map((option) => ({
    id: option.id,
    kicker: option.badge,
    title: option.title,
    body: [option.summary],
  }))

  return (
    <section className="section" id="one-on-one">
      <div className="wrap">
        <div className="section-head">
          <p className="kicker">1-on-1 coaching</p>
          <h2>1-on-1 personal consultations</h2>
          <p className="section-intro">
            Book a complimentary 30-minute check-in for adults 65+, with optional
            paid follow-up sessions, or paid personal AI and cyber coaching — in
            person, by phone, or by video.
          </p>
        </div>
        <div className="card-grid card-grid-3">
          {sessionCards.map((item) => (
            <FlyerCard key={item.id} item={item} onOpen={onOpen} />
          ))}
        </div>
        <div className="split" style={{ marginTop: 28 }}>
          <article className="card">
            <p className="kicker">Ages 65+</p>
            <h3>Free 30-Minute Senior Cyber Check-In</h3>
            <p>
              Complimentary 30-minute check-in for adults 65+, with optional paid
              follow-up sessions. A family member can book it. We walk a
              plain-language cyber script together.
            </p>
            <div className="section-actions">
              <button className="btn btn-secondary" type="button" onClick={() => onOpen(SCRIPT_PREVIEW)}>
                View the 30-minute script
              </button>
            </div>
          </article>
          <article className="card">
            <p className="kicker">$75–$125 / session</p>
            <h3>Paid 1-on-1 Personal AI &amp; Cyber Coaching</h3>
            <p>
              Sit with a real person and walk through AI tools, newsbots, and
              Grok in plain English. Useful if you want to try the tools without
              guessing which button is safe. Rate confirmed before the session
              is booked.
            </p>
          </article>
        </div>
        <p className="section-actions">
          <a className="btn" href="#/offerings/consultations">
            Explore 1-on-1 consultations →
          </a>
        </p>
        <BookingForm />
      </div>
    </section>
  )
}
