import { CAREER_ROLES, FOUNDATIONAL_CERTS, SCHOOLS } from '../data/content'
import { SpecialistForm } from '../components/forms/SpecialistForm'
import { WorkshopForm } from '../components/forms/WorkshopForm'

export function Specialists() {
  return (
    <section className="section section-brick" id="workshops">
      <div className="wrap">
        <article className="flyer">
          <p className="kicker">$750–$1,500 flat</p>
          <h2>Community &amp; group workshops</h2>
          <p className="section-intro">
            Turnkey in-person Cyber 101 + AI workshops for churches, HOAs, senior
            centers, salons and barbershops, and neighborhood groups. One flat
            price covers the room, the plain-English lesson, and the AI piece.
          </p>
          <div className="pill-row">
            <span className="pill">Churches</span>
            <span className="pill">HOAs</span>
            <span className="pill">Senior centers</span>
            <span className="pill">Salons &amp; barbershops</span>
            <span className="pill">Neighborhood groups</span>
          </div>
        </article>
        <p className="section-actions">
          <a className="btn btn-pink" href="#/offerings/workshops-specialists">
            Explore workshops &amp; specialists →
          </a>
          <a className="btn btn-secondary" href="#/offerings/atlanta-schools">
            Explore Atlanta schools →
          </a>
        </p>
        <WorkshopForm />

        <article className="flyer" id="specialists" style={{ marginTop: 28 }}>
          <p className="kicker">Certified Beltline Specialists</p>
          <h2>Train, then lead the room</h2>
          <p className="section-intro">
            Beltline Security trains and certifies Atlanta specialists who sell
            and lead in-person Cyber 101 + AI workshops, including $750 sessions.
            This is a self-certified pathway: you learn the material with us,
            then take it into churches, shops, and neighborhood rooms.
          </p>
        </article>

        <div className="card-grid" style={{ marginTop: 28 }}>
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

        <article className="flyer" style={{ marginTop: 28 }}>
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

        <SpecialistForm />
      </div>
    </section>
  )
}
