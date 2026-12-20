import { CYBER_FACTS, type CyberFact } from '../data/cyberFacts'

let remaining: CyberFact[] = []
let lastDrawnId: string | null = null

function shuffle(facts: CyberFact[]): CyberFact[] {
  const next = [...facts]
  for (let index = next.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1))
    const current = next[index]
    next[index] = next[swapIndex]
    next[swapIndex] = current
  }
  return next
}

function refillDeck() {
  remaining = shuffle(CYBER_FACTS)
  if (lastDrawnId && remaining.length > 1 && remaining[0]?.id === lastDrawnId) {
    const swapIndex = remaining.findIndex((fact) => fact.id !== lastDrawnId)
    if (swapIndex > 0) {
      const first = remaining[0]
      remaining[0] = remaining[swapIndex]
      remaining[swapIndex] = first
    }
  }
}

export function drawCyberFact(preferredTopic?: CyberFact['topic']): CyberFact {
  if (remaining.length === 0) refillDeck()
  if (preferredTopic) {
    const matchIndex = remaining.findIndex((fact) => fact.topic === preferredTopic)
    if (matchIndex >= 0) {
      const [fact] = remaining.splice(matchIndex, 1)
      if (fact) {
        lastDrawnId = fact.id
        return fact
      }
    }
  }
  const fact = remaining.shift()
  if (!fact) {
    refillDeck()
    return drawCyberFact(preferredTopic)
  }
  lastDrawnId = fact.id
  return fact
}

export function peekDeckSize(): number {
  return CYBER_FACTS.length
}
