import { useState } from 'react'
import type { OfferingFaq } from '../data/offerings'

type Props = {
  items: OfferingFaq[]
}

export function FaqAccordion({ items }: Props) {
  const [open, setOpen] = useState(0)

  return (
    <div className="faq-list">
      {items.map((item, index) => {
        const expanded = open === index
        return (
          <div className={`faq-item${expanded ? ' open' : ''}`} key={item.question}>
            <button
              type="button"
              className="faq-question"
              aria-expanded={expanded}
              onClick={() => setOpen(expanded ? -1 : index)}
            >
              {item.question}
            </button>
            {expanded ? <p className="faq-answer">{item.answer}</p> : null}
          </div>
        )
      })}
    </div>
  )
}
