import { describe, expect, it } from 'vitest'
import { activeSection, navigate } from '@/lib/navigation'

describe('section navigation', () => {
  const intro = { inBand: {}, atBottom: false }
  const career = navigate(intro, { type: 'sections', changes: { career: true } })

  it('defaults to Now above the sections and after returning to the intro', () => {
    expect(activeSection(intro)).toBe('now')
    expect(activeSection(career)).toBe('career')
    expect(activeSection(navigate(career, { type: 'sections', changes: { career: false } }))).toBe(
      'now'
    )
  })

  it('prefers the later section in the band regardless of observer entry order', () => {
    const overlap = navigate(career, { type: 'sections', changes: { projects: true } })
    expect(activeSection(overlap)).toBe('projects')
    const reversed = navigate(intro, {
      type: 'sections',
      changes: { projects: true, career: true },
    })
    expect(activeSection(reversed)).toBe('projects')
    const back = navigate(overlap, { type: 'sections', changes: { projects: false } })
    expect(activeSection(back)).toBe('career')
  })

  it('gives Contact priority at the bottom and tracks changes behind it', () => {
    const bottom = navigate(career, { type: 'bottom', visible: true })
    expect(activeSection(bottom)).toBe('contact')
    const filtered = navigate(bottom, {
      type: 'sections',
      changes: { career: false, projects: true },
    })
    expect(activeSection(filtered)).toBe('contact')
    expect(activeSection(navigate(filtered, { type: 'bottom', visible: false }))).toBe('projects')
  })
})
