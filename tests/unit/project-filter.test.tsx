import { fireEvent, render, within } from '@testing-library/react'
import { assert, describe, expect, it } from 'vitest'
import { Projects } from '@/components/sections/projects'
import { projectThemes } from '@/data/projects'
import { filterProjects, initialFilter } from '@/lib/project-filter'

describe('project filter transitions', () => {
  it('opens and closes groups independently without changing previous states', () => {
    const marine = filterProjects(initialFilter, { type: 'toggle', key: 'marine' })
    const both = filterProjects(marine, { type: 'toggle', key: 'ai' })
    const ai = filterProjects(both, { type: 'toggle', key: 'marine' })
    expect(initialFilter).toEqual({ view: 'all', expanded: [] })
    expect(marine).toEqual({ view: 'all', expanded: ['marine'] })
    expect(both).toEqual({ view: 'all', expanded: ['marine', 'ai'] })
    expect(ai).toEqual({ view: 'all', expanded: ['ai'] })
    expect(filterProjects(both, { type: 'reset' })).toEqual(initialFilter)
  })

  it('keeps a selected category open and collapses every group on reset', () => {
    const open = filterProjects(initialFilter, { type: 'toggle', key: 'home' })
    const marine = filterProjects(open, { type: 'select', key: 'marine' })
    expect(marine).toEqual({ view: 'category', key: 'marine' })
    expect(filterProjects(marine, { type: 'select', key: 'marine' })).toBe(marine)
    expect(filterProjects(marine, { type: 'toggle', key: 'marine' })).toBe(marine)
    const ai = filterProjects(marine, { type: 'select', key: 'ai' })
    expect(ai).toEqual({ view: 'category', key: 'ai' })
    expect(filterProjects(ai, { type: 'reset' })).toEqual(initialFilter)
  })
})

describe('project filter controls', () => {
  it('groups cards under their category headings in theme and item order', () => {
    const { getAllByRole } = render(<Projects />)
    const headings = getAllByRole('heading', { level: 3 })
    expect(headings).toHaveLength(projectThemes.length)
    const lists = getAllByRole('list')
    for (const [index, heading] of headings.entries()) {
      const theme = projectThemes[index]
      const list = lists[index]
      assert(theme && list)
      const { label, items } = theme
      expect(heading).toHaveTextContent(label)
      const toggle = within(heading).getByRole('button', { expanded: false })
      expect(toggle).toHaveAttribute('aria-controls', list.id)
      expect(list).toBe(heading.nextElementSibling)
      const titles = within(list).getAllByRole('heading', { level: 4 })
      expect(titles.map((title) => title.textContent)).toEqual(items.map(({ name }) => name))
    }
  })

  it('renders every project by default and only matching cards after selection', () => {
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
