import type { SectionId } from '@/lib/constants'

export type NavigationState = { view: 'intro' } | { view: 'section'; id: SectionId }

export type NavigationEvent =
  | { type: 'reached-bottom'; filtering: boolean }
  | { type: 'scrolled'; section: SectionId | undefined }

export function navigate(state: NavigationState, event: NavigationEvent): NavigationState {
  const id = event.type === 'scrolled' ? event.section : event.filtering ? 'projects' : 'contact'
  if (!id) return state.view === 'intro' ? state : { view: 'intro' }
  return state.view === 'section' && state.id === id ? state : { view: 'section', id }
}
