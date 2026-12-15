'use client'

import { useEffect, useReducer } from 'react'
import { labels, sections } from '@/lib/constants'
import { navigate } from '@/lib/navigation'

export function SectionNav() {
  const [state, dispatch] = useReducer(navigate, { view: 'intro' })
  const active = state.view === 'intro' ? 'now' : state.id

  useEffect(() => {
    const targets = [...sections]
      .reverse()
      .map(({ id }) => ({ id, element: document.getElementById(id) }))
    const header = document.querySelector('header')

    function update() {
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1) {
        dispatch({ type: 'reached-bottom' })
        return
      }
      const threshold = Math.max((header?.offsetHeight ?? 0) + 24, window.innerHeight / 3)
      const section = targets.find(
        ({ element }) => element && element.getBoundingClientRect().top <= threshold
      )
      dispatch({ type: 'scrolled', section: section?.id })
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    const observer = typeof ResizeObserver === 'undefined' ? undefined : new ResizeObserver(update)
    observer?.observe(document.body)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
      observer?.disconnect()
    }
  }, [])

  return (
    <nav
      aria-label={labels.navigation}
      className="frame sky label order-last flex w-full p-1 sm:order-none sm:w-auto"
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
