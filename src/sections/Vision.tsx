import { BruvAvatar } from '../components/BruvAvatar'

export function Vision() {
  return (
    <section className="vision" aria-labelledby="vision-quote">
      <div className="wrap vision-grid">
        <div className="vision-portrait">
          <span className="vision-voice-ring" aria-hidden="true" />
          <span className="vision-voice-ring vision-voice-ring-delay" aria-hidden="true" />
          <BruvAvatar className="vision-avatar" alt="Bruv, Beltline Security guide" />
        </div>
        <blockquote className="vision-quote" id="vision-quote">
          <p>
            “The goal is for Atlanta citizens to together grow with the changes in
            cybersecurity, protecting each other and helping spread the best
            practices we all need to survive safely in today’s environment.”
          </p>
        </blockquote>
      </div>
    </section>
  )
}
