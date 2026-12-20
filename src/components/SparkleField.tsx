import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { CyberFact } from '../data/cyberFacts'
import { drawCyberFact } from '../lib/cyberFactDeck'
import { CyberFactFace } from './CyberFactFace'

type SparkleTone = 'amber' | 'peach' | 'cream'

type Sparkle = {
  id: string
  x: number
  y: number
  size: number
  tone: SparkleTone
  delay: number
  duration: number
}

type PopoverBox = {
  left: number
  top: number
  width: number
}

type Props = {
  layoutKey: string
}

const HIT = 40
const EDGE = 8
const TONES: SparkleTone[] = ['amber', 'peach', 'cream']
const MAX_SPARKLES = 34

function pageHeight() {
  return Math.max(
    document.body.scrollHeight,
    document.documentElement.scrollHeight,
    document.body.offsetHeight,
    document.documentElement.offsetHeight,
  )
}

function overlaps(a: DOMRect, b: DOMRect, pad = 6) {
  return !(
    a.right + pad < b.left ||
    a.left - pad > b.right ||
    a.bottom + pad < b.top ||
    a.top - pad > b.bottom
  )
}

function collectBlockers(): DOMRect[] {
  const nodes = document.querySelectorAll(
    [
      'header',
      '.site-footer',
      '.card',
      '.section-head',
      '.ai-callout',
      '.form-shell',
      '.faq-item',
      '.btn',
      'a',
      'button',
      'input',
      'select',
      'textarea',
      '.pill',
      '.offering-subnav',
      '.nav-mobile.open',
      '.skip-link',
      '.bruv-launcher',
      '.bruv-panel',
      '.vision-avatar',
      '.vision-quote',
      '.vision-bar',
      '.hero-stage',
      '.flagship-stage',
      '.loop-track',
      '.loop-controls',
      '.loop-panel',
      '.pill-rail',
      '.home-page h1',
      '.home-page h2',
      '.home-page h3',
      '.home-page p',
      '.home-page li',
    ].join(','),
  )

  return [...nodes]
    .filter((node) => {
      if (!(node instanceof HTMLElement)) return false
      if (node.classList.contains('sparkle-btn')) return false
      if (node.closest('.sparkle-layer') || node.closest('.sparkle-popover')) return false
      const style = window.getComputedStyle(node)
      return style.display !== 'none' && style.visibility !== 'hidden'
    })
    .map((node) => {
      const rect = node.getBoundingClientRect()
      return new DOMRect(rect.left, rect.top + window.scrollY, rect.width, rect.height)
    })
    .filter((rect) => rect.width > 1 && rect.height > 1)
}

function sparkleRect(x: number, y: number) {
  return new DOMRect(x - HIT / 2, y - HIT / 2, HIT, HIT)
}

function isSafeSpot(x: number, y: number, blockers: DOMRect[], width: number, height: number) {
  if (x - HIT / 2 < EDGE || x + HIT / 2 > width - EDGE) return false
  if (y - HIT / 2 < EDGE || y + HIT / 2 > height - EDGE) return false
  const rect = sparkleRect(x, y)
  return !blockers.some((blocker) => overlaps(rect, blocker))
}

function makeSparkle(id: string, x: number, y: number, index: number): Sparkle {
  return {
    id,
    x,
    y,
    size: 20 + (index % 3) * 3,
    tone: TONES[index % TONES.length],
    delay: (index * 0.29) % 2.2,
    duration: 1.8 + (index % 5) * 0.28,
  }
}

function placeSparkles(): Sparkle[] {
  const width = window.innerWidth
  const height = pageHeight()
  const blockers = collectBlockers()
  const wrap = document.querySelector('.wrap')
  const wrapRect = wrap?.getBoundingClientRect()
  const gutter = wrapRect ? Math.max(0, wrapRect.left) : 16
  const candidates: Array<{ x: number; y: number }> = []

  if (gutter >= HIT / 2 + EDGE) {
    const leftX = Math.max(HIT / 2 + EDGE, gutter / 2)
    const rightX = width - leftX
    const steps = Math.max(10, Math.floor(height / 168))
    for (let index = 0; index < steps; index += 1) {
      const y = 108 + ((height - 200) * index) / Math.max(1, steps - 1)
      candidates.push({ x: leftX, y })
      candidates.push({ x: rightX, y: y + 28 })
      if (gutter >= HIT + 18) {
        candidates.push({ x: Math.max(HIT / 2 + EDGE, leftX - 10), y: y + 84 })
        candidates.push({ x: Math.min(width - HIT / 2 - EDGE, rightX + 10), y: y + 112 })
      }
    }
  }

  const header = document.querySelector('.site-header')
  const headerBottom = header ? header.getBoundingClientRect().bottom + window.scrollY : 88
  const skyY = headerBottom + 28
  candidates.push({ x: Math.max(HIT / 2 + 12, 22), y: skyY })
  candidates.push({ x: width - Math.max(HIT / 2 + 12, 22), y: skyY + 10 })
  if (width >= 720) {
    candidates.push({ x: width * 0.08, y: skyY + 36 })
    candidates.push({ x: width * 0.92, y: skyY + 18 })
  }

  const portrait = document.querySelector('.vision-avatar')
  if (portrait) {
    const rect = portrait.getBoundingClientRect()
    const y = rect.top + window.scrollY + rect.height / 2
    candidates.push({ x: Math.max(HIT / 2 + 10, rect.left - 28), y })
    candidates.push({ x: Math.min(width - HIT / 2 - 10, rect.right + 28), y })
  }

  const blocks = [
    ...document.querySelectorAll(
      [
        'main .card',
        'main .section-head',
        'main .form-shell',
        'main .ai-callout',
        'main .vision-bar',
        'main .hero-stage',
        'main .flagship-stage',
        'main .loop-panel',
        'main .loop-track',
        '.site-footer',
      ].join(','),
    ),
  ]
    .map((node) => {
      const rect = node.getBoundingClientRect()
      return {
        top: rect.top + window.scrollY,
        bottom: rect.bottom + window.scrollY,
      }
    })
    .filter((rect) => rect.bottom > rect.top)
    .sort((a, b) => a.top - b.top)

  for (let index = 0; index < blocks.length - 1; index += 1) {
    const gapTop = blocks[index].bottom
    const gapBottom = blocks[index + 1].top
    const gap = gapBottom - gapTop
    if (gap < HIT + 8) continue
    const y = gapTop + gap / 2
    candidates.push({ x: Math.max(HIT / 2 + 12, 24), y })
    candidates.push({ x: width - Math.max(HIT / 2 + 12, 24), y })
    if (width >= 720) {
      candidates.push({ x: width * 0.16, y })
      candidates.push({ x: width * 0.84, y })
      candidates.push({ x: width * 0.5, y })
    }
  }

  const placed: Sparkle[] = []
  candidates.forEach((candidate, index) => {
    if (!isSafeSpot(candidate.x, candidate.y, blockers, width, height)) return
    const tooClose = placed.some(
      (sparkle) => Math.hypot(sparkle.x - candidate.x, sparkle.y - candidate.y) < 58,
    )
    if (tooClose) return
    placed.push(makeSparkle(`sparkle-${placed.length + 1}`, candidate.x, candidate.y, index))
  })

  return placed.slice(0, MAX_SPARKLES)
}

function clampPopover(anchor: DOMRect, popHeight: number): PopoverBox {
  const width = Math.min(320, window.innerWidth - 24)
  const header = document.querySelector('.site-header')?.getBoundingClientRect()
  const minTop = Math.max(12, (header?.bottom ?? 0) + 8)
  let left = anchor.left + anchor.width / 2 - width / 2
  let top = anchor.bottom + 10

  if (top + popHeight > window.innerHeight - 12) {
    top = anchor.top - popHeight - 10
  }

  left = Math.min(Math.max(12, left), window.innerWidth - width - 12)
  top = Math.min(Math.max(minTop, top), window.innerHeight - popHeight - 12)
  return { left, top, width }
}

function StarGlyph({ size, tone, id }: { size: number; tone: SparkleTone; id: string }) {
  const glowId = `sparkle-glow-${id}`
  const coreId = `sparkle-core-${id}`
  return (
    <svg
      className={`sparkle-star sparkle-star-${tone}`}
      width={size}
      height={size}
      viewBox="0 0 32 32"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={glowId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFE7A3" stopOpacity="0.95" />
          <stop offset="42%" stopColor="#F7B538" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#F3C98A" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={coreId} cx="50%" cy="46%" r="58%">
          <stop offset="0%" stopColor="#FFF8E4" />
          <stop offset="48%" stopColor="#F7B538" />
          <stop offset="100%" stopColor="#E09A18" />
        </radialGradient>
      </defs>
      <circle className="sparkle-halo" cx="16" cy="16" r="15" fill={`url(#${glowId})`} />
      <path
        fill={`url(#${coreId})`}
        d="M16 1.1 18.15 13.15 30.9 16 18.15 18.85 16 30.9 13.85 18.85 1.1 16 13.85 13.15 Z"
      />
      <circle cx="16" cy="16" r="2.3" fill="#FFF8E8" />
    </svg>
  )
}

export function SparkleField({ layoutKey }: Props) {
  const [sparkles, setSparkles] = useState<Sparkle[]>([])
  const [activeId, setActiveId] = useState<string | null>(null)
  const [fact, setFact] = useState<CyberFact | null>(null)
  const [box, setBox] = useState<PopoverBox | null>(null)
  const [pinned, setPinned] = useState(false)
  const layerRef = useRef<HTMLDivElement>(null)
  const popoverRef = useRef<HTMLDivElement>(null)
  const closeTimer = useRef<number | null>(null)
  const sparkleRefs = useRef<Record<string, HTMLButtonElement | null>>({})
  const activeIdRef = useRef<string | null>(null)
  const factRef = useRef<CyberFact | null>(null)

  const clearCloseTimer = useCallback(() => {
    if (closeTimer.current !== null) {
      window.clearTimeout(closeTimer.current)
      closeTimer.current = null
    }
  }, [])

  const hidePopover = useCallback(() => {
    clearCloseTimer()
    activeIdRef.current = null
    factRef.current = null
    setActiveId(null)
    setFact(null)
    setBox(null)
    setPinned(false)
  }, [clearCloseTimer])

  const scheduleHide = useCallback(() => {
    if (pinned) return
    clearCloseTimer()
    closeTimer.current = window.setTimeout(() => {
      hidePopover()
    }, 140)
  }, [clearCloseTimer, hidePopover, pinned])

  const positionPopover = useCallback((id: string) => {
    const button = sparkleRefs.current[id]
    if (!button) return
    const height = popoverRef.current?.offsetHeight ?? 228
    setBox(clampPopover(button.getBoundingClientRect(), height))
  }, [])

  const openSparkle = useCallback(
    (id: string, nextPinned: boolean) => {
      clearCloseTimer()
      if (activeIdRef.current !== id || !factRef.current) {
        const nextFact = drawCyberFact()
        factRef.current = nextFact
        setFact(nextFact)
      }
      activeIdRef.current = id
      setActiveId(id)
      setPinned(nextPinned)
      window.requestAnimationFrame(() => positionPopover(id))
    },
    [clearCloseTimer, positionPopover],
  )

  const hideCoveredSparkles = useCallback(() => {
    const coverNodes = document.querySelectorAll('.site-header, .bruv-launcher, .bruv-panel')
    const covers = [...coverNodes].map((node) => node.getBoundingClientRect())
    Object.values(sparkleRefs.current).forEach((button) => {
      if (!button) return
      const rect = button.getBoundingClientRect()
      const covered = covers.some((cover) => overlaps(rect, cover, 4))
      button.classList.toggle('is-obscured', covered)
    })
  }, [])

  const remeasure = useCallback(() => {
    setSparkles(placeSparkles())
    if (layerRef.current) {
      layerRef.current.style.height = `${pageHeight()}px`
    }
    window.requestAnimationFrame(() => hideCoveredSparkles())
  }, [hideCoveredSparkles])

  useLayoutEffect(() => {
    hidePopover()
    remeasure()
    const frame = window.requestAnimationFrame(() => remeasure())
    const timeout = window.setTimeout(() => remeasure(), 180)
    return () => {
      window.cancelAnimationFrame(frame)
      window.clearTimeout(timeout)
    }
  }, [hidePopover, layoutKey, remeasure])

  useEffect(() => {
    function onResize() {
      hidePopover()
      remeasure()
    }

    function onScroll() {
      if (activeId) positionPopover(activeId)
      hideCoveredSparkles()
    }

    window.addEventListener('resize', onResize)
    window.addEventListener('scroll', onScroll, { passive: true })
    const observer = new ResizeObserver(() => remeasure())
    observer.observe(document.body)
    return () => {
      window.removeEventListener('resize', onResize)
      window.removeEventListener('scroll', onScroll)
      observer.disconnect()
    }
  }, [activeId, hideCoveredSparkles, hidePopover, positionPopover, remeasure])

  useEffect(() => {
    if (!activeId) return

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        const sparkle = activeId ? sparkleRefs.current[activeId] : null
        hidePopover()
        sparkle?.focus()
      }
    }

    function onPointerDown(event: PointerEvent) {
      const target = event.target as Node | null
      if (!target) return
      if (popoverRef.current?.contains(target)) return
      if (activeId && sparkleRefs.current[activeId]?.contains(target)) return
      hidePopover()
    }

    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('pointerdown', onPointerDown)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('pointerdown', onPointerDown)
    }
  }, [activeId, hidePopover])

  useLayoutEffect(() => {
    if (activeId) positionPopover(activeId)
  }, [activeId, fact, positionPopover])

  const activeSparkle = sparkles.find((sparkle) => sparkle.id === activeId) ?? null

  return (
    <>
      <div className="sparkle-layer" ref={layerRef} aria-hidden={false}>
        {sparkles.map((sparkle) => (
          <button
            key={sparkle.id}
            ref={(node) => {
              sparkleRefs.current[sparkle.id] = node
            }}
            className={`sparkle-btn${activeId === sparkle.id ? ' is-active' : ''}`}
            type="button"
            style={{
              left: sparkle.x - HIT / 2,
              top: sparkle.y - HIT / 2,
              ['--sparkle-delay' as string]: `${sparkle.delay}s`,
              ['--sparkle-duration' as string]: `${sparkle.duration}s`,
            }}
            aria-label="Reveal a cyber fact"
            aria-expanded={activeId === sparkle.id}
            aria-controls="sparkle-fact-card"
            onPointerEnter={(event) => {
              if (event.pointerType === 'mouse') openSparkle(sparkle.id, false)
            }}
            onPointerLeave={(event) => {
              if (event.pointerType === 'mouse') scheduleHide()
            }}
            onFocus={() => openSparkle(sparkle.id, true)}
            onBlur={(event) => {
              const next = event.relatedTarget as Node | null
              if (popoverRef.current?.contains(next)) return
              if (!pinned) hidePopover()
            }}
            onClick={() => openSparkle(sparkle.id, true)}
          >
            <StarGlyph size={sparkle.size} tone={sparkle.tone} id={sparkle.id} />
          </button>
        ))}
      </div>
      {activeSparkle && fact && box ? (
        <div
          className="sparkle-popover"
          id="sparkle-fact-card"
          ref={popoverRef}
          role="dialog"
          aria-modal={pinned}
          aria-label="Cyber fact"
          style={{ left: box.left, top: box.top, width: box.width }}
          onPointerEnter={() => {
            if (!pinned) clearCloseTimer()
          }}
          onPointerLeave={(event) => {
            if (event.pointerType === 'mouse' && !pinned) scheduleHide()
          }}
        >
          <button
            className="sparkle-popover-close"
            type="button"
            aria-label="Close cyber fact"
            onClick={hidePopover}
          >
            ×
          </button>
          <CyberFactFace fact={fact} />
          <div className="sparkle-popover-actions">
            <button
              className="btn"
              type="button"
              onClick={() => {
                const nextFact = drawCyberFact()
                factRef.current = nextFact
                setFact(nextFact)
                setPinned(true)
              }}
            >
              Another fact ↻
            </button>
          </div>
        </div>
      ) : null}
    </>
  )
}
