import { useEffect, useRef } from 'react'
import type { MagnifyItem } from '../types'

type Props = {
  item: MagnifyItem | null
  onClose: () => void
}

export function MagnifyDialog({ item, onClose }: Props) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (item && !dialog.open) dialog.showModal()
    if (!item && dialog.open) dialog.close()
  }, [item])

  return (
    <dialog
      ref={ref}
      className="magnify"
      aria-labelledby="magnify-title"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === ref.current) onClose()
      }}
    >
      {item ? (
        <div className="dialog-inner">
          <button className="btn btn-secondary dialog-close" type="button" onClick={onClose} aria-label="Close magnified flyer">
            ×
          </button>
          <p className="kicker">{item.kicker}</p>
          <h2 className="dialog-title" id="magnify-title">
            {item.title}
          </h2>
          {item.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          {item.footer ? <p className="note">{item.footer}</p> : null}
        </div>
      ) : null}
    </dialog>
  )
}
