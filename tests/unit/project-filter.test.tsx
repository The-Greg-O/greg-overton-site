import { fireEvent, render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Projects } from '@/components/sections/projects'
import { projectThemes } from '@/data/projects'
import { filterProjects, type FilterState } from '@/lib/project-filter'

describe('project filter transitions', () => {
  it('selects, switches, and resets a category', () => {
    const all: FilterState = { view: 'all' }
    const marine = filterProjects(all, { type: 'select', key: 'marine' })
    expect(marine).toEqual({ view: 'category', key: 'marine' })
    expect(filterProjects(marine, { type: 'select', key: 'marine' })).toBe(marine)
    const ai = filterProjects(marine, { type: 'select', key: 'ai' })
    expect(ai).toEqual({ view: 'category', key: 'ai' })
    expect(filterProjects(ai, { type: 'reset' })).toEqual(all)
  })
})

describe('project filter controls', () => {
  it('groups cards under their category headings in theme and item order', () => {
    const { getAllByRole } = render(<Projects />)
    const headings = getAllByRole('heading').map((heading) => [
      heading.tagName,
      heading.textContent,
    ])
    expect(headings).toEqual([
      ['H2', 'Projects'],
      ...projectThemes.flatMap(({ label, items }) => [
        ['H3', label],
        ...items.map(({ name }) => ['H4', name]),
      ]),
    ])
  })

  it('displays every project by default and only matching cards after selection', () => {
    const { getByRole, getAllByRole } = render(<Projects />)
    const total = projectThemes.flatMap(({ items }) => items).length
    const all = getByRole('button', { name: 'All' })
    expect(all).toHaveAttribute('aria-pressed', 'true')
    expect(getAllByRole('listitem')).toHaveLength(total)
    for (const { label, items } of projectThemes) {
      const button = getByRole('button', { name: label })
      fireEvent.click(button)
      expect(getByRole('button', { pressed: true })).toBe(button)
      expect(getAllByRole('listitem')).toHaveLength(items.length)
      expect(getAllByRole('heading', { level: 3 })).toHaveLength(items.length)
      for (const { name } of items) {
        expect(getByRole('heading', { name, level: 3 })).toBeVisible()
      }
    }
    fireEvent.click(all)
    expect(getByRole('button', { pressed: true })).toBe(all)
    expect(getAllByRole('heading', { level: 3 })).toHaveLength(projectThemes.length)
    expect(getAllByRole('listitem')).toHaveLength(total)
  })
})
