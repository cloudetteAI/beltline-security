import { useState } from 'react'
import { TrailMark } from '../art/BeltlineArt'
import { NAV_LINKS } from '../data/content'
import { homeHref } from '../lib/route'

type Props = {
  offeringPage?: boolean
}

export function Header({ offeringPage = false }: Props) {
  const [open, setOpen] = useState(false)

  function hrefFor(hash: string) {
    return offeringPage ? homeHref(hash) : hash
  }

  return (
    <header className="site-header">
      <div className="marta-stripe" aria-hidden="true" />
      <div className="header-inner">
        <a className="brand" href={offeringPage ? homeHref('top') : '#top'}>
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
          onClick={() => setOpen((value) => !value)}
        >
          {open ? 'Close menu' : 'Menu'}
        </button>
      </div>
      <nav id="mobile-nav" className={`nav-mobile${open ? ' open' : ''}`} aria-label="Mobile">
        {NAV_LINKS.map((link) => (
          <a key={link.href} href={hrefFor(link.href)} onClick={() => setOpen(false)}>
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  )
}
