import type { ThemeKey } from '@/data/projects'

export type FilterState = { view: 'all' } | { view: 'category'; key: ThemeKey }
export type FilterEvent = { type: 'reset' } | { type: 'select'; key: ThemeKey }

export function filterProjects(state: FilterState, event: FilterEvent): FilterState {
  if (event.type === 'reset') return { view: 'all' }
  if (state.view === 'category' && state.key === event.key) return state
  return { view: 'category', key: event.key }
}
