'use client'

import { useReducer, type CSSProperties } from 'react'
import { ProjectCard } from '@/components/project-card'
import { projectThemes, themeColors, type ThemeKey } from '@/data/projects'
import { labels } from '@/lib/constants'
import { filterProjects } from '@/lib/project-filter'

function accent(key: ThemeKey): CSSProperties & { '--accent': string } {
  return { '--accent': themeColors[key] }
}

export function ProjectFilter() {
  const [state, dispatch] = useReducer(filterProjects, { view: 'all' })
  const visible = projectThemes.filter(({ key }) => state.view === 'all' || state.key === key)

  return (
    <>
      <div
        role="group"
        aria-label={labels.filter}
        className="mb-7 flex flex-wrap gap-3 md:mb-6 md:gap-2.5"
      >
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
        {projectThemes.map(({ key, label }) => (
          <button
            key={key}
            type="button"
            className="filter-chip"
            style={accent(key)}
            aria-pressed={state.view === 'category' && state.key === key}
            onClick={() => {
              dispatch({ type: 'select', key })
            }}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="space-y-9 md:space-y-8">
        {visible.map(({ key, label, items }) => (
          <div key={key} style={accent(key)}>
            {state.view === 'all' && (
              <h3 className="label mb-3 text-sm text-[color:var(--accent)]">{label}</h3>
            )}
            <ul className="grid gap-gutter sm:grid-cols-2 lg:grid-cols-3">
              {items.map((project) => (
                <ProjectCard
                  key={project.name}
                  category={label}
                  project={project}
                  heading={state.view === 'all' ? 'h4' : 'h3'}
                />
              ))}
            </ul>
          </div>
        ))}
      </div>
    </>
  )
}
