import { STAFF_BRIEF_CARDS } from '../data/content'
import { FlipFactCard } from '../components/FlipFactCard'
import { FlyerCard } from '../components/FlyerCard'
import { SmbIntakeForm } from '../components/forms/SmbIntakeForm'
import { StaffBriefForm } from '../components/forms/StaffBriefForm'
import type { MagnifyItem } from '../types'

type Props = {
  onOpen: (item: MagnifyItem) => void
}

export function Smb({ onOpen }: Props) {
  return (
    <section className="section" id="smb">
      <div className="wrap">
        <div className="section-head">
          <p className="kicker">For businesses</p>
          <h2>Custom SMB cybersecurity training</h2>
          <p className="section-intro">
            Small and medium Atlanta businesses get a structured program built
            around their shop — devices, payments, staff, and the scams that
            actually hit that kind of work. Tailored to your team size, tools,
            and workflows—complete the short intake below for a custom proposal.
            Want a faster first step? Ask for a 15-minute Risk &amp; Scope Call.
          </p>
        </div>
        <div className="pill-row">
          <span className="pill">Phishing</span>
          <span className="pill">General Cyber 101</span>
          <span className="pill">AI / Grok workplace readiness</span>
          <span className="pill">Full custom program</span>
        </div>
        <p className="section-actions">
          <a className="btn" href="#/offerings/smb-training">
            Explore custom SMB training →
          </a>
        </p>
        <SmbIntakeForm />

        <div className="membership-block" id="staff-brief">
          <div className="section-head">
            <p className="kicker">Monthly team brief</p>
            <h2>Keep the whole team current for $99/month</h2>
            <p className="section-intro">
              For teams up to 25 staff: $99/month, or $990/year with 2 months free.
              Larger teams: $199/month. Every month your shop gets a kit you can
              forward, print, and keep on file.
            </p>
          </div>
          <div className="plan-grid">
            <FlipFactCard flipLabel="Flip for a cyber fact" className="info-flip">
              <article className="card plan-card">
                <p className="kicker">Up to 25 staff</p>
                <p className="price-tag">$99 / month</p>
                <p>or $990 / year · 2 months free</p>
              </article>
            </FlipFactCard>
            <FlipFactCard flipLabel="Flip for a cyber fact" className="info-flip">
              <article className="card plan-card">
                <p className="kicker">Larger teams</p>
                <p className="price-tag">$199 / month</p>
                <p>Same monthly kit for shops with more than 25 staff.</p>
              </article>
            </FlipFactCard>
          </div>
          <div className="card-grid">
            {STAFF_BRIEF_CARDS.map((item) => (
              <FlyerCard key={item.id} item={item} onOpen={onOpen} />
            ))}
          </div>
          <p className="section-actions">
            <a className="btn" href="#/offerings/staff-brief">
              Explore Staff Brief Membership →
            </a>
          </p>
          <StaffBriefForm />
        </div>
      </div>
    </section>
  )
}
