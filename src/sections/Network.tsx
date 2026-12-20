import { NetworkJoinForm } from '../components/forms/NetworkJoinForm'

export function Network() {
  return (
    <section className="section section-mural" id="network">
      <div className="wrap">
        <p className="kicker">$10 / month or $99 / year</p>
        <h2>Beltline Security Personal Cyber Network</h2>
        <p className="section-intro">
          A recurring membership for Atlanta families and residents. Local scam
          alerts, weekly plain-English cyber and AI news updates, and an email
          Q&amp;A line. Gift a Membership when you are buying it for a parent or
          grandparent.
        </p>
        <div className="plan-grid">
          <article className="flyer plan-card">
            <p className="kicker">Monthly</p>
            <p className="price-tag">$10 / month</p>
            <p>Local scam alerts, weekly updates, and the member Q&amp;A inbox.</p>
          </article>
          <article className="flyer plan-card">
            <p className="kicker">Yearly</p>
            <p className="price-tag">$99 / year</p>
            <p>Same membership, billed once a year.</p>
          </article>
          <article className="flyer plan-card">
            <p className="kicker">Gift</p>
            <p className="price-tag">Gift a Membership</p>
            <p>Adult children can buy this for parents and grandparents.</p>
          </article>
        </div>
        <p className="section-actions">
          <a className="btn btn-teal" href="#/offerings/cyber-network">
            Explore the Cyber Network →
          </a>
        </p>
        <NetworkJoinForm />
      </div>
    </section>
  )
}
