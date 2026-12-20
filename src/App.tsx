import { useEffect, useState } from 'react'
import { BrickPattern } from './art/BeltlineArt'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { MagnifyDialog } from './components/MagnifyDialog'
import { SkylineStage, type TruckRun } from './components/SkylineStage'
import { getOffering, type Offering } from './data/offerings'
import { parseHash } from './lib/route'
import { OfferingPage } from './pages/OfferingPage'
import { Cyber101 } from './sections/Cyber101'
import { Hero } from './sections/Hero'
import { Network } from './sections/Network'
import { OneOnOne } from './sections/OneOnOne'
import { Services } from './sections/Services'
import { Smb } from './sections/Smb'
import { Specialists } from './sections/Specialists'
import type { MagnifyItem } from './types'

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export default function App() {
  const [magnify, setMagnify] = useState<MagnifyItem | null>(null)
  const [route, setRoute] = useState(() => parseHash())
  const [truck, setTruck] = useState<TruckRun | null>(null)

  useEffect(() => {
    function onHashChange() {
      const next = parseHash()
      setRoute(next)
      if (next.name === 'offering') {
        window.scrollTo(0, 0)
        return
      }
      if (next.anchor) {
        window.requestAnimationFrame(() => {
          document.getElementById(next.anchor)?.scrollIntoView()
        })
      }
    }

    window.addEventListener('hashchange', onHashChange)
    onHashChange()
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  function hoverOffering(offering: Offering) {
    if (prefersReducedMotion()) return
    setTruck({
      slug: offering.slug,
      direction: offering.truck.direction,
      lane: offering.truck.lane,
      durationMs: offering.truck.durationMs,
      leaving: false,
      runId: Date.now(),
    })
  }

  function leaveOffering() {
    setTruck((current) => (current ? { ...current, leaving: true } : current))
    window.setTimeout(() => {
      setTruck((current) => (current?.leaving ? null : current))
    }, 700)
  }

  const offering = route.name === 'offering' ? getOffering(route.slug) : undefined

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SkylineStage truck={truck} />
      <BrickPattern />
      <Header offeringPage={route.name === 'offering'} />
      <div className="lights" aria-hidden="true">
        {Array.from({ length: 18 }, (_, index) => (
          <span key={index} />
        ))}
      </div>
      <main id="main">
        {route.name === 'offering' ? (
          offering ? (
            <OfferingPage offering={offering} />
          ) : (
            <section className="section">
              <div className="wrap">
                <article className="flyer">
                  <h1>Offering not found</h1>
                  <p>
                    <a href="#services">← Back to all offerings</a>
                  </p>
                </article>
              </div>
            </section>
          )
        ) : (
          <>
            <Hero />
            <Services onHover={hoverOffering} onLeave={leaveOffering} />
            <Cyber101 onOpen={setMagnify} />
            <Smb onOpen={setMagnify} />
            <OneOnOne onOpen={setMagnify} />
            <Network />
            <Specialists />
          </>
        )}
      </main>
      <Footer />
      <MagnifyDialog item={magnify} onClose={() => setMagnify(null)} />
    </>
  )
}
