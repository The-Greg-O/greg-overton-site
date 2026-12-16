export type HeaderState =
  | { mode: 'shown'; low: number }
  | { mode: 'hidden'; high: number }
  | { mode: 'focused' }
  | { mode: 'navigating'; focused: boolean }

export type HeaderEvent =
  | { type: 'scroll'; y: number; height: number }
  | { type: 'focus' }
  | { type: 'blur'; y: number }
  | { type: 'navigate' }
  | { type: 'settle'; y: number }

const threshold = 8

export function updateHeader(state: HeaderState, event: HeaderEvent): HeaderState {
  switch (event.type) {
    case 'focus':
      return state.mode === 'navigating' ? { ...state, focused: true } : { mode: 'focused' }
    case 'blur':
      return state.mode === 'navigating'
        ? { ...state, focused: false }
        : { mode: 'shown', low: event.y }
    case 'navigate':
      if (state.mode === 'navigating') return state
      return { mode: 'navigating', focused: state.mode === 'focused' }
    case 'settle':
      if (state.mode !== 'navigating') return state
      return state.focused ? { mode: 'focused' } : { mode: 'shown', low: event.y }
    case 'scroll': {
      if (state.mode === 'focused' || state.mode === 'navigating') return state
      const { y, height } = event
      if (y < height) return { mode: 'shown', low: y }
      if (state.mode === 'hidden') {
        if (state.high - y >= threshold) return { mode: 'shown', low: y }
        return y > state.high ? { mode: 'hidden', high: y } : state
      }
      if (y - state.low >= threshold) return { mode: 'hidden', high: y }
      return y < state.low ? { mode: 'shown', low: y } : state
    }
  }
}
