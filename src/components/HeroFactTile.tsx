import { forwardRef, useImperativeHandle, useState } from 'react'
import { getCyberFact, type CyberFact } from '../data/cyberFacts'
import { drawCyberFact } from '../lib/cyberFactDeck'
import { CyberFactFace } from './CyberFactFace'

export type HeroFactTileHandle = {
  flipOrDeal: () => void
  isFlipped: () => boolean
}

type Props = {
  starterId: string
  index: number
}

export const HeroFactTile = forwardRef<HeroFactTileHandle, Props>(function HeroFactTile(
  { starterId, index },
  ref,
) {
  const starter = getCyberFact(starterId)
  const [flipped, setFlipped] = useState(false)
  const [fact, setFact] = useState<CyberFact | null>(starter ?? null)

  function revealRandomFact() {
    setFact(drawCyberFact())
    setFlipped(true)
  }

  function showStarter() {
    setFact(starter ?? null)
    setFlipped(false)
  }

  useImperativeHandle(ref, () => ({
    flipOrDeal: revealRandomFact,
    isFlipped: () => flipped,
  }))

  if (!starter) return null

  return (
    <li className="hero-fact-tile">
      <div className={`flip-scene flip-scene-tile${flipped ? ' is-flipped' : ''}`}>
        <div className={`flip-inner${flipped ? ' is-flipped' : ''}`}>
          <div className="flip-face flip-front" aria-hidden={flipped} inert={flipped}>
            <button
              className="hero-fact-front"
              type="button"
              aria-pressed={flipped}
              aria-label={`Flip fact ${index + 1} for another cyber fact`}
              onClick={revealRandomFact}
            >
              <span className="hero-fact-number">{index + 1}</span>
              <strong>{starter.title}</strong>
              <span>{starter.detail}</span>
            </button>
          </div>
          <div className="flip-face flip-back" aria-hidden={!flipped} inert={!flipped}>
            <div className="hero-fact-back">
              {fact ? <CyberFactFace fact={fact} /> : null}
              <div className="flip-back-actions">
                <button className="btn" type="button" onClick={revealRandomFact}>
                  Flip for another fact ↻
                </button>
                <button className="btn btn-secondary" type="button" onClick={showStarter}>
                  Flip back
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </li>
  )
})
