import bruvSuitAvatar from '../assets/bruv-suit-avatar.jpg'
import { getMissionForThisLoad } from '../lib/mission'

export function Vision() {
  const mission = getMissionForThisLoad()

  return (
    <section className="vision" aria-labelledby="vision-quote">
      <div className="wrap">
        <div className="vision-bar">
          <img
            className="vision-avatar"
            src={bruvSuitAvatar}
            alt="Bruv in a tailored suit, Beltline Security"
            width={1024}
            height={1024}
            data-vision-portrait="suit"
          />
          <blockquote
            className="vision-quote"
            id="vision-quote"
            data-mission-index={mission.index}
          >
            <p>{mission.statement}</p>
          </blockquote>
        </div>
      </div>
    </section>
  )
}
