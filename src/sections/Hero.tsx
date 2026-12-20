export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="wrap hero-stage">
        <p className="kicker kicker-on-dusk">Personal cybersecurity · Atlanta, GA</p>
        <h1>Protect your family and your business.</h1>
        <p className="hero-lead">
          Beltline Security teaches personal cybersecurity education and training
          in plain English, so Atlanta households and local shops can spot fake
          texts, AI voice clones, and shady payment requests before anyone taps,
          pays, or panics.
        </p>
        <div className="pill-rail" aria-label="Who this training protects">
          <span className="pill pill-on-dusk">Families &amp; elders</span>
          <span className="pill pill-on-dusk">Neighborhood businesses</span>
          <span className="pill pill-on-dusk">AI &amp; Grok safety</span>
        </div>
        <div className="hero-actions">
          <a className="btn" href="#personal-cyber">
            See $10/month Personal Cybersecurity
          </a>
          <a className="btn btn-secondary btn-on-dusk" href="#cyber-101">
            Start with Cyber 101
          </a>
        </div>
      </div>
      <div className="curve-divider" aria-hidden="true">
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none">
          <path d="M0 48 C 240 8, 480 72, 720 36 S 1200 8, 1440 44 L 1440 80 L 0 80 Z" />
        </svg>
      </div>
    </section>
  )
}
