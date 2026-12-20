import { useEffect, useState } from 'react'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { BruvChat } from './components/BruvChat'
import { MagnifyDialog } from './components/MagnifyDialog'
import { SkylineStage, type TruckRun } from './components/SkylineStage'
import { SparkleField } from './components/SparkleField'
import { getOffering, type Offering } from './data/offerings'
import { homeHref, parseHash } from './lib/route'
import { OfferingPage } from './pages/OfferingPage'
import { Cyber101 } from './sections/Cyber101'
import { Hero } from './sections/Hero'
import { Network } from './sections/Network'
import { OneOnOne } from './sections/OneOnOne'
import { Services } from './sections/Services'
import { Smb } from './sections/Smb'
import { Specialists } from './sections/Specialists'
import { Vision } from './sections/Vision'
import type { MagnifyItem } from './types'

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function jumpToTop() {
  const html = document.documentElement
  html.style.scrollBehavior = 'auto'
  window.scrollTo(0, 0)
  html.scrollTop = 0
  document.body.scrollTop = 0
}

export default function App() {
  const [magnify, setMagnify] = useState<MagnifyItem | null>(null)
  const [route, setRoute] = useState(() => parseHash())
  const [truck, setTruck] = useState<TruckRun | null>(null)

  useEffect(() => {
    window.history.scrollRestoration = 'manual'

    function onHashChange() {
      setRoute(parseHash())
    }

    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  useEffect(() => {
    if (route.name === 'offering') {
      jumpToTop()
      setTruck(null)
      const frame = window.requestAnimationFrame(() => {
        jumpToTop()
        window.requestAnimationFrame(() => {
          jumpToTop()
          document.documentElement.style.scrollBehavior = ''
        })
      })
      return () => window.cancelAnimationFrame(frame)
    }

    if (route.anchor) {
      const anchor = route.anchor
      const frame = window.requestAnimationFrame(() => {
        document.getElementById(anchor)?.scrollIntoView()
      })
      return () => window.cancelAnimationFrame(frame)
    }

    jumpToTop()
    document.documentElement.style.scrollBehavior = ''
  }, [route])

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
      <Header offeringPage={route.name === 'offering'} />
      <main id="main" className={route.name === 'offering' ? undefined : 'home-page'}>
        {route.name === 'offering' ? (
          offering ? (
            <OfferingPage offering={offering} />
          ) : (
            <section className="section">
              <div className="wrap">
                <article className="card">
                  <h1>Offering not found</h1>
                  <p>
                    <a href={homeHref('services')}>← Back to all offerings</a>
                  </p>
                </article>
              </div>
            </section>
          )
        ) : (
          <>
            <Vision />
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
      <SparkleField
        layoutKey={route.name === 'offering' ? `offering:${route.slug}` : `home:${route.anchor ?? 'top'}`}
      />
      <BruvChat />
      <MagnifyDialog item={magnify} onClose={() => setMagnify(null)} />
    </>
  )
}
