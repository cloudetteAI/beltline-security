import type { MagnifyItem } from '../types'

type Props = {
  item: MagnifyItem
  onOpen: (item: MagnifyItem) => void
}

export function FlyerCard({ item, onOpen }: Props) {
  return (
    <button
      type="button"
      className="card card-interactive"
      onClick={() => onOpen(item)}
    >
      <p className="kicker">{item.kicker}</p>
      <h3>{item.title}</h3>
      <p>{item.body[0]}</p>
      <span className="detail-hint">View details</span>
    </button>
  )
}
