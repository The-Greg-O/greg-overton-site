import type { ThemeKey } from '@/data/projects'

export type FilterState =
  | { view: 'all'; expanded: readonly ThemeKey[] }
  | { view: 'category'; key: ThemeKey }

export type FilterEvent =
  | { type: 'reset' }
  | { type: 'select'; key: ThemeKey }
  | { type: 'toggle'; key: ThemeKey }

export const initialFilter: FilterState = { view: 'all', expanded: [] }

export function filterProjects(state: FilterState, event: FilterEvent): FilterState {
  switch (event.type) {
    case 'reset':
      return initialFilter
    case 'select':
      if (state.view === 'category' && state.key === event.key) return state
      return { view: 'category', key: event.key }
    case 'toggle': {
      if (state.view === 'category') return state
      const { expanded } = state
      return {
        view: 'all',
        expanded: expanded.includes(event.key)
          ? expanded.filter((key) => key !== event.key)
          : [...expanded, event.key],
      }
    }
  }
}
