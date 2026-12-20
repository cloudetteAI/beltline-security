import type { Offering } from '../data/offerings'
import { BeltlineLoop } from './BeltlineLoop'
import { PersonalSpotlight } from './PersonalSpotlight'

type Props = {
  onHover: (offering: Offering) => void
  onLeave: () => void
}

export function Services({ onHover, onLeave }: Props) {
  return (
    <div id="services">
      <PersonalSpotlight />
      <BeltlineLoop onHover={onHover} onLeave={onLeave} />
    </div>
  )
}
