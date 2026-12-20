import { FlipFactCard } from '../components/FlipFactCard'
import { NetworkJoinForm } from '../components/forms/NetworkJoinForm'

export function Network() {
  return (
    <section className="section" id="network">
      <div className="wrap">
        <div className="section-head">
          <p className="kicker">Personal membership</p>
          <h2>Beltline Security Personal Cyber Network</h2>
          <p className="section-intro">
            A personal membership for Atlanta families and residents. Local scam
            alerts, weekly plain-English cyber and AI news updates, and an email
            Q&amp;A line. Gift a Membership when you are buying it for a parent or
            grandparent.
          </p>
        </div>
        <div className="plan-grid">
          <FlipFactCard flipLabel="Flip for a cyber fact" className="info-flip">
            <article className="card plan-card">
              <p className="kicker">Monthly</p>
              <p className="price-tag">$10 / month</p>
              <p>Local scam alerts, weekly updates, and the member Q&amp;A inbox.</p>
            </article>
          </FlipFactCard>
          <FlipFactCard flipLabel="Flip for a cyber fact" className="info-flip">
            <article className="card plan-card">
              <p className="kicker">Yearly</p>
              <p className="price-tag">$99 / year</p>
              <p>Same membership, billed once a year.</p>
            </article>
          </FlipFactCard>
          <FlipFactCard flipLabel="Flip for a cyber fact" className="info-flip">
            <article className="card plan-card">
              <p className="kicker">Gift</p>
              <p className="price-tag">Gift a Membership</p>
              <p>Adult children can buy this for parents and grandparents.</p>
            </article>
          </FlipFactCard>
        </div>
        <p className="section-actions">
          <a className="btn" href="#/offerings/cyber-network">
            Explore the Cyber Network →
          </a>
        </p>
        <NetworkJoinForm />
      </div>
    </section>
  )
}
