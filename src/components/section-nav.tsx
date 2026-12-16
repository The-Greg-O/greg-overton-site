'use client'

import { useEffect, useReducer } from 'react'
import { watchMobileHeader } from '@/components/mobile-header'
import { labels, sections, type SectionId } from '@/lib/constants'
import { activeSection, navigate } from '@/lib/navigation'

const bandHeight = 64

export function SectionNav() {
  const [state, dispatch] = useReducer(navigate, { inBand: {}, atBottom: false })
  const active = activeSection(state)

  useEffect(() => {
    const header = document.querySelector('header')
    const end = document.getElementById('page-end')
    if (!header || !end || typeof IntersectionObserver === 'undefined') return

    const stopWatching = watchMobileHeader(header)
    const targets = new Map<Element, SectionId>()
    for (const { id } of sections) {
      const element = document.getElementById(id)
      if (element) targets.set(element, id)
    }

    let band: IntersectionObserver | undefined
    const observeBand = () => {
      band?.disconnect()
      const top = header.offsetHeight
      const bottom = Math.max(0, document.documentElement.clientHeight - top - bandHeight)
      band = new IntersectionObserver(
        (entries, observer) => {
          if (observer !== band) return
          const changes: Partial<Record<SectionId, boolean>> = {}
          for (const { target, isIntersecting } of entries) {
            const id = targets.get(target)
            if (id) changes[id] = isIntersecting
          }
          dispatch({ type: 'sections', changes })
        },
        { rootMargin: `${String(-top)}px 0px ${String(-bottom)}px 0px` }
      )
      for (const target of targets.keys()) band.observe(target)
    }

    const bottom = new IntersectionObserver((entries) => {
      for (const entry of entries) dispatch({ type: 'bottom', visible: entry.isIntersecting })
    })
    bottom.observe(end)
    const resize = new ResizeObserver(observeBand)
    resize.observe(header)
    window.addEventListener('resize', observeBand)

    return () => {
      stopWatching()
      window.removeEventListener('resize', observeBand)
      resize.disconnect()
      band?.disconnect()
      bottom.disconnect()
    }
  }, [])

  return (
    <nav
      aria-label={labels.navigation}
      className="frame sky label flex flex-1 p-0.5 sm:flex-none md:p-1"
    >
      {sections.map(({ id, label }) => (
        <a
          key={id}
          className="nav-link"
          href={`#${id}`}
          aria-current={active === id ? 'location' : undefined}
        >
          {label}
        </a>
      ))}
    </nav>
  )
}
