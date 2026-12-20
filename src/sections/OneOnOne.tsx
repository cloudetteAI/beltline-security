import { SCRIPT_PREVIEW, SESSION_OPTIONS } from '../data/content'
import { FlipFactCard } from '../components/FlipFactCard'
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
          <h2>1-on-1 personal cybersecurity &amp; AI coaching</h2>
          <p className="section-intro">
            Paid 1-on-1 personal cybersecurity and AI/Grok coaching for
            individuals, families, and older adults who want dedicated help — in
            person, by phone, or by video.
          </p>
        </div>
        <div className="card-grid">
          {sessionCards.map((item) => (
            <FlyerCard key={item.id} item={item} onOpen={onOpen} />
          ))}
          <FlyerCard item={SCRIPT_PREVIEW} onOpen={onOpen} />
        </div>
        <div className="split" style={{ marginTop: 28 }}>
          <FlipFactCard flipLabel="Flip for a cyber fact" className="info-flip">
            <article className="card">
              <p className="kicker">$75–$125 / session</p>
              <h3>Paid 1-on-1 Personal Cybersecurity &amp; AI Coaching</h3>
              <p>
                Sit with a real person and walk through scam texts, online banking,
                passwords, AI tools, newsbots, and Grok in plain English. Useful
                for individuals, families, and older adults who want dedicated
                personal help. Rate confirmed before the session is booked.
              </p>
              <div className="section-actions">
                <button className="btn btn-secondary" type="button" onClick={() => onOpen(SCRIPT_PREVIEW)}>
                  View what a session covers
                </button>
              </div>
            </article>
          </FlipFactCard>
          <FlipFactCard flipLabel="Flip for a cyber fact" className="info-flip">
            <article className="card">
              <p className="kicker">Families &amp; older adults</p>
              <h3>Book it for yourself or someone you love</h3>
              <p>
                A family member can fill out the form, sit in, or book the session
                for a parent or grandparent. We confirm the $75–$125 rate and
                whether the session is in person, by phone, or by video before the
                time is locked in.
              </p>
            </article>
          </FlipFactCard>
        </div>
        <p className="section-actions">
          <a className="btn" href="#/offerings/consultations">
            Explore 1-on-1 coaching →
          </a>
        </p>
        <BookingForm />
      </div>
    </section>
  )
}
