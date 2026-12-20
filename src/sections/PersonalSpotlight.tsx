import { offeringHref } from '../lib/route'

const HIGHLIGHTS = [
  {
    title: 'Personal cyber education',
    detail: 'Plain-English training for scam texts, fake invoices, mailbox fraud, and everyday account safety.',
  },
  {
    title: 'Protect family and business',
    detail: 'Habits that cover the kitchen table, a parent’s phone, and the storefront on the same block.',
  },
  {
    title: 'AI and Grok safety',
    detail: 'What to try, what never to paste, and how to catch AI-written scams and cloned voices.',
  },
  {
    title: 'Cyber Network membership',
    detail: 'Local scam alerts, weekly updates, and an email Q&A line for $10/month or $99/year.',
  },
] as const

export function PersonalSpotlight() {
  return (
    <section className="flagship" id="personal-cyber" aria-labelledby="flagship-title">
      <div className="wrap">
        <article className="flagship-stage">
          <div className="flagship-copy">
            <p className="kicker kicker-gold">Personal membership</p>
            <p className="flagship-price">$10 / month</p>
            <h2 id="flagship-title">Personal Cybersecurity</h2>
            <p className="flagship-sub">Protect Your Family &amp; Business</p>
            <p className="flagship-lead">
              Beltline Security Cyber Network plus personal cyber education and
              training, built so Atlanta households and local businesses can stay
              two steps ahead of today’s scams.
            </p>
            <ul className="flagship-highlights">
              {HIGHLIGHTS.map((item) => (
                <li key={item.title}>
                  <strong>{item.title}</strong>
                  <span>{item.detail}</span>
                </li>
              ))}
            </ul>
            <div className="hero-actions">
              <a className="btn" href={offeringHref('cyber-network')}>
                Open Personal Cybersecurity →
              </a>
            </div>
          </div>
          <div className="flagship-badge" aria-hidden="true">
            <span className="flagship-badge-price">$10</span>
            <span className="flagship-badge-unit">/ month</span>
            <span className="flagship-badge-note">or $99 / year</span>
          </div>
        </article>
      </div>
    </section>
  )
}
