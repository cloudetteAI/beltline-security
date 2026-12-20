import { NetworkJoinForm } from '../components/forms/NetworkJoinForm'

export function Network() {
  return (
    <section className="section dusk-band dusk-band-maroon" id="network">
      <div className="wrap">
        <div className="section-head section-head-open">
          <p className="kicker">Personal membership</p>
          <h2>Join Personal Cybersecurity for $10/month</h2>
          <p className="section-intro">
            Beltline Security Cyber Network plus personal cyber education and
            training for Atlanta families and local businesses. Local scam
            alerts, weekly plain-English cyber and AI news updates, and an email
            Q&amp;A line. Gift a Membership when you are buying it for a parent or
            grandparent.
          </p>
        </div>
        <div className="plan-grid">
          <article className="card plan-card">
            <p className="kicker">Monthly</p>
            <p className="price-tag">$10 / month</p>
            <p>Local scam alerts, weekly updates, and the member Q&amp;A inbox.</p>
          </article>
          <article className="card plan-card">
            <p className="kicker">Yearly</p>
            <p className="price-tag">$99 / year</p>
            <p>Same membership, billed once a year.</p>
          </article>
          <article className="card plan-card">
            <p className="kicker">Gift</p>
            <p className="price-tag">Gift a Membership</p>
            <p>Adult children can buy this for parents and grandparents.</p>
          </article>
        </div>
        <p className="section-actions">
          <a className="btn" href="#/offerings/cyber-network">
            Open Personal Cybersecurity →
          </a>
        </p>
        <NetworkJoinForm />
      </div>
    </section>
  )
}
