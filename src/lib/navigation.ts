import { sections, type SectionId } from '@/lib/constants'

type Intersections = Partial<Record<SectionId, boolean>>

interface NavigationState {
  inBand: Intersections
  atBottom: boolean
}

type NavigationEvent =
  | { type: 'sections'; changes: Intersections }
  | { type: 'bottom'; visible: boolean }

export function navigate(state: NavigationState, event: NavigationEvent): NavigationState {
  switch (event.type) {
    case 'sections':
      return { ...state, inBand: { ...state.inBand, ...event.changes } }
    case 'bottom':
      return { ...state, atBottom: event.visible }
  }
}

const bottomUp = [...sections].reverse()

export function activeSection({ inBand, atBottom }: NavigationState): SectionId {
  return bottomUp.find(({ id }) => atBottom || inBand[id])?.id ?? sections[0].id
}
