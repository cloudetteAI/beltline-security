import { STAFF_BRIEF_CARDS } from '../data/content'
import { FlyerCard } from '../components/FlyerCard'
import { SmbIntakeForm } from '../components/forms/SmbIntakeForm'
import { StaffBriefForm } from '../components/forms/StaffBriefForm'
import type { MagnifyItem } from '../types'

type Props = {
  onOpen: (item: MagnifyItem) => void
}

export function Smb({ onOpen }: Props) {
  return (
    <section className="section section-concrete" id="smb">
      <div className="wrap">
        <p className="kicker">Primary revenue engine</p>
        <h2>Custom SMB cybersecurity training</h2>
        <p className="section-intro">
          Small and medium Atlanta businesses get a structured program built
          around their shop — devices, payments, staff, and the scams that
          actually hit that kind of work. There are no listed prices. After
          intake, Beltline Security contacts the business, reviews the setup, and
          proposes a tailored program and cost. Want a faster first step? Ask for
          a 15-minute Risk &amp; Scope Call.
        </p>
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
          <p className="kicker">Staff Brief Membership</p>
          <h2>Keep the whole team current for $99/month</h2>
          <p className="section-intro">
            For teams up to 25 staff: $99/month, or $990/year with 2 months free.
            Larger teams: $199/month. Every month your shop gets a kit you can
            forward, print, and keep on file.
          </p>
          <div className="plan-grid">
            <article className="flyer plan-card">
              <p className="kicker">Up to 25 staff</p>
              <p className="price-tag">$99 / month</p>
              <p>or $990 / year · 2 months free</p>
            </article>
            <article className="flyer plan-card">
              <p className="kicker">Larger teams</p>
              <p className="price-tag">$199 / month</p>
              <p>Same monthly kit for shops with more than 25 staff.</p>
            </article>
          </div>
          <div className="card-grid">
            {STAFF_BRIEF_CARDS.map((item, index) => (
              <FlyerCard
                key={item.id}
                item={item}
                tilt={index % 2 === 0 ? -1 : 1.1}
                onOpen={onOpen}
              />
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
