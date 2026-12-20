import { useState, type MouseEvent, type ReactNode } from 'react'
import { drawCyberFact } from '../lib/cyberFactDeck'
import type { CyberFact } from '../data/cyberFacts'
import { CyberFactFace } from './CyberFactFace'

type Props = {
  children: ReactNode
  className?: string
  flipLabel: string
  nextLabel?: string
  backLabel?: string
}

export function FlipFactCard({
  children,
  className = '',
  flipLabel,
  nextLabel = 'Next fact ↻',
  backLabel = 'Flip back',
}: Props) {
  const [flipped, setFlipped] = useState(false)
  const [fact, setFact] = useState<CyberFact | null>(null)

  function dealFact() {
    setFact(drawCyberFact())
    setFlipped(true)
  }

  function flipToFact(event: MouseEvent<HTMLButtonElement>) {
    event.preventDefault()
    event.stopPropagation()
    dealFact()
  }

  function showNext(event: MouseEvent<HTMLButtonElement>) {
    event.preventDefault()
    event.stopPropagation()
    setFact(drawCyberFact())
  }

  function flipBack(event: MouseEvent<HTMLButtonElement>) {
    event.preventDefault()
    event.stopPropagation()
    setFlipped(false)
  }

  return (
    <div className={`flip-scene ${className}`.trim()}>
      <div className={`flip-inner${flipped ? ' is-flipped' : ''}`}>
        <div className="flip-face flip-front" aria-hidden={flipped} inert={flipped}>
          {children}
          <button
            className="flip-chip"
            type="button"
            aria-pressed={flipped}
            aria-label={flipLabel}
            onClick={flipToFact}
          >
            {flipLabel}
          </button>
        </div>
        <div className="flip-face flip-back" aria-hidden={!flipped} inert={!flipped}>
          <article className="card flip-back-card">
            {fact ? <CyberFactFace fact={fact} /> : null}
            <div className="flip-back-actions">
              <button className="btn" type="button" onClick={showNext}>
                {nextLabel}
              </button>
              <button className="btn btn-secondary" type="button" onClick={flipBack}>
                {backLabel}
              </button>
            </div>
          </article>
        </div>
      </div>
    </div>
  )
}
