import { describe, expect, it } from 'vitest'
import { updateHeader, type HeaderState } from '@/lib/header'

describe('mobile header', () => {
  const shown: HeaderState = { mode: 'shown', low: 100 }
  const hidden: HeaderState = { mode: 'hidden', high: 200 }
  const scroll = (state: HeaderState, y: number) =>
    updateHeader(state, { type: 'scroll', y, height: 64 })

  it('stays visible near the top even on a long downward scroll', () => {
    expect(scroll({ mode: 'shown', low: 0 }, 63).mode).toBe('shown')
    expect(scroll({ mode: 'hidden', high: 65 }, 63).mode).toBe('shown')
  })

  it('ignores jitter and accumulates short movements from each turning point', () => {
    const start = scroll(shown, 90)
    expect(scroll(scroll(start, 96), 92)).toEqual(start)
    const down = scroll(scroll(start, 95), 98)
    expect(down.mode).toBe('hidden')
    const bottom = scroll(down, 200)
    expect(scroll(scroll(bottom, 193), 196)).toEqual(bottom)
    expect(scroll(scroll(bottom, 195), 192).mode).toBe('shown')
  })

  it('reveals on focus and starts measuring again from where focus leaves', () => {
    const focused = updateHeader(hidden, { type: 'focus' })
    expect(scroll(focused, 500).mode).toBe('focused')
    const blurred = updateHeader(focused, { type: 'blur', y: 500 })
    expect(scroll(blurred, 503).mode).toBe('shown')
    expect(scroll(blurred, 510).mode).toBe('hidden')
  })

  it('ignores the entire anchor scroll even when focus moves to the destination', () => {
    const focused = updateHeader(shown, { type: 'focus' })
    const navigating = updateHeader(focused, { type: 'navigate' })
    const blurred = updateHeader(navigating, { type: 'blur', y: 120 })
    expect(scroll(scroll(blurred, 250), 800).mode).toBe('navigating')
    const landed = updateHeader(blurred, { type: 'settle', y: 810 })
    expect(scroll(landed, 810).mode).toBe('shown')
    expect(scroll(landed, 820).mode).toBe('hidden')
  })

  it('honors focus that remains in the bar after a jump', () => {
    const navigating = updateHeader(hidden, { type: 'navigate' })
    const focused = updateHeader(navigating, { type: 'focus' })
    const landed = updateHeader(focused, { type: 'settle', y: 500 })
    expect(scroll(landed, 600).mode).toBe('focused')
  })
})
