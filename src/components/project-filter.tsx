'use client'

import { useReducer, type ReactNode } from 'react'
import { type ThemeKey, type ProjectTheme, themeColors } from '@/data/projects'
import { labels } from '@/lib/constants'
import { filterProjects } from '@/lib/project-filter'

interface FilterProps {
  categories: Pick<ProjectTheme, 'key' | 'label'>[]
  cards: { category: ThemeKey; content: ReactNode }[]
}

export function ProjectFilter({ categories, cards }: FilterProps) {
  const [state, dispatch] = useReducer(filterProjects, { view: 'all' })
  const visible = cards.filter(({ category }) => state.view === 'all' || state.key === category)

  return (
    <>
      <div role="group" aria-label={labels.filter} className="mb-7 flex flex-wrap gap-3">
        <button
          type="button"
          className="filter-chip"
          aria-pressed={state.view === 'all'}
          onClick={() => {
            dispatch({ type: 'reset' })
          }}
        >
          {labels.all}
        </button>
        {categories.map(({ key, label }) => (
          <button
            key={key}
            type="button"
            className="filter-chip"
            style={{ '--accent': themeColors[key] } as React.CSSProperties}
            aria-pressed={state.view === 'category' && state.key === key}
            onClick={() => {
              dispatch({ type: 'select', key })
            }}
          >
            {label}
          </button>
        ))}
      </div>
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map(({ content }) => content)}
      </ul>
    </>
  )
}
