'use client'

import { useReducer, type CSSProperties } from 'react'
import { ProjectCard } from '@/components/project-card'
import { projectThemes, themeColors, type ThemeKey } from '@/data/projects'
import { labels } from '@/lib/constants'
import { filterProjects, initialFilter } from '@/lib/project-filter'

function accent(key: ThemeKey): CSSProperties & { '--accent': string } {
  return { '--accent': themeColors[key] }
}

export function ProjectFilter() {
  const [state, dispatch] = useReducer(filterProjects, initialFilter)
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
      <div className="space-y-3 md:space-y-8">
        {visible.map(({ key, label, items }) => {
          const listId = `projects-${key}`
          const expanded = state.view === 'category' || state.expanded.includes(key)

          return (
            <div key={key} style={accent(key)}>
              {state.view === 'all' && (
                <h3 className="label text-sm text-[color:var(--accent)] md:mb-3">
                  <span className="hidden md:inline">{label}</span>
                  <button
                    type="button"
                    className="project-toggle md:hidden"
                    aria-expanded={expanded}
                    aria-controls={listId}
                    onClick={() => {
                      dispatch({ type: 'toggle', key })
                    }}
                  >
                    {label}
                    <span className="ml-auto text-muted">
                      {items.length}
                      <span className="sr-only">
                        {items.length === 1 ? labels.project : labels.projects}
                      </span>
                    </span>
                  </button>
                </h3>
              )}
              <ul id={listId} className={expanded ? 'project-list' : 'project-list max-md:hidden'}>
                {items.map((project) => (
                  <ProjectCard
                    key={project.name}
                    category={label}
                    project={project}
                    grouped={state.view === 'all'}
                  />
                ))}
              </ul>
            </div>
          )
        })}
      </div>
    </>
  )
}
