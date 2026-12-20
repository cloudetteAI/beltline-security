import { CAREER_ROLES, FOUNDATIONAL_CERTS, SCHOOLS } from '../data/content'
import { FlipFactCard } from '../components/FlipFactCard'
import { SpecialistForm } from '../components/forms/SpecialistForm'
import { WorkshopForm } from '../components/forms/WorkshopForm'

export function Specialists() {
  return (
    <section className="section" id="workshops">
      <div className="wrap">
        <FlipFactCard flipLabel="Flip for a cyber fact" className="info-flip">
          <article className="card">
            <p className="kicker">In-person workshops</p>
            <h2>Community &amp; group workshops</h2>
            <p className="section-intro">
              In-person Cyber 101 + AI workshops for churches, HOAs, senior
              centers, salons and barbershops, and neighborhood groups. One flat
              price covers the room, the plain-English lesson, and practical AI
              training. About $750 for a standard session, $750–$1,500 depending
              on the room.
            </p>
            <div className="pill-row">
              <span className="pill">Churches</span>
              <span className="pill">HOAs</span>
              <span className="pill">Senior centers</span>
              <span className="pill">Salons &amp; barbershops</span>
              <span className="pill">Neighborhood groups</span>
            </div>
          </article>
        </FlipFactCard>
        <p className="section-actions">
          <a className="btn" href="#/offerings/workshops-specialists">
            Explore workshops &amp; specialists →
          </a>
          <a className="btn btn-secondary" href="#/offerings/atlanta-schools">
            Explore Atlanta schools →
          </a>
        </p>
        <WorkshopForm />

        <FlipFactCard flipLabel="Flip for a cyber fact" className="info-flip info-flip-spaced">
          <article className="card" id="specialists">
            <p className="kicker">Certified Beltline Specialists</p>
            <h2>Train, then lead the room</h2>
            <p className="section-intro">
              Beltline Security trains and certifies Atlanta specialists who lead
              in-person Cyber 101 + AI workshops, including $750 sessions. You
              learn the material with us, then take it into churches, shops, and
              neighborhood rooms.
            </p>
          </article>
        </FlipFactCard>

        <div className="card-grid" style={{ marginTop: 28 }}>
          {SCHOOLS.map((school) => (
            <article className="card school-card" key={school.id}>
              <p className="kicker">Local training</p>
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

        <FlipFactCard flipLabel="Flip for a cyber fact" className="info-flip info-flip-spaced">
          <article className="card">
          <p className="kicker">Career &amp; job pathways</p>
          <h3>Where this work can lead</h3>
          <div className="card-grid card-grid-3">
            {CAREER_ROLES.map((role) => (
              <div className="role-card" key={role.title}>
                <h3>{role.title}</h3>
                <p>{role.detail}</p>
              </div>
            ))}
          </div>
          <p>Foundational certs people often pick up along the way:</p>
          <div className="pill-row">
            {FOUNDATIONAL_CERTS.map((cert) => (
              <span className="pill" key={cert}>
                {cert}
              </span>
            ))}
          </div>
          </article>
        </FlipFactCard>

        <SpecialistForm />
      </div>
    </section>
  )
}
