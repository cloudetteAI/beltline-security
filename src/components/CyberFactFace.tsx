import type { CyberFact } from '../data/cyberFacts'

type Props = {
  fact: CyberFact
}

export function CyberFactFace({ fact }: Props) {
  return (
    <div className="cyber-fact-face" data-fact-id={fact.id} data-fact-topic={fact.topic}>
      <p className="kicker">{fact.category}</p>
      <h3>{fact.title}</h3>
      <p>{fact.detail}</p>
    </div>
  )
}
