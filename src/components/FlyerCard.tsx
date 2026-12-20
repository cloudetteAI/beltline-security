import type { MagnifyItem } from '../types'

type Props = {
  item: MagnifyItem
  tilt?: number
  onOpen: (item: MagnifyItem) => void
}

export function FlyerCard({ item, tilt = 0, onOpen }: Props) {
  return (
    <button
      type="button"
      className="flyer flyer-card"
      style={{ ['--tilt' as string]: `${tilt}deg` }}
      onClick={() => onOpen(item)}
    >
      <span className="staple" aria-hidden="true" />
      <p className="kicker">{item.kicker}</p>
      <h3>{item.title}</h3>
      <p>{item.body[0]}</p>
      <span className="magnify-hint">Magnify {item.title}</span>
    </button>
  )
}
