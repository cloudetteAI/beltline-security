import { useEffect, useRef, useState } from 'react'
import { TrailMark } from '../art/BeltlineArt'
import { NAV_LINKS } from '../data/content'
import { homeHref } from '../lib/route'

type Props = {
  offeringPage?: boolean
}

export function Header({ offeringPage = false }: Props) {
  const [open, setOpen] = useState(false)
  const headerRef = useRef<HTMLElement>(null)

  function hrefFor(hash: string) {
    return offeringPage ? homeHref(hash) : hash
  }

  useEffect(() => {
    if (!open) return

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') setOpen(false)
    }

    function onPointerDown(event: PointerEvent) {
      if (!headerRef.current?.contains(event.target as Node)) {
        setOpen(false)
      }
    }

    function onHashChange() {
      setOpen(false)
    }

    function onResize() {
      if (window.matchMedia('(min-width: 901px)').matches) setOpen(false)
    }

    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('pointerdown', onPointerDown)
    window.addEventListener('hashchange', onHashChange)
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('hashchange', onHashChange)
      window.removeEventListener('resize', onResize)
    }
  }, [open])

  return (
    <header className="site-header" ref={headerRef}>
      <div className="marta-stripe" aria-hidden="true" />
      <div className="header-inner">
        <a
          className="brand"
          href={offeringPage ? homeHref('top') : '#top'}
          onClick={() => setOpen(false)}
        >
          <TrailMark className="brand-mark" />
          <span>
            <span className="brand-name">Beltline Security</span>
            <span className="brand-sub">Atlanta · Cyber 101 + AI</span>
          </span>
        </a>
        <nav className="nav-desktop" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={hrefFor(link.href)}>
              {link.label}
            </a>
          ))}
        </nav>
        <button
          className="nav-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? 'Close menu' : 'Menu'}
        </button>
      </div>
      <nav
        id="mobile-nav"
        className={`nav-mobile${open ? ' open' : ''}`}
        aria-label="Mobile"
        hidden={!open}
      >
        {NAV_LINKS.map((link) => (
          <a key={link.href} href={hrefFor(link.href)} onClick={() => setOpen(false)}>
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  )
}
