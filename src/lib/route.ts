export type AppRoute =
  | { name: 'home'; anchor: string }
  | { name: 'offering'; slug: string }

export function parseHash(hash = window.location.hash): AppRoute {
  const raw = hash.startsWith('#') ? hash.slice(1) : hash
  if (raw.startsWith('/offerings/')) {
    const slug = raw.slice('/offerings/'.length).split(/[/?#]/)[0]
    return { name: 'offering', slug }
  }
  return { name: 'home', anchor: raw }
}

export function offeringHref(slug: string): string {
  return `#/offerings/${slug}`
}

export function homeHref(anchor = ''): string {
  return anchor ? `#${anchor.replace(/^#/, '')}` : '#/'
}
