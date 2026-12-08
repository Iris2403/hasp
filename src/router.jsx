import { useEffect, useState } from 'react'

// Simple hash router: each top-level tab is its own page (#about, #membership ...).
// Hash routes work on any static host (GitHub Pages, the artifact preview) with no
// server configuration. In WordPress these become ordinary pages with real URLs.
export const routes = [
  'home',
  'about',
  'community',
  'membership',
  'activities',
  'knowledge',
  'news',
  'partners',
  'contact',
  'members',
]

const read = () => {
  const h = window.location.hash.replace(/^#/, '')
  return routes.includes(h) ? h : 'home'
}

export function useRoute() {
  const [route, setRoute] = useState(read)
  useEffect(() => {
    const onHash = () => {
      setRoute(read())
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])
  return route
}
