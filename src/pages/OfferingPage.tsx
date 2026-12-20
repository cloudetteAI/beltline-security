import { SCHOOLS } from '../data/content'
import { SAMPLE_STAFF_BRIEF, type Offering } from '../data/offerings'
import { FaqAccordion } from '../components/FaqAccordion'
import { BookingForm } from '../components/forms/BookingForm'
import { NetworkJoinForm } from '../components/forms/NetworkJoinForm'
import { SmbIntakeForm } from '../components/forms/SmbIntakeForm'
import { SpecialistForm } from '../components/forms/SpecialistForm'
import { StaffBriefForm } from '../components/forms/StaffBriefForm'
import { WorkshopForm } from '../components/forms/WorkshopForm'
import { homeHref } from '../lib/route'

type Props = {
  offering: Offering
}

export function OfferingPage({ offering }: Props) {
  return (
    <div className="offering-page">
      <div className="offering-subnav">
        <div className="wrap offering-subnav-inner">
          <a className="back-link" href={homeHref('services')}>
            ← Back to all offerings
          </a>
          <span className="offering-subnav-title">{offering.title}</span>
        </div>
      </div>

      <section className="section offering-hero">
        <div className="wrap">
          <article className="flyer">
            <p className="kicker">{offering.kicker}</p>
            <h1>{offering.title}</h1>
            <p className="price-badge">{offering.priceBadge}</p>
            <p className="section-intro">{offering.summary}</p>
          </article>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <p className="kicker">What you get</p>
            <h2>Deliverables</h2>
          </div>
          <div className="card-grid">
            {offering.deliverables.map((item) => (
              <article className="flyer" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {offering.slug === 'staff-brief' ? (
        <section className="section">
          <div className="wrap">
            <div className="section-head">
              <p className="kicker">Sample preview</p>
              <h2>This month’s staff brief</h2>
            </div>
            <div className="brief-preview">
              <article className="flyer">
                <p className="kicker">{SAMPLE_STAFF_BRIEF.newsletterTitle}</p>
                <h3>{SAMPLE_STAFF_BRIEF.month}</h3>
                {SAMPLE_STAFF_BRIEF.newsletter.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </article>
              <article className="flyer">
                <p className="kicker">{SAMPLE_STAFF_BRIEF.flyerTitle}</p>
                <ul>
                  {SAMPLE_STAFF_BRIEF.flyerPoints.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <p className="kicker">{SAMPLE_STAFF_BRIEF.huddleTitle}</p>
                <p>{SAMPLE_STAFF_BRIEF.huddle}</p>
                <p>{SAMPLE_STAFF_BRIEF.aiTip}</p>
              </article>
            </div>
          </div>
        </section>
      ) : null}

      {offering.slug === 'atlanta-schools' ? (
        <section className="section" id="program-links">
          <div className="wrap">
            <div className="section-head">
              <p className="kicker">Official program pages</p>
              <h2>Verified Atlanta resources</h2>
            </div>
            <div className="card-grid">
              {SCHOOLS.map((school) => (
                <article className="flyer school-card" key={school.id}>
                  <p className="kicker">Verified Atlanta training</p>
                  <h3>{school.name}</h3>
                  <p>{school.detail}</p>
                  <p>
                    <a href={school.href} target="_blank" rel="noopener noreferrer">
                      Open the official program page
                    </a>
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <p className="kicker">Questions</p>
            <h2>FAQ</h2>
          </div>
          <FaqAccordion items={offering.faqs} />
        </div>
      </section>

      <section className="section" id="offering-cta">
        <div className="wrap">
          <div className="section-head">
            <p className="kicker">Next step</p>
            <h2>{offering.ctaLabel}</h2>
          </div>
          {offering.slug === 'smb-training' ? <SmbIntakeForm /> : null}
          {offering.slug === 'staff-brief' ? <StaffBriefForm /> : null}
          {offering.slug === 'cyber-network' ? <NetworkJoinForm /> : null}
          {offering.slug === 'consultations' ? <BookingForm /> : null}
          {offering.slug === 'workshops-specialists' ? (
            <>
              <WorkshopForm />
              <SpecialistForm />
            </>
          ) : null}
          {offering.slug === 'atlanta-schools' ? (
            <article className="flyer">
              <p>
                Open the official program pages above. Beltline Security does not
                run those classrooms. If you want neighborhood Cyber 101 + AI
                training instead, request a workshop or start with the free
                senior check-in.
              </p>
              <div className="section-actions">
                <a className="btn" href="#/offerings/workshops-specialists">
                  Request a workshop
                </a>
                <a className="btn btn-secondary" href="#/offerings/consultations">
                  Book a 1-on-1
                </a>
              </div>
            </article>
          ) : null}
        </div>
      </section>
    </div>
  )
}
