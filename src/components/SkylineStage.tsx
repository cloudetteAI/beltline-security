import { Cybertruck } from '../art/Cybertruck'
import type { Offering } from '../data/offerings'

export type TruckRun = {
  slug: string
  direction: Offering['truck']['direction']
  lane: number
  durationMs: number
  leaving: boolean
  runId: number
}

type Props = {
  truck: TruckRun | null
}

export function SkylineStage({ truck }: Props) {
  const skylineSrc = `${import.meta.env.BASE_URL}atlanta-skyline.jpg`

  return (
    <div className="skyline-stage" aria-hidden="true">
      <img className="skyline-photo" src={skylineSrc} alt="" />
      <div className="skyline-scrim" />
      {truck ? (
        <div
          key={truck.runId}
          className={`cybertruck-run cybertruck-${truck.direction}${truck.leaving ? ' is-leaving' : ''}`}
          style={{
            ['--truck-lane' as string]: `${truck.lane}%`,
            ['--truck-duration' as string]: `${truck.durationMs}ms`,
          }}
        >
          <span className="cybertruck-headlight" />
          <Cybertruck />
        </div>
      ) : null}
    </div>
  )
}
