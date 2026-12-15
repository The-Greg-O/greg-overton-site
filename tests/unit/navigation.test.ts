import { describe, expect, it } from 'vitest'
import { navigate, type NavigationState } from '@/lib/navigation'

describe('section navigation', () => {
  const intro: NavigationState = { view: 'intro' }
  const projects: NavigationState = { view: 'section', id: 'projects' }

  it('tracks sections in both directions and resets above Now', () => {
    expect(navigate(intro, { type: 'scrolled', section: 'projects' })).toEqual(projects)
    expect(navigate(projects, { type: 'scrolled', section: 'career' })).toEqual({
      view: 'section',
      id: 'career',
    })
    expect(navigate(projects, { type: 'scrolled', section: undefined })).toEqual(intro)
  })

  it('selects Contact even when it is too short to reach the header', () => {
    expect(navigate(projects, { type: 'reached-bottom' })).toEqual({
      view: 'section',
      id: 'contact',
    })
  })

  it('preserves state within a section', () => {
    expect(navigate(projects, { type: 'scrolled', section: 'projects' })).toBe(projects)
  })
})
